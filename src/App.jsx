import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignLeft, ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight,
  CircleHelp, Columns2, Eye, FilePlus2, Globe2, Heading1, Image,
  LayoutTemplate, Link2, List, Menu, Monitor, MousePointer2, Plus,
  Redo2, Search, Settings2, Smartphone, Sparkles, Square, Trash2,
  Type, Undo2, X, Box as BoxIcon, Circle, Upload, Copy
} from 'lucide-react';

const library = [
  { group: 'Structure', items: [
    { type: 'navbar', name: 'Navigation bar', icon: Menu, hint: 'Logo and page links' },
    { type: 'header', name: 'Simple header', icon: AlignLeft, hint: 'A clean, blank header' },
    { type: 'textBox', name: 'Free text', icon: Type, hint: 'Place text anywhere' },
    { type: 'container', name: 'Container', icon: BoxIcon, hint: 'A blank layout area' },
    { type: 'shape', name: 'Shape', icon: Circle, hint: 'A customizable shape' },
    { type: 'hero', name: 'Hero section', icon: LayoutTemplate, hint: 'Headline and call to action' },
    { type: 'columns', name: 'Two columns', icon: Columns2, hint: 'Side-by-side content' },
    { type: 'footer', name: 'Footer', icon: AlignLeft, hint: 'Bottom section and links' },
    { type: 'divider', name: 'Divider', icon: Square, hint: 'Separate page sections' },
    { type: 'spacer', name: 'Spacer', icon: Plus, hint: 'Add breathing room' },
  ]},
  { group: 'Content', items: [
    { type: 'heading', name: 'Heading', icon: Heading1, hint: 'A large title' },
    { type: 'text', name: 'Text', icon: Type, hint: 'A paragraph' },
    { type: 'image', name: 'Image', icon: Image, hint: 'Image placeholder' },
    { type: 'button', name: 'Button', icon: Square, hint: 'Clickable call to action' },
    { type: 'link', name: 'Link', icon: Link2, hint: 'A simple text link' },
    { type: 'list', name: 'List', icon: List, hint: 'A short list' },
    { type: 'cards', name: 'Card grid', icon: Columns2, hint: 'Three feature cards' },
    { type: 'testimonial', name: 'Testimonial', icon: Sparkles, hint: 'Customer quote' },
    { type: 'faq', name: 'FAQ', icon: CircleHelp, hint: 'Question and answer' },
  ]},
];

const makeBlock = (type) => {
  const base = { id: crypto.randomUUID(), type };
  const defaults = {
    navbar: { title: 'Mavlo Studio', text: 'Home     About     Contact' },
    header: { title: 'Your brand', text: 'Home     About     Contact' },
    textBox: { title: 'Your text', x: 120, y: 150, width: 320 },
    hero: { title: 'Build something brilliant.', text: 'A beautiful website starts with a few simple pieces.', button: 'Get started' },
    columns: { title: 'Everything in its place', text: 'Combine content into a clean, balanced layout.' },
    footer: { title: 'Made with Mavlo', text: '© 2026 Your website. All rights reserved.' },
    heading: { title: 'A new section' },
    text: { text: 'Add your own text here. Tell visitors what makes your website special.' },
    image: { title: 'Your image', imageUrl: '', imageFit: 'cover', width: 520, height: 280 },
    container: { title: 'Container', width: 520, height: 220 },
    shape: { title: '', shape: 'rectangle', width: 180, height: 110, radius: 16 },
    button: { title: 'Click me' },
    link: { title: 'Learn more' },
    cards: { title: 'Everything you need', text: 'Simple setup\nFlexible tools\nHelpful support' },
    testimonial: { title: '“This made launching our website incredibly easy.”', text: 'Alex Morgan · Small business owner' },
    faq: { title: 'Frequently asked questions', text: 'How does it work?\nAdd your content and publish when ready.\nCan I edit later?\nYes, update your website whenever you need.' },
    divider: {},
    spacer: {},
    list: { title: 'What you get', text: 'Simple to use\nEasy to share\nMade for everyone' },
  };
  return { ...base, ...(defaults[type] || {}) };
};

const safeUrl = (url, fallback = '#') => /^(https?:|mailto:|tel:|#|\/)/i.test(String(url || '').trim()) ? String(url).trim() : fallback;

function Block({ block, selected, onSelect, onEdit, preview, onDragStart, onDrop }) {
  const common = { draggable: !preview && block.type !== 'textBox', onDragStart: (event) => onDragStart(event, block.id), onDragOver: (event) => event.preventDefault(), onDrop: (event) => { event.preventDefault(); event.stopPropagation(); onDrop(block.id); }, className: `site-block block-${block.type} motion-${block.animation || 'none'} ${selected && !preview ? 'is-selected' : ''}`, style: { color: block.color || undefined, backgroundColor: block.backgroundColor || undefined, textAlign: block.textAlign || undefined }, onClick: (event) => { event.stopPropagation(); onSelect(); } };
  const action = (key, value) => onEdit(block.id, key, value);
  return (
    <section {...common}>
      {!preview && selected && <span className="selected-tag"> {block.type} </span>}
      {block.type === 'header' && <div className="simple-header"><strong>{block.title}</strong><span>{block.text}</span></div>}
      {block.type === 'textBox' && <div className="free-text-box" style={{left:block.x ?? 120,top:block.y ?? 150,width:block.width ?? 320}} onPointerDown={e=>{if(preview)return;e.stopPropagation();const el=e.currentTarget;const sx=e.clientX,sy=e.clientY,ox=block.x??120,oy=block.y??150;el.setPointerCapture(e.pointerId);const move=ev=>{onEdit(block.id,{x:Math.max(0,ox+ev.clientX-sx),y:Math.max(0,oy+ev.clientY-sy)});};const up=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);};el.addEventListener('pointermove',move);el.addEventListener('pointerup',up,{once:true});}}><span>{block.title}</span></div>}
      {block.type === 'navbar' && <div className="mock-nav"><strong>{block.title}</strong><span>{block.text}</span><button className="nav-menu"><Menu size={17}/></button></div>}
      {block.type === 'hero' && <div className="hero-content"><span className="eyebrow">A LITTLE INTRODUCTION</span><h1>{block.title}</h1><p>{block.text}</p><button className="primary-cta">{block.button}</button><div className="hero-orb" /></div>}
      {block.type === 'columns' && <div className="columns-content"><div><span className="eyebrow">MADE TO FIT</span><h2>{block.title}</h2><p>{block.text}</p></div><div className="column-art"><Sparkles size={34}/><span>Good ideas<br/>start here.</span></div></div>}
      {block.type === 'footer' && <div className="footer-content"><strong>{block.title}</strong><span>{block.text}</span></div>}
      {block.type === 'heading' && <h2 className="simple-heading">{block.title}</h2>}
      {block.type === 'text' && <p className="simple-text">{block.text}</p>}
      {block.type === 'image' && <div className="image-element" style={{width:block.width||520,height:block.height||280}}>{block.imageUrl ? <img src={block.imageUrl} alt={block.title||'Website image'} style={{objectFit:block.imageFit||'cover'}}/> : <div className="image-placeholder"><Image size={25}/><span>{block.title || 'Upload an image'}</span></div>}</div>}
      {block.type === 'container' && <div className="free-container" style={{width:block.width||520,minHeight:block.height||220,borderRadius:block.radius??14}}>{block.title && <span>{block.title}</span>}</div>}
      {block.type === 'shape' && <div className="shape-element" style={{width:block.width||180,height:block.height||110,borderRadius:block.shape==='circle'?'50%':(block.radius??16)}}/>}
      {block.type === 'button' && <div className="button-wrap"><a className="primary-cta" href={preview ? safeUrl(block.href) : undefined} onClick={e=>{if(!preview)e.preventDefault();}}>{block.title}</a></div>}
      {block.type === 'link' && <div className="link-wrap"><a href={preview ? safeUrl(block.href) : undefined} onClick={e=>{if(!preview)e.preventDefault();}}>{block.title} <span>↗</span></a></div>}
      {block.type === 'list' && <div className="list-content"><h3>{block.title}</h3><ul>{block.text.split('\n').map((item, i) => <li key={i}>{item}</li>)}</ul></div>}
      {block.type === 'cards' && <div className="cards-content"><h2>{block.title}</h2><div className="cards-grid">{(block.text || '').split('\n').filter(Boolean).map((item,i)=><article className="feature-card" key={i}><span className="feature-card-icon"><Sparkles size={18}/></span><h3>{item}</h3><p>Describe this feature and why it matters to your visitors.</p></article>)}</div></div>}
      {block.type === 'testimonial' && <div className="testimonial-content"><span className="eyebrow">KIND WORDS</span><blockquote>{block.title}</blockquote><p>{block.text}</p></div>}
      {block.type === 'faq' && <div className="faq-content"><h2>{block.title}</h2>{(block.text || '').split('\n').filter(Boolean).reduce((pairs,item,i,arr)=>i%2===0?[...pairs,{q:item,a:arr[i+1]||'Add an answer in the properties panel.'}]:pairs,[]).map((pair,i)=><article className="faq-item" key={i}><strong>{pair.q}</strong><p>{pair.a}</p></article>)}</div>}
      {block.type === 'divider' && <hr className="content-divider"/>}
      {block.type === 'spacer' && <div className="content-spacer"/>}
      {!preview && selected && <span className="block-handle"><MousePointer2 size={12}/> Selected</span>}
    </section>
  );
}

export default function App() {
  const [pages, setPages] = useState(() => {
    try {
      const saved = localStorage.getItem('mavlo-project-v1');
      if (saved) {
        const data = JSON.parse(saved);
        if (Array.isArray(data.pages) && data.pages.length) return data.pages;
        if (Array.isArray(data.blocks)) {
          return [{ id: crypto.randomUUID(), name: data.pageName || 'Home', blocks: data.blocks }];
        }
      }
    } catch {}
    return [{
      id: crypto.randomUUID(),
      name: 'Home',
      blocks: [makeBlock('navbar'), makeBlock('hero'), makeBlock('columns'), makeBlock('footer')],
    }];
  });
  const [activePageId, setActivePageId] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mavlo-project-v1') || '{}');
      if (saved.activePageId) return saved.activePageId;
      if (Array.isArray(saved.pages) && saved.pages[0]) return saved.pages[0].id;
    } catch {}
    return null;
  });
  const activePage = pages.find(page => page.id === activePageId) || pages[0];
  const pageName = activePage?.name || 'Home';
  const blocks = activePage?.blocks || [];
  const setBlocks = (updater) => {
    setPages(items => items.map(page => page.id === activePage?.id
      ? { ...page, blocks: typeof updater === 'function' ? updater(page.blocks) : updater }
      : page
    ));
  };
  const setPageName = (name) => {
    setPages(items => items.map(page => page.id === activePage?.id ? { ...page, name } : page));
  };
  const [saved, setSaved] = useState(true);
  const [storageFull, setStorageFull] = useState(false);
  const [history,setHistory] = useState([]);
  const [historyIndex,setHistoryIndex] = useState(0);
  const historyReady = useRef(false);
  const importInput = useRef(null);
  const imageInput = useRef(null);
  const [projectName, setProjectName] = useState(() => localStorage.getItem('mavlo-project-name') || 'My website');
  const [renamingProject, setRenamingProject] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [projectLibrary, setProjectLibrary] = useState(() => { try { return JSON.parse(localStorage.getItem('mavlo-project-library') || '[]'); } catch { return []; } });
  
  const [dragged, setDragged] = useState(null);
  useEffect(() => { try { localStorage.setItem('mavlo-project-name', projectName); } catch {} }, [projectName]);

  useEffect(() => {
    try {
      localStorage.setItem('mavlo-project-v1', JSON.stringify({ pages, activePageId: activePage?.id, updatedAt: Date.now() }));
      setSaved(true);
      setStorageFull(false);
    } catch {
      setStorageFull(true);
    }
  }, [pages, activePage?.id]);

  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState('Elements');
  const [search, setSearch] = useState('');
  const [preview, setPreview] = useState(false);
  const [device, setDevice] = useState('desktop');
  const pageWidth = activePage?.width || 1160;
  const setPageWidth = width => setPages(items => items.map(page => page.id === activePage?.id ? {...page,width:width==='100%'?'100%':Number(width)} : page));

  const skipHistory = useRef(false);
  useEffect(() => {
    if (!historyReady.current) { historyReady.current=true; setHistory([JSON.stringify(pages)]); return; }
    if (skipHistory.current) { skipHistory.current=false; return; }
    const timer = setTimeout(() => {
      const snap=JSON.stringify(pages);
      setHistory(items => { const next=[...items.slice(0,historyIndex+1),snap].slice(-50); setHistoryIndex(next.length-1); return next; });
    }, 400);
    return () => clearTimeout(timer);
  }, [pages]);
  const undo = () => { if(historyIndex>0){const i=historyIndex-1;skipHistory.current=true;setPages(JSON.parse(history[i]));setHistoryIndex(i);setSelected(null);} };
  const redo = () => { if(historyIndex<history.length-1){const i=historyIndex+1;skipHistory.current=true;setPages(JSON.parse(history[i]));setHistoryIndex(i);setSelected(null);} };

  useEffect(() => { try { localStorage.setItem('mavlo-project-library', JSON.stringify(projectLibrary)); } catch { setStorageFull(true); } }, [projectLibrary]);
  const saveToProjectLibrary = () => { const record = { id: crypto.randomUUID(), name: projectName, pages, activePageId, updatedAt: Date.now() }; setProjectLibrary(items => [record, ...items.filter(item => item.name !== projectName)]); setSaved(true); };
  const openSavedProject = project => { setPages(project.pages); setActivePageId(project.activePageId || project.pages[0]?.id); setProjectName(project.name); setSelected(null); setShowProjects(false); };
  const createNewProject = () => { const page = { id: crypto.randomUUID(), name: 'Home', blocks: [makeBlock('navbar'), makeBlock('hero'), makeBlock('columns'), makeBlock('footer')] }; setPages([page]); setActivePageId(page.id); setProjectName('Untitled website'); setSelected(null); setPreview(false); setShowProjects(false); };
  const deleteSavedProject = id => setProjectLibrary(items => items.filter(item => item.id !== id));
  const exportWebsite = () => {
    const esc = value => String(value ?? '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
    const styleOf = b => [b.color && 'color:'+esc(b.color), b.backgroundColor && 'background:'+esc(b.backgroundColor), b.textAlign && 'text-align:'+esc(b.textAlign)].filter(Boolean).join(';');
    const renderBlock = b => {
      if (b.type === 'header') return '<header><strong>'+esc(b.title)+'</strong><nav>'+esc(b.text)+'</nav></header>';
      if (b.type === 'textBox') return '<div style="position:absolute;left:'+Number(b.x||0)+'px;top:'+Number(b.y||0)+'px;width:'+Number(b.width||320)+'px">'+esc(b.title)+'</div>';
      if (b.type === 'image') return b.imageUrl ? '<section><img src="'+esc(b.imageUrl)+'" alt="'+esc(b.title)+'" style="display:block;width:'+Number(b.width||520)+'px;height:'+Number(b.height||280)+'px;object-fit:'+esc(b.imageFit||'cover')+';max-width:100%"></section>' : '<section>'+esc(b.title||'Image')+'</section>';
      if (b.type === 'container') return '<div style="width:'+Number(b.width||520)+'px;min-height:'+Number(b.height||220)+'px;border:1px solid #ddd;border-radius:'+Number(b.radius??14)+'px;margin:24px 7%">'+esc(b.title)+'</div>';
      if (b.type === 'shape') return '<div style="width:'+Number(b.width||180)+'px;height:'+Number(b.height||110)+'px;background:'+esc(b.backgroundColor||'#dedaff')+';border-radius:'+(b.shape==='circle'?'50%':Number(b.radius??16)+'px')+';margin:24px 7%"></div>';
      if (b.type === 'navbar') return '<header><strong>'+esc(b.title)+'</strong><nav>'+esc(b.text)+'</nav></header>';
      if (b.type === 'hero') return '<section class="hero"><h1>'+esc(b.title)+'</h1><p>'+esc(b.text)+'</p><a class="button">'+esc(b.button)+'</a></section>';
      if (b.type === 'columns') return '<section class="columns"><div><h2>'+esc(b.title)+'</h2><p>'+esc(b.text)+'</p></div><div class="art">Your story starts here.</div></section>';
      if (b.type === 'footer') return '<footer><strong>'+esc(b.title)+'</strong><p>'+esc(b.text)+'</p></footer>';
      if (b.type === 'heading') return '<section><h2>'+esc(b.title)+'</h2></section>';
      if (b.type === 'text') return '<section><p>'+esc(b.text)+'</p></section>';
      if (b.type === 'cards') return '<section><h2>'+esc(b.title)+'</h2><div class="columns">'+String(b.text || '').split(String.fromCharCode(10)).filter(Boolean).map(x=>'<div class="art"><h3>'+esc(x)+'</h3><p>Describe this feature.</p></div>').join('')+'</div></section>';
      if (b.type === 'testimonial') return '<section class="art"><blockquote>'+esc(b.title)+'</blockquote><p>'+esc(b.text)+'</p></section>';
      if (b.type === 'faq') return '<section><h2>'+esc(b.title)+'</h2>'+String(b.text || '').split(String.fromCharCode(10)).filter(Boolean).map((x,i)=>i%2===0?'<h3>'+esc(x)+'</h3>':'<p>'+esc(x)+'</p>').join('')+'</section>';
      if (b.type === 'divider') return '<hr style="border:0;border-top:1px solid #ddd;margin:24px 7%">';
      if (b.type === 'spacer') return '<div style="height:72px"></div>';
      if (b.type === 'list') return '<section><h2>'+esc(b.title)+'</h2><ul>'+String(b.text || '').split(String.fromCharCode(10)).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>';
      if (b.type === 'button') return '<section><a class="button" href="'+esc(safeUrl(b.href))+'">'+esc(b.title)+'</a></section>';
      if (b.type === 'link') return '<section><a href="'+esc(safeUrl(b.href))+'">'+esc(b.title)+'</a></section>';
      return '<section class="art">'+esc(b.title || 'Image')+'</section>';
    };
    const parts = blocks.map(b => '<div style="'+styleOf(b)+'">'+renderBlock(b)+'</div>').join('');
    const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(projectName)+'</title><style>*{box-sizing:border-box}body{margin:0;font:16px Arial,sans-serif;color:#20232b}header,footer{padding:24px 7%;display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid #eee}section{padding:64px 8%;max-width:1200px;margin:auto}.hero{background:#f4f1ff;min-height:480px;padding-top:90px}.hero h1{font-size:clamp(40px,7vw,76px);max-width:760px}.hero p{font-size:19px;color:#747987}.button{display:inline-block;background:#6557e8;color:white;padding:14px 22px;border-radius:9px;text-decoration:none}.columns{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.art{background:#f2efff;border-radius:18px;padding:60px;text-align:center}footer{display:block;background:#fafafa}@media(max-width:650px){.columns{grid-template-columns:1fr}header{display:block}section{padding:42px 7%}}</style></head><body>'+parts+'</body></html>';
    const url = URL.createObjectURL(new Blob([html], {type:'text/html'}));
    const a = document.createElement('a'); a.href=url; a.download=(projectName || 'mavlo-site').replace(/[^a-z0-9-_]+/gi,'-').toLowerCase()+'.html'; a.click(); URL.revokeObjectURL(url);
  };
  const projectInput = useRef(null);
  const exportProjectFile = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'mavlo', version: 1, name: projectName, pages, activePageId: activePage?.id })], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = (projectName || 'mavlo-project').replace(/[^a-z0-9-_]+/gi,'-').toLowerCase()+'.mavlo.json'; a.click(); URL.revokeObjectURL(url);
  };
  const importProjectFile = file => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.app !== 'mavlo' || !Array.isArray(data.pages) || !data.pages.length) throw new Error('invalid');
        setPages(data.pages); setActivePageId(data.activePageId || data.pages[0].id); setProjectName(data.name || 'Imported website'); setSelected(null);
      } catch { alert('That file is not a valid Mavlo project.'); }
    };
    reader.readAsText(file);
  };
  const importWebsite = file => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const doc = new DOMParser().parseFromString(String(reader.result), 'text/html');
      const imported = [];
      doc.body.querySelectorAll('h1,h2,h3,p,a,img,header,footer').forEach(node => {
        const value = (node.innerText || node.getAttribute('alt') || node.textContent || '').trim();
        if (!value && node.tagName !== 'IMG') return;
        if (/^H[1-3]$/.test(node.tagName)) imported.push({...makeBlock('heading'),title:value});
        else if (node.tagName === 'P') imported.push({...makeBlock('text'),text:value});
        else if (node.tagName === 'A') imported.push({...makeBlock('link'),title:value});
        else if (node.tagName === 'IMG') imported.push({...makeBlock('image'),title:node.getAttribute('alt') || 'Imported image'});
        else if (node.tagName === 'HEADER') imported.push({...makeBlock('navbar'),title:value.slice(0,60)});
        else if (node.tagName === 'FOOTER') imported.push({...makeBlock('footer'),title:value.slice(0,60)});
      });
      if (!imported.length) { alert('No supported text or content elements were found in that HTML file.'); return; }
      setBlocks(imported); setSelected(null); setSaved(false);
      alert('Imported '+imported.length+' supported elements. Review the result; original CSS and scripts are not imported.');
    };
    reader.readAsText(file);
  };

  const handleLibraryDragStart = (event, type) => {
    setDragged({ kind: 'new', type });
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('text/plain', type);
  };
  const handleBlockDragStart = (event, id) => {
    setDragged({ kind: 'move', id });
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
  };
  const handleDrop = (targetId = null) => {
    if (!dragged) return;
    if (dragged.kind === 'new') {
      const block = makeBlock(dragged.type);
      setBlocks(items => {
        const next = [...items];
        const index = targetId ? next.findIndex(item => item.id === targetId) : -1;
        next.splice(index < 0 ? next.length : index, 0, block);
        return next;
      });
      setSelected(block.id);
    } else if (dragged.kind === 'move' && dragged.id !== targetId) {
      setBlocks(items => {
        const next = [...items];
        const from = next.findIndex(item => item.id === dragged.id);
        const to = targetId ? next.findIndex(item => item.id === targetId) : next.length - 1;
        if (from < 0 || to < 0) return items;
        const [item] = next.splice(from, 1);
        const insertAt = from < to ? to - 1 : to;
        next.splice(Math.min(insertAt, next.length), 0, item);
        return next;
      });
    }
    setDragged(null);
    setSaved(false);
  };
  const current = blocks.find((block) => block.id === selected);
  const filtered = useMemo(() => library.map(group => ({ ...group, items: group.items.filter(item => item.name.toLowerCase().includes(search.toLowerCase())) })).filter(group => group.items.length), [search]);

  const addBlock = (type) => {
    const block = makeBlock(type);
    setBlocks(items => [...items, block]);
    setSelected(block.id);
    setSaved(false);
  };
  const editBlock = (id, key, value) => {
    const patch = typeof key === 'object' ? key : { [key]: value };
    setBlocks(items => items.map(block => block.id === id ? { ...block, ...patch } : block));
    setSaved(false);
  };
  const moveBlock = (direction) => {
    const index = blocks.findIndex(block => block.id === selected);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    setBlocks(copy);
    setSaved(false);
  };
  const deleteBlock = () => {
    setBlocks(items => items.filter(block => block.id !== selected));
    setSelected(null);
    setSaved(false);
  };

  const duplicateBlock = () => {
    const src = blocks.find(b => b.id === selected);
    if (!src) return;
    const copy = { ...src, id: crypto.randomUUID(), ...(src.type === 'textBox' ? { x: (src.x ?? 120) + 24, y: (src.y ?? 150) + 24 } : {}) };
    setBlocks(items => { const next = [...items]; next.splice(items.findIndex(b => b.id === selected) + 1, 0, copy); return next; });
    setSelected(copy.id);
    setSaved(false);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      const typing = ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') { event.preventDefault(); event.shiftKey ? redo() : undo(); }
      else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') { event.preventDefault(); redo(); }
      else if (!typing && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'd' && selected) { event.preventDefault(); duplicateBlock(); }
      else if (!typing && event.key === 'Escape') { setSelected(null); }
      else if (!typing && selected && event.key.startsWith('Arrow') && blocks.find(b => b.id === selected)?.type === 'textBox') {
        event.preventDefault();
        const b = blocks.find(x => x.id === selected);
        const step = event.shiftKey ? 10 : 1;
        editBlock(b.id, { x: Math.max(0, (b.x ?? 120) + (event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0)), y: Math.max(0, (b.y ?? 150) + (event.key === 'ArrowDown' ? step : event.key === 'ArrowUp' ? -step : 0)) });
      }
      else if (!typing && event.key === 'Delete' && selected) { event.preventDefault(); deleteBlock(); }
      else if (!typing && event.key === '/') { event.preventDefault(); document.querySelector('.search-box input')?.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
  return (
    <div className={`app-shell ${preview ? 'preview-mode' : ''}`}>
      <header className="topbar">
        <div className="brand"><img className="brand-mark-image" src={import.meta.env.BASE_URL+'mavlo-studio-mark.svg'} alt="Mavlo Studio"/> <span>mavlo</span><span className="studio-label">STUDIO</span></div>
        <div className="project-title"><span className="status-dot"/>{renamingProject ? <input className="project-name-input" value={projectName} autoFocus onChange={e=>setProjectName(e.target.value)} onBlur={()=>setRenamingProject(false)} onKeyDown={e=>{if(e.key==="Enter")setRenamingProject(false)}}/> : <button className="project-name-button" onClick={()=>setRenamingProject(true)}>{projectName}<ChevronDown size={14}/></button>}<span className="save-status">{storageFull ? 'Not saved: browser storage is full' : saved ? 'Saved on this device' : 'Saving…'}</span></div>
        <div className="top-actions"><button className="preview-button" onClick={()=>{saveToProjectLibrary();setShowProjects(true);}}>Projects</button>
          <button className="icon-button" title="Undo (Ctrl+Z)" onClick={undo} disabled={historyIndex===0}><Undo2 size={17}/></button>
          <button className="icon-button" title="Redo (Ctrl+Y)" onClick={redo} disabled={historyIndex>=history.length-1}><Redo2 size={17}/></button>
          <span className="top-divider"/>
          <button className="preview-button" onClick={() => setPreview(!preview)}><Eye size={16}/>{preview ? 'Back to editor' : 'Preview'}</button>
          <button className="publish-button" onClick={exportWebsite}><Globe2 size={15}/> Export HTML</button>
        </div>
      </header>

      {showProjects && <div className="projects-backdrop" onClick={()=>setShowProjects(false)}><section className="projects-dialog" onClick={e=>e.stopPropagation()}>
        <div className="projects-dialog-head"><div><span className="eyebrow">MAVLO WORKSPACE</span><h2>Your websites</h2><p>Save, reopen and organise your website projects on this device.</p></div><button className="icon-button" onClick={()=>setShowProjects(false)}><X size={17}/></button></div>
        <button className="new-project-card" onClick={createNewProject}><Plus size={20}/><span><strong>Create a new website</strong><small>Start with a fresh page and components.</small></span></button>
        <div className="saved-project-list">{projectLibrary.length ? projectLibrary.map(project=><article className="saved-project-card" key={project.id}><button className="saved-project-open" onClick={()=>openSavedProject(project)}><span className="saved-project-thumb"><Globe2 size={22}/></span><span><strong>{project.name}</strong><small>{project.pages.length} pages · Updated {new Date(project.updatedAt).toLocaleDateString()}</small></span></button><button className="icon-button" title="Delete saved project" onClick={()=>deleteSavedProject(project.id)}><Trash2 size={15}/></button></article>) : <p className="empty-projects">No saved projects yet. Save this website to add it to your workspace.</p>}</div>
      </section></div>}
      <div className="workspace">
        {!preview && <aside className="left-panel">
          <div className="panel-tabs"><button className={activeTab === 'Elements' ? 'active' : ''} onClick={() => setActiveTab('Elements')}><Plus size={15}/> Elements</button><button className={activeTab === 'Pages' ? 'active' : ''} onClick={() => setActiveTab('Pages')}><FilePlus2 size={15}/> Pages</button></div>
          {activeTab === 'Elements' ? <>
            <div className="file-actions"><button onClick={()=>importInput.current?.click()}>Import HTML</button><button onClick={exportWebsite}>Export HTML</button><button onClick={exportProjectFile}>Save project file</button><button onClick={()=>projectInput.current?.click()}>Open project file</button><input ref={projectInput} type="file" accept=".json,application/json" hidden onChange={e=>{importProjectFile(e.target.files?.[0]);e.target.value="";}}/><input ref={importInput} type="file" accept=".html,.htm,text/html" hidden onChange={e=>{importWebsite(e.target.files?.[0]);e.target.value="";}}/></div><div className="panel-heading"><div><h2>Add elements</h2><p>Pick a piece to add to your page.</p></div><span className="tiny-spark"><Sparkles size={15}/></span></div>
            <label className="search-box"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find an element..."/><kbd>/</kbd></label>
            <div className="element-groups">{filtered.map(group => <div className="element-group" key={group.group}><h3>{group.group}</h3><div className="element-grid">{group.items.map(item => <button className="element-card" key={item.type} draggable onDragStart={(event) => handleLibraryDragStart(event, item.type)} onDragEnd={() => setDragged(null)} onClick={() => addBlock(item.type)}><span className="element-icon"><item.icon size={19}/></span><span>{item.name}</span></button>)}</div></div>)}</div>
            <div className="tip-card"><div className="tip-icon"><Sparkles size={15}/></div><div><strong>Keep it simple</strong><p>Add a few pieces, then arrange them into your own website.</p></div></div>
          </> : <div className="pages-panel"><div className="panel-heading"><div><h2>Your pages</h2><p>{pages.length} {pages.length === 1 ? 'page' : 'pages'} in this website.</p></div></div>{pages.map(page => <button className={page.id === activePage?.id ? 'page-row active' : 'page-row'} key={page.id} onClick={() => { setActivePageId(page.id); setSelected(null); }}><Globe2 size={16}/><span>{page.name}</span>{page.id === activePage?.id && <span className="page-dot"/>}</button>)}<button className="add-page" onClick={() => { const page = { id: crypto.randomUUID(), name: `Page ${pages.length + 1}`, blocks: [makeBlock('navbar'), makeBlock('hero'), makeBlock('footer')] }; setPages(items => [...items, page]); setActivePageId(page.id); setSelected(null); setSaved(false); }}><Plus size={15}/> Add a page</button><button className="add-page" disabled={pages.length < 2} onClick={() => { if (pages.length < 2 || !window.confirm('Delete the page "' + pageName + '"?')) return; const rest = pages.filter(page => page.id !== activePage.id); setPages(rest); setActivePageId(rest[0].id); setSelected(null); }}><Trash2 size={15}/> Delete this page</button></div>}
        </aside>}

        <main className="canvas-area" onClick={() => setSelected(null)}>
          <div className="canvas-toolbar"><div className="breadcrumb"><span>{projectName}</span><ChevronRight size={13}/><strong>{pageName}</strong></div><div className="canvas-tools"><label className="width-control">Width <select value={pageWidth} onChange={e=>setPageWidth(e.target.value)}><option value="760">760</option><option value="960">960</option><option value="1160">1160</option><option value="1320">1320</option><option value="1440">1440</option><option value="100%">Fluid</option></select></label><button className={device === 'desktop' ? 'chosen' : ''} onClick={(e) => {e.stopPropagation();setDevice('desktop')}} title="Desktop"><Monitor size={16}/></button><button className={device === 'mobile' ? 'chosen' : ''} onClick={(e) => {e.stopPropagation();setDevice('mobile')}} title="Mobile"><Smartphone size={16}/></button><span className="zoom-label">{device === 'desktop' ? '100%' : 'Mobile'}</span></div></div>
          <div className="page-stage" onDragOver={event => { event.preventDefault(); event.dataTransfer.dropEffect = dragged?.kind === 'move' ? 'move' : 'copy'; }} onDrop={event => { event.preventDefault(); handleDrop(null); }}><div className={`website-page ${device === 'mobile' ? 'mobile-page' : ''}`} style={{width:device==='mobile'?390:pageWidth==='100%'?'100%':Number(pageWidth)}} onClick={e => e.stopPropagation()}>
            {blocks.length === 0 ? <div className="empty-page"><div className="empty-icon"><LayoutTemplate size={25}/></div><h2>Your page is a blank canvas.</h2><p>Add an element from the left to get started.</p><button onClick={() => addBlock('hero')}><Plus size={15}/> Add your first element</button></div> : blocks.map(block => <Block key={block.id} block={block} selected={selected === block.id} onSelect={() => !preview && setSelected(block.id)} onEdit={editBlock} preview={preview} onDragStart={handleBlockDragStart} onDrop={handleDrop}/>)}
            {!preview && <button className="add-section" onClick={() => addBlock('hero')}><Plus size={15}/> Add section</button>}
          </div></div>
          <div className="canvas-footer"><span><span className="footer-dot"/> Your site is private until you publish it.</span><span>Made with <b>mavlo</b></span></div>
        </main>

        {!preview && <aside className="right-panel">
          <div className="right-heading"><h2>{current ? 'Edit element' : 'Page settings'}</h2><button className="icon-button" title="Help"><CircleHelp size={17}/></button></div>
          {current ? <div className="properties">
            <div className="selected-summary"><span className="property-icon"><Settings2 size={17}/></span><div><strong>{library.flatMap(g => g.items).find(i => i.type === current.type)?.name || current.type}</strong><small>Selected element</small></div></div>
            <div className="property-actions"><button onClick={() => moveBlock(-1)} title="Move up"><ArrowUp size={15}/></button><button onClick={() => moveBlock(1)} title="Move down"><ArrowDown size={15}/></button><button onClick={duplicateBlock} title="Duplicate (Ctrl+D)"><Copy size={15}/></button><button className="delete-action" onClick={deleteBlock} title="Delete element"><Trash2 size={15}/></button></div>
            <div className="property-section"><h3>Content</h3>
              {current.title !== undefined && current.type !== 'image' && <label className="field-label">Title<input value={current.title} onChange={e => editBlock(current.id, 'title', e.target.value)}/></label>}
              {current.text !== undefined && <label className="field-label">{current.type === 'navbar' ? 'Navigation links' : 'Text'}<textarea rows={current.type === 'list' ? 4 : 3} value={current.text} onChange={e => editBlock(current.id, 'text', e.target.value)}/></label>}
              {current.button !== undefined && <label className="field-label">Button label<input value={current.button} onChange={e => editBlock(current.id, 'button', e.target.value)}/></label>}
              {(current.type==='button'||current.type==='link') && <label className="field-label">Link URL<input value={current.href||''} placeholder="https://example.com" onChange={e=>editBlock(current.id,'href',e.target.value)}/></label>}
              {current.type==='image' && <><button className="upload-image-button" onClick={()=>imageInput.current?.click()}><Upload size={14}/> Upload your image</button><input ref={imageInput} hidden type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>1500000){alert('Please choose an image smaller than 1.5 MB.');e.target.value='';return;}const reader=new FileReader();reader.onload=()=>editBlock(current.id,'imageUrl',String(reader.result));reader.readAsDataURL(file);e.target.value='';}}/><label className="field-label">Image URL<input value={current.imageUrl?.startsWith('data:')?'':current.imageUrl||''} placeholder="https://..." onChange={e=>editBlock(current.id,'imageUrl',e.target.value)}/></label><label className="field-label">Alt text<input value={current.title||''} onChange={e=>editBlock(current.id,'title',e.target.value)}/></label><label className="field-label">Image fit<select value={current.imageFit||'cover'} onChange={e=>editBlock(current.id,'imageFit',e.target.value)}><option value="cover">Cover</option><option value="contain">Contain</option></select></label><label className="field-label">Width<input type="number" min="80" value={current.width||520} onChange={e=>editBlock(current.id,'width',Number(e.target.value))}/></label><label className="field-label">Height<input type="number" min="60" value={current.height||280} onChange={e=>editBlock(current.id,'height',Number(e.target.value))}/></label></>}
              {current.type === 'textBox' && <><label className="field-label">Horizontal position<input type="number" value={current.x ?? 120} onChange={e=>editBlock(current.id,'x',Number(e.target.value))}/></label><label className="field-label">Vertical position<input type="number" value={current.y ?? 150} onChange={e=>editBlock(current.id,'y',Number(e.target.value))}/></label><label className="field-label">Width<input type="number" min="80" value={current.width ?? 320} onChange={e=>editBlock(current.id,'width',Number(e.target.value))}/></label></>}
            </div>
            <div className="property-section"><h3>Appearance</h3>
              <label className="field-label color-field">Text color<input type="color" value={current.color || '#252837'} onChange={e => editBlock(current.id, 'color', e.target.value)}/></label>
              <label className="field-label color-field">Background color<input type="color" value={current.backgroundColor || '#ffffff'} onChange={e => editBlock(current.id, 'backgroundColor', e.target.value)}/></label>
              <label className="field-label">Text alignment<select value={current.textAlign || 'left'} onChange={e => editBlock(current.id, 'textAlign', e.target.value)}><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></label>
              <button className="reset-style-button" onClick={() => { editBlock(current.id, 'color', ''); editBlock(current.id, 'backgroundColor', ''); editBlock(current.id, 'textAlign', ''); }}>Reset appearance</button>
            </div>
            <div className="property-section"><h3>Motion</h3><label className="field-label">Entrance animation<select value={current.animation||'none'} onChange={e=>editBlock(current.id,'animation',e.target.value)}><option value="none">None</option><option value="fade">Fade in</option><option value="rise">Rise</option><option value="zoom">Zoom</option><option value="slide">Slide in</option></select></label></div>
            <div className="property-note"><Sparkles size={15}/><span>Changes apply to this element only.</span></div>
          </div> : <div className="page-settings"><div className="settings-preview"><div className="settings-preview-icon"><Globe2 size={21}/></div><strong>{pageName} page</strong><span>Your website page</span></div><label className="field-label">Page name<input value={pageName} onChange={e => {setPageName(e.target.value);setSaved(false)}}/></label><label className="field-label">Page width<select value={pageWidth} onChange={e=>setPageWidth(e.target.value)}><option value="760">760px — Compact</option><option value="960">960px — Standard</option><option value="1160">1160px — Wide</option><option value="1320">1320px — Extra wide</option><option value="1440">1440px — Maximum</option><option value="100%">100% — Fluid</option></select></label><div className="property-note"><MousePointer2 size={15}/><span>Select an element on the page to edit its content and move it around.</span></div></div>}
        </aside>}
      </div>
      <div className="bottom-hint"><span><kbd>Click</kbd> to select</span><span><kbd>+</kbd> to add elements</span><span>Simple by design <Sparkles size={12}/></span></div>
    </div>
  );
}