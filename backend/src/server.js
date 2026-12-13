import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomBytes } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const requiredEnv = ['DATABASE_URL', 'JWT_SECRET'];
for (const key of requiredEnv) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}
if (process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be at least 32 characters.');

const app = express();
const prisma = new PrismaClient();
const PORT = Number(process.env.PORT || 4000);
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: FRONTEND_ORIGIN.split(',').map(value => value.trim()), methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'], allowedHeaders: ['Content-Type','Authorization'] }));
app.use(express.json({ limit: '1mb' }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 12, standardHeaders: 'draft-7', legacyHeaders: false });
const registerSchema = z.object({
  email: z.string().email().max(254),
  username: z.string().trim().min(3).max(24).regex(/^[a-zA-Z0-9_-]+$/),
  password: z.string().min(10).max(128),
});
const loginSchema = z.object({ email: z.string().email().max(254), password: z.string().min(1).max(128) });
const projectSchema = z.object({
  name: z.string().trim().min(1).max(80),
  visibility: z.enum(['PRIVATE','UNLISTED','PUBLIC']).default('PRIVATE'),
  document: z.record(z.any()),
});

function issueToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d', issuer: 'mavlo-api', audience: 'mavlo-app' });
}
async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) return res.status(401).json({ error: 'Authentication required.' });
    const claims = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'mavlo-api', audience: 'mavlo-app' });
    const user = await prisma.user.findUnique({ where: { id: claims.sub } });
    if (!user || user.suspendedAt) return res.status(401).json({ error: 'Account unavailable.' });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session.' });
  }
}
const hasPremium = user => Boolean(user.premiumForever || (user.premiumUntil && user.premiumUntil > new Date()));
const hasNoWatermark = user => hasPremium(user) || Boolean(user.noWatermarkUntil && user.noWatermarkUntil > new Date());
const publicUser = user => ({ id: user.id, email: user.email, username: user.username, role: user.role, premiumUntil: user.premiumUntil, premiumForever: user.premiumForever, isPremium: hasPremium(user), noWatermarkUntil: user.noWatermarkUntil, hasNoWatermark: hasNoWatermark(user) });


const PAYMENT_MODE = process.env.PAYMENTS_MODE || 'test';
// These amounts are deliberately tiny TEST values. Replace with approved prices before enabling a live provider.
const PAYMENT_PLANS = {
  'premium-monthly': { name: 'Premium Monthly', days: 30, amountKobo: 100, currency: 'NGN' },
  'premium-yearly': { name: 'Premium Yearly', days: 365, amountKobo: 500, currency: 'NGN' },
};

app.get('/api/billing/plans', (_req, res) => {
  res.json({
    mode: PAYMENT_MODE,
    plans: Object.entries(PAYMENT_PLANS).map(([id, plan]) => ({
      id, name: plan.name, days: plan.days, amountKobo: plan.amountKobo, currency: plan.currency,
    })),
  });
});

app.post('/api/billing/checkout', requireAuth, async (req, res, next) => {
  try {
    if (PAYMENT_MODE !== 'test') {
      return res.status(503).json({ error: 'Checkout is not enabled yet. Mavlo is waiting for an approved payment provider.' });
    }
    const { planId } = z.object({ planId: z.enum(['premium-monthly', 'premium-yearly']) }).parse(req.body);
    const plan = PAYMENT_PLANS[planId];
    const reference = 'MAVLO_TEST_' + randomBytes(12).toString('hex').toUpperCase();
    const payment = await prisma.payment.create({
      data: { reference, userId: req.user.id, planId, amountKobo: plan.amountKobo, currency: plan.currency, provider: 'TEST' },
    });
    res.status(201).json({
      payment: { id: payment.id, reference: payment.reference, status: payment.status, plan: plan.name, amountKobo: plan.amountKobo, currency: plan.currency },
      mode: 'test',
      message: 'Test checkout created. No real payment will be collected.',
    });
  } catch (error) { next(error); }
});

app.post('/api/billing/test/complete', requireAuth, async (req, res, next) => {
  try {
    if (PAYMENT_MODE !== 'test') return res.status(404).json({ error: 'Not found.' });
    const { reference } = z.object({ reference: z.string().min(12).max(100) }).parse(req.body);
    const result = await prisma.$transaction(async tx => {
      const payment = await tx.payment.findFirst({ where: { reference, userId: req.user.id } });
      if (!payment) throw Object.assign(new Error('Payment session not found.'), { status: 404 });
      if (payment.status === 'SUCCEEDED') {
        const user = await tx.user.findUnique({ where: { id: req.user.id } });
        return { payment, user, alreadyCompleted: true };
      }
      if (payment.status !== 'PENDING' || payment.provider !== 'TEST') {
        throw Object.assign(new Error('This payment cannot be completed.'), { status: 409 });
      }
      const plan = PAYMENT_PLANS[payment.planId];
      if (!plan || payment.amountKobo !== plan.amountKobo || payment.currency !== plan.currency) {
        throw Object.assign(new Error('Payment details do not match the selected plan.'), { status: 400 });
      }
      const now = new Date();
      const currentExpiry = req.user.premiumUntil;
      const premiumUntil = new Date(Math.max(now.getTime(), currentExpiry?.getTime() || 0) + plan.days * 86400000);
      const claimed = await tx.payment.updateMany({
        where: { id: payment.id, status: 'PENDING' },
        data: { status: 'SUCCEEDED', paidAt: now },
      });
      if (!claimed.count) {
        const latest = await tx.payment.findUnique({ where: { id: payment.id } });
        if (latest?.status === 'SUCCEEDED') {
          const user = await tx.user.findUnique({ where: { id: req.user.id } });
          return { payment: latest, user, alreadyCompleted: true };
        }
        throw Object.assign(new Error('This payment has already been processed.'), { status: 409 });
      }
      const updatedPayment = await tx.payment.findUnique({ where: { id: payment.id } });
      const user = await tx.user.update({
        where: { id: req.user.id },
        data: { premiumUntil, premiumForever: false },
      });
      return { payment: updatedPayment, user, alreadyCompleted: false };
    });
    res.json({
      success: true,
      alreadyCompleted: result.alreadyCompleted,
      payment: { reference: result.payment.reference, status: result.payment.status, paidAt: result.payment.paidAt },
      user: publicUser(result.user),
      message: result.alreadyCompleted ? 'This test payment was already applied.' : 'Test payment successful. Premium has been activated.',
    });
  } catch (error) { next(error); }
});

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true, database: 'connected', service: 'mavlo-api', time: new Date().toISOString() });
  } catch {
    res.status(503).json({ ok: false, database: 'unavailable', service: 'mavlo-api' });
  }
});

app.post('/api/auth/register', authLimiter, async (req, res, next) => {
  try {
    const input = registerSchema.parse(req.body);
    const email = input.email.toLowerCase();
    const username = input.username;
    const exists = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] }, select: { id: true } });
    if (exists) return res.status(409).json({ error: 'Email or username is already in use.' });
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await prisma.user.create({ data: { email, username, passwordHash } });
    return res.status(201).json({ token: issueToken(user), user: publicUser(user) });
  } catch (error) { next(error); }
});

app.post('/api/auth/login', authLimiter, async (req, res, next) => {
  try {
    const input = loginSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash)) || user.suspendedAt) {
      return res.status(401).json({ error: 'Email or password is incorrect.' });
    }
    return res.json({ token: issueToken(user), user: publicUser(user) });
  } catch (error) { next(error); }
});

app.get('/api/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

app.get('/api/projects', requireAuth, async (req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      where: { ownerId: req.user.id },
      orderBy: { updatedAt: 'desc' },
      select: { id: true, name: true, visibility: true, createdAt: true, updatedAt: true, publishedAt: true },
    });
    res.json({ projects });
  } catch (error) { next(error); }
});

app.post('/api/projects', requireAuth, async (req, res, next) => {
  try {
    const input = projectSchema.parse(req.body);
    const project = await prisma.project.create({ data: { ownerId: req.user.id, ...input } });
    res.status(201).json({ project });
  } catch (error) { next(error); }
});

app.get('/api/projects/:id', requireAuth, async (req, res, next) => {
  try {
    const project = await prisma.project.findFirst({ where: { id: req.params.id, ownerId: req.user.id } });
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    res.json({ project });
  } catch (error) { next(error); }
});

app.put('/api/projects/:id', requireAuth, async (req, res, next) => {
  try {
    const input = projectSchema.parse(req.body);
    const result = await prisma.project.updateMany({ where: { id: req.params.id, ownerId: req.user.id }, data: input });
    if (!result.count) return res.status(404).json({ error: 'Project not found.' });
    const project = await prisma.project.findUnique({ where: { id: req.params.id } });
    res.json({ project });
  } catch (error) { next(error); }
});

app.delete('/api/projects/:id', requireAuth, async (req, res, next) => {
  try {
    const result = await prisma.project.deleteMany({ where: { id: req.params.id, ownerId: req.user.id } });
    if (!result.count) return res.status(404).json({ error: 'Project not found.' });
    res.status(204).end();
  } catch (error) { next(error); }
});


// Public discovery: only published PUBLIC projects are searchable.
app.get('/api/search', async (req, res, next) => {
  try {
    const query = String(req.query.q || '').trim().slice(0, 80);
    if (query.length < 2) return res.json({ results: [] });
    const results = await prisma.project.findMany({
      where: { visibility: 'PUBLIC', publishedAt: { not: null }, name: { contains: query, mode: 'insensitive' } },
      select: { id: true, name: true, slug: true, publishedAt: true, updatedAt: true, owner: { select: { username: true } } },
      orderBy: { publishedAt: 'desc' },
      take: 30,
    });
    res.json({ results });
  } catch (error) { next(error); }
});

const activeSessions = new Map();
const pendingPranks = new Map();
const onlineSession = id => Boolean(activeSessions.has(id) && Date.now() - activeSessions.get(id) < 30000);

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ error: 'Insufficient permissions.' });
    next();
  };
}


const escapePublicHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safePublicUrl = value => { const url=String(value||'').trim(); return /^(https?:|mailto:|tel:|#|\/)/i.test(url) && !/^javascript:/i.test(url) ? url : '#'; };
function renderPublicPage(project, pageId) {
  const doc=project.document||{};
  const pages=Array.isArray(doc.pages)&&doc.pages.length?doc.pages:[{id:'home',name:'Home',blocks:[]}];
  const page=pages.find(item=>item.id===pageId)||pages[0];
  const blocks=Array.isArray(page.blocks)?page.blocks:[];
  const render=(block,depth=0)=>{
    if(!block||depth>18)return '';
    if(block.type==='html-document'&&typeof block.rawHtml==='string')return block.rawHtml;
    const esc=escapePublicHtml, children=blocks.filter(item=>item.parentId===block.id).map(item=>render(item,depth+1)).join('');
    const style=[block.color&&'color:'+esc(block.color),block.backgroundColor&&'background-color:'+esc(block.backgroundColor),block.textAlign&&'text-align:'+esc(block.textAlign),Number(block.width)>0&&'width:'+Math.min(10000,Number(block.width))+'px',Number(block.height)>0&&'min-height:'+Math.min(10000,Number(block.height))+'px',block.radius!=null&&'border-radius:'+Math.max(0,Math.min(1000,Number(block.radius)))+'px',block.importedStyle&&String(block.importedStyle).replace(/[<>]/g,'')].filter(Boolean).join(';');
    const attrs=' style="'+style+'"', title=esc(block.title||''), text=esc(block.text||'');
    if(block.type&&block.type.startsWith('html-')){
      const tag=String(block.htmlTag||block.type.slice(5)).toLowerCase();
      const allowed=new Set(['div','section','main','header','nav','footer','h1','h2','h3','h4','h5','h6','p','span','blockquote','pre','code','img','video','audio','figure','figcaption','a','button','ul','ol','li','hr','br','label','input','textarea','select','option','article','aside','strong','em']);
      if(!allowed.has(tag))return '<div'+attrs+'>'+title+text+children+'</div>';
      const extra=Object.entries(block.htmlAttributes||{}).filter(([name])=>/^[a-z][a-z0-9_-]*$/i.test(name)&&!/^on/i.test(name)&&!['srcdoc','style'].includes(name)).map(([name,value])=>' '+name+'="'+esc(['href','src'].includes(name)?safePublicUrl(value):value)+'"').join('');
      if(tag==='img')return '<img'+extra+' src="'+esc(safePublicUrl(block.imageUrl||block.htmlAttributes?.src))+'" alt="'+title+'"'+attrs+'>';
      if(tag==='input')return '<input'+extra+' placeholder="'+esc(block.placeholder||'')+'"'+attrs+'>';
      if(tag==='hr'||tag==='br')return '<'+tag+extra+attrs+'>';
      return '<'+tag+extra+attrs+'>'+(['p','span','h1','h2','h3','h4','h5','h6','blockquote','pre','code','li','label','button','a','option'].includes(tag)?(text||title):title+text)+children+'</'+tag+'>';
    }
    switch(block.type){
      case 'header':case 'navbar':return '<header'+attrs+'><strong>'+title+'</strong><nav>'+text+'</nav>'+children+'</header>';
      case 'hero':return '<section class="hero"'+attrs+'><h1>'+title+'</h1><p>'+text+'</p>'+(block.button?'<a class="button" href="'+esc(safePublicUrl(block.href))+'">'+esc(block.button)+'</a>':'')+children+'</section>';
      case 'heading':return '<section'+attrs+'><h2>'+title+'</h2>'+children+'</section>';
      case 'text':return '<section'+attrs+'><p>'+text+'</p>'+children+'</section>';
      case 'image':return '<section'+attrs+'>'+(block.imageUrl?'<img src="'+esc(safePublicUrl(block.imageUrl))+'" alt="'+title+'" style="max-width:100%;width:'+Math.max(40,Number(block.width)||520)+'px;height:'+Math.max(40,Number(block.height)||280)+'px;object-fit:'+(block.imageFit==='contain'?'contain':'cover')+'">':title)+children+'</section>';
      case 'container':return '<div class="container"'+attrs+'>'+title+children+'</div>';
      case 'shape':return '<div class="shape"'+attrs+'></div>';
      case 'columns':return '<section class="columns"'+attrs+'><div><h2>'+title+'</h2><p>'+text+'</p></div><div class="art">Your story starts here.</div>'+children+'</section>';
      case 'footer':return '<footer'+attrs+'><strong>'+title+'</strong><p>'+text+'</p>'+children+'</footer>';
      case 'cards':return '<section'+attrs+'><h2>'+title+'</h2><div class="cards">'+String(block.text||'').split('\n').filter(Boolean).map(item=>'<article><h3>'+esc(item)+'</h3><p>Describe this feature.</p></article>').join('')+'</div></section>';
      case 'testimonial':return '<section class="art"'+attrs+'><blockquote>'+title+'</blockquote><p>'+text+'</p></section>';
      case 'faq':return '<section'+attrs+'><h2>'+title+'</h2>'+String(block.text||'').split('\n').filter(Boolean).map((item,i)=>i%2===0?'<h3>'+esc(item)+'</h3>':'<p>'+esc(item)+'</p>').join('')+'</section>';
      case 'list':return '<section'+attrs+'><h2>'+title+'</h2><ul>'+String(block.text||'').split('\n').map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul></section>';
      case 'button':return '<section'+attrs+'><a class="button" href="'+esc(safePublicUrl(block.href))+'">'+title+'</a></section>';
      case 'link':return '<section'+attrs+'><a href="'+esc(safePublicUrl(block.href))+'">'+title+'</a></section>';
      case 'divider':return '<hr'+attrs+'>';
      case 'spacer':return '<div style="height:72px"></div>';
      default:return '<section'+attrs+'>'+title+text+children+'</section>';
    }
  };
  const content=blocks.filter(block=>!block.parentId).map(block=>render(block)).join('');
  const nav=pages.length>1?'<nav class="page-nav">'+pages.map(item=>'<a href="?page='+encodeURIComponent(item.id)+'">'+escapePublicHtml(item.name)+'</a>').join('')+'</nav>':'';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapePublicHtml(project.name)+'</title><style>*{box-sizing:border-box}body{margin:0;color:#20232b;font:16px/1.6 Inter,Arial,sans-serif}img,video{max-width:100%}header,footer{padding:22px 7%;display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid #eee}section{padding:42px 8%;max-width:1280px;margin:auto}.hero{background:#f4f1ff;min-height:360px;padding:76px 8%}.hero h1{font-size:clamp(38px,7vw,72px);line-height:1.05}.hero p{font-size:19px;color:#747987}.button{display:inline-block;background:#6557e8;color:white;padding:12px 20px;border-radius:9px;text-decoration:none}.columns,.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:center}.art,.cards article{background:#f2efff;border-radius:18px;padding:30px}.container{padding:20px;margin:20px auto;max-width:1200px}.page-nav{display:flex;gap:18px;padding:12px 7%;border-bottom:1px solid #eee}.page-nav a{color:inherit}@media(max-width:680px){.columns,.cards{grid-template-columns:1fr}header{display:block}section{padding:32px 6%}}</style></head><body>'+nav+content+'</body></html>';
}
app.get('/site/:slug', async (req,res,next)=>{
  try{
    const project=await prisma.project.findFirst({where:{slug:String(req.params.slug).toLowerCase(),visibility:{in:['PUBLIC','UNLISTED']},publishedAt:{not:null}},select:{name:true,document:true}});
    if(!project)return res.status(404).type('html').send('<!doctype html><title>Website not found</title><main style="font:16px Arial;padding:12vh 8vw"><h1>Website not found</h1><p>This website may be unpublished or the address may be incorrect.</p><a href="https://azmiyt.github.io/Mavlo/">Open Mavlo</a></main>');
    res.removeHeader('Content-Security-Policy');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Cache-Control','public, max-age=60');
    res.type('html').send(renderPublicPage(project,String(req.query.page||'')));
  }catch(error){next(error);}
});

app.post('/api/projects/:id/publish', requireAuth, async (req, res, next) => {
  try {
    const slug = String(req.body.slug || '').trim().toLowerCase();
    if (!/^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])?$/.test(slug)) return res.status(400).json({ error: 'Choose a valid website address.' });
    const conflict = await prisma.project.findFirst({ where: { slug, NOT: { id: req.params.id } }, select: { id: true } });
    if (conflict) return res.status(409).json({ error: 'That Mavlo address is already taken.' });
    const result = await prisma.project.updateMany({
      where: { id: req.params.id, ownerId: req.user.id },
      data: { slug, visibility: 'PUBLIC', publishedAt: new Date() },
    });
    if (!result.count) return res.status(404).json({ error: 'Project not found.' });
    const project = await prisma.project.findUnique({ where: { id: req.params.id }, select: { id: true, name: true, slug: true, visibility: true, publishedAt: true } });
    const origin = String(process.env.PUBLIC_SITE_ORIGIN || process.env.API_PUBLIC_URL || (req.protocol + '://' + req.get('host'))).replace(/\/$/, '');
    res.json({ project, url: origin + '/site/' + project.slug });
  } catch (error) { next(error); }
});

app.get('/api/admin/overview', requireAuth, requireRole('ADMIN', 'OWNER'), async (_req, res, next) => {
  try {
    const [users, projects, publicProjects, suspendedUsers, premiumUsers, noWatermarkUsers, codes, redemptions] = await Promise.all([
      prisma.user.count(), prisma.project.count(),
      prisma.project.count({ where: { visibility: 'PUBLIC', publishedAt: { not: null } } }),
      prisma.user.count({ where: { suspendedAt: { not: null } } }),
      prisma.user.count({ where: { OR: [{ premiumForever: true }, { premiumUntil: { gt: new Date() } }] } }),
      prisma.user.count({ where: { OR: [{ premiumForever: true }, { premiumUntil: { gt: new Date() } }, { noWatermarkUntil: { gt: new Date() } }] } }),
      prisma.premiumCode.count(), prisma.codeRedemption.count(),
    ]);
    res.json({ stats: { users, projects, publicProjects, suspendedUsers, premiumUsers, noWatermarkUsers, codes, redemptions } });
  } catch (error) { next(error); }
});

app.post('/api/session/presence', requireAuth, (req, res) => {
  activeSessions.set(req.user.id, Date.now());
  res.json({ online: true });
});
app.get('/api/session/effect', requireAuth, (req, res) => {
  activeSessions.set(req.user.id, Date.now());
  const effect = pendingPranks.get(req.user.id) || null;
  if (effect) pendingPranks.delete(req.user.id);
  res.json({ effect });
});
app.post('/api/admin/users/:id/prank', requireAuth, requireRole('ADMIN', 'OWNER'), async (req, res, next) => {
  try {
    const input = z.object({ effect: z.enum(['ban','error','maintenance','owner','captcha','update','storage','achievement','scan','keyboard']) }).parse(req.body);
    const target = await prisma.user.findUnique({ where: { id: req.params.id }, select: { id: true, username: true, role: true } });
    if (!target) return res.status(404).json({ error: 'User not found.' });
    if (target.role === 'OWNER' || target.id === req.user.id) return res.status(403).json({ error: 'Choose a different non-owner account.' });
    if (!onlineSession(target.id)) return res.status(409).json({ error: 'That user is not currently connected to Mavlo.' });
    pendingPranks.set(target.id, { effect: input.effect, id: randomBytes(6).toString('hex').toUpperCase(), issuedAt: new Date().toISOString() });
    res.json({ success: true, username: target.username });
  } catch (error) { next(error); }
});

app.get('/api/admin/users', requireAuth, requireRole('ADMIN', 'OWNER'), async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim().slice(0, 80);
    const users = await prisma.user.findMany({
      where: q ? { OR: [{ username: { contains: q, mode: 'insensitive' } }, { email: { contains: q, mode: 'insensitive' } }] } : {},
      select: { id: true, username: true, email: true, role: true, suspendedAt: true, createdAt: true, premiumUntil: true, premiumForever: true, noWatermarkUntil: true },
      orderBy: { createdAt: 'desc' }, take: 100,
    });
    res.json({ users: users.map(user => ({ ...user, online: onlineSession(user.id) })) });
  } catch (error) { next(error); }
});

app.patch('/api/admin/users/:id', requireAuth, requireRole('OWNER'), async (req, res, next) => {
  try {
    const input = z.object({ suspended: z.boolean().optional(), role: z.enum(['USER','MODERATOR','ADMIN']).optional(), premiumDays: z.number().int().min(0).max(3650).optional(), premiumForever: z.boolean().optional(), noWatermarkDays: z.number().int().min(0).max(3650).optional() }).refine(value => Object.keys(value).length > 0).parse(req.body);
    const target = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!target) return res.status(404).json({ error: 'User not found.' });
    if (target.role === 'OWNER' && (input.suspended !== undefined || input.role !== undefined)) return res.status(403).json({ error: 'Owner role and suspension cannot be changed here, but owner entitlements can.' });
    const now = new Date();
    const addDays = (current, days) => days === undefined ? undefined : days === 0 ? null : new Date(Math.max(now.getTime(), current?.getTime() || 0) + days * 86400000);
    const user = await prisma.user.update({
      where: { id: target.id },
      data: { ...(input.suspended !== undefined ? { suspendedAt: input.suspended ? new Date() : null } : {}), ...(input.role ? { role: input.role } : {}), ...(input.premiumForever !== undefined ? { premiumForever: input.premiumForever, ...(input.premiumForever ? { premiumUntil: null } : {}) } : {}), ...(input.premiumDays !== undefined ? { premiumUntil: addDays(target.premiumUntil, input.premiumDays), premiumForever: false } : {}), ...(input.noWatermarkDays !== undefined ? { noWatermarkUntil: addDays(target.noWatermarkUntil, input.noWatermarkDays) } : {}) },
      select: { id: true, username: true, email: true, role: true, suspendedAt: true },
    });
    res.json({ user });
  } catch (error) { next(error); }
});



// Owner-only premium and reward-code control center.
app.get('/api/admin/codes', requireAuth, requireRole('OWNER'), async (_req, res, next) => {
  try {
    const codes = await prisma.premiumCode.findMany({
      include: { _count: { select: { redemptions: true } } },
      orderBy: { createdAt: 'desc' }, take: 200,
    });
    res.json({ codes });
  } catch (error) { next(error); }
});

app.post('/api/admin/codes', requireAuth, requireRole('OWNER'), async (req, res, next) => {
  try {
    const input = z.object({
      rewardType: z.enum(['PREMIUM_DAYS','NO_WATERMARK_DAYS']),
      rewardDays: z.number().int().min(1).max(3650),
      count: z.number().int().min(1).max(50).default(1),
      maxRedemptions: z.number().int().min(1).max(100000).default(1),
      expiresAt: z.string().datetime().optional().nullable(),
    }).parse(req.body);
    const created = await prisma.$transaction(async tx => {
      const rows = [];
      for (let i = 0; i < input.count; i++) {
        const code = 'MAVLO-' + randomBytes(5).toString('hex').toUpperCase();
        rows.push(await tx.premiumCode.create({ data: {
          code, rewardType: input.rewardType, rewardDays: input.rewardDays,
          maxRedemptions: input.maxRedemptions,
          expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
        }}));
      }
      return rows;
    });
    res.status(201).json({ codes: created });
  } catch (error) { next(error); }
});

app.patch('/api/admin/codes/:id', requireAuth, requireRole('OWNER'), async (req, res, next) => {
  try {
    const input = z.object({ disabled: z.boolean() }).parse(req.body);
    const code = await prisma.premiumCode.update({
      where: { id: req.params.id },
      data: { disabledAt: input.disabled ? new Date() : null },
    });
    res.json({ code });
  } catch (error) { next(error); }
});

app.post('/api/codes/redeem', requireAuth, async (req, res, next) => {
  try {
    const { code: rawCode } = z.object({ code: z.string().trim().min(4).max(64) }).parse(req.body);
    const normalized = rawCode.toUpperCase();
    const result = await prisma.$transaction(async tx => {
      const code = await tx.premiumCode.findUnique({ where: { code: normalized } });
      const now = new Date();
      if (!code || code.disabledAt || (code.expiresAt && code.expiresAt <= now) || code.redemptionCount >= code.maxRedemptions) {
        throw Object.assign(new Error('This code is invalid, expired, or has no uses remaining.'), { status: 400 });
      }
      const already = await tx.codeRedemption.findUnique({ where: { userId_codeId: { userId: req.user.id, codeId: code.id } } });
      if (already) throw Object.assign(new Error('You have already redeemed this code.'), { status: 409 });
      const user = await tx.user.findUnique({ where: { id: req.user.id } });
      const expiry = code.rewardType === 'PREMIUM_DAYS' ? user.premiumUntil : user.noWatermarkUntil;
      const nextExpiry = new Date(Math.max(now.getTime(), expiry?.getTime() || 0) + code.rewardDays * 86400000);
      await tx.codeRedemption.create({ data: { userId: req.user.id, codeId: code.id } });
      await tx.premiumCode.update({ where: { id: code.id }, data: { redemptionCount: { increment: 1 } } });
      const updated = await tx.user.update({
        where: { id: req.user.id },
        data: code.rewardType === 'PREMIUM_DAYS' ? { premiumUntil: nextExpiry } : { noWatermarkUntil: nextExpiry },
      });
      return { rewardType: code.rewardType, rewardDays: code.rewardDays, expiresAt: nextExpiry, user: publicUser(updated) };
    });
    res.json({ success: true, ...result });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  if (error.status) return res.status(error.status).json({ error: error.message });
  if (error instanceof z.ZodError) return res.status(400).json({ error: 'Invalid input.', details: error.issues });
  if (error.code === 'P2002') return res.status(409).json({ error: 'That email or username is already in use.' });
  console.error(error);
  res.status(500).json({ error: 'An unexpected server error occurred.' });
});

const server = app.listen(PORT, () => console.log(`Mavlo API listening on port ${PORT}`));
async function shutdown() {
  server.close(async () => { await prisma.$disconnect(); process.exit(0); });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
