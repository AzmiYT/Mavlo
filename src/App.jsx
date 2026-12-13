import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignLeft, ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight,
  CircleHelp, Columns2, Eye, FilePlus2, FileCode2, FolderOpen, Globe2, Heading1, Image, Moon, Sun,
  LayoutTemplate, Link2, List, Menu, Monitor, MousePointer2, Plus,
  Redo2, Search, Settings2, ShieldCheck, Smartphone, Sparkles, Square, Trash2,
  Type, Undo2, X, Box as BoxIcon, Circle, Upload, Copy, Play, Pause, Clapperboard
} from 'lucide-react';

const library = [
  { group: 'Layout', items: [
    { type: 'html-div', name: 'Frame', hint: 'Generic container for grouping content.' },
    { type: 'html-section', name: 'Section', hint: 'A thematic section of a page.' },
    { type: 'html-main', name: 'Main', hint: 'The primary content area.' },
    { type: 'html-header', name: 'Header', hint: 'Introductory content or site header.' },
    { type: 'html-nav', name: 'Navigation', hint: 'A group of navigation links.' },
    { type: 'html-footer', name: 'Footer', hint: 'Footer content for a page or section.' },
  ]},
  { group: 'Text', items: [
    { type: 'html-h1', name: 'Heading 1', hint: 'The main page heading.' },
    { type: 'html-h2', name: 'Heading 2', hint: 'A second-level heading.' },
    { type: 'html-h3', name: 'Heading 3', hint: 'A third-level heading.' },
    { type: 'html-p', name: 'Paragraph', hint: 'A block of body text.' },
    { type: 'html-span', name: 'Inline text', hint: 'A short inline text element.' },
    { type: 'html-blockquote', name: 'Blockquote', hint: 'A quotation from another source.' },
    { type: 'html-pre', name: 'Code block', hint: 'Preformatted text or code.' },
  ]},
  { group: 'Media', items: [
    { type: 'html-img', name: 'Image', hint: 'An image with editable source and alt text.' },
    { type: 'html-video', name: 'Video', hint: 'An embedded video element.' },
    { type: 'html-figure', name: 'Figure', hint: 'Media with an optional caption.' },
  ]},
  { group: 'Actions', items: [
    { type: 'html-button', name: 'Button', hint: 'A clickable button.' },
    { type: 'html-a', name: 'Link', hint: 'A link to another page or destination.' },
  ]},
  { group: 'Forms', items: [
    { type: 'html-input', name: 'Input', hint: 'A single-line form field.' },
    { type: 'html-textarea', name: 'Text area', hint: 'A multi-line form field.' },
    { type: 'html-select', name: 'Select', hint: 'A dropdown choice field.' },
    { type: 'html-label', name: 'Label', hint: 'A caption for a form control.' },
    { type: 'html-form', name: 'Form', hint: 'A group of related form controls.' },
  ]},
  { group: 'Lists & separators', items: [
    { type: 'html-ul', name: 'Bulleted list', hint: 'An unordered list.' },
    { type: 'html-ol', name: 'Numbered list', hint: 'An ordered list.' },
    { type: 'html-li', name: 'List item', hint: 'An item inside a list.' },
    { type: 'html-hr', name: 'Divider', hint: 'A thematic break between content.' },
  ]},
  { group: 'Semantic structure', items: ['article','aside','address','hgroup','search','details','summary','dialog'].map(tag => ({type:'html-'+tag,name:'<'+tag+'>',hint:'Semantic HTML structure.'}))},
  { group: 'Inline text', items: ['abbr','cite','dfn','kbd','samp','var','sub','sup','u','s','del','ins','bdi','bdo','wbr','ruby','rt','rp','q','data','time'].map(tag => ({type:'html-'+tag,name:'<'+tag+'>',hint:'Inline text and annotation element.'}))},
  { group: 'Lists & tables', items: ['dl','dt','dd','menu','table','caption','colgroup','col','thead','tbody','tfoot','tr','th','td'].map(tag => ({type:'html-'+tag,name:'<'+tag+'>',hint:'Structured list or table element.'}))},
  { group: 'Media & graphics', items: ['picture','source','track','map','area','canvas','svg','math','iframe','object','embed','param','audio'].map(tag => ({type:'html-'+tag,name:'<'+tag+'>',hint:'Media, graphics or embedded content.'}))},
  { group: 'Advanced & metadata', items: ['datalist','fieldset','legend','meter','progress','output','optgroup','option','template','slot','portal','base','link','meta','title','style','noscript'].map(tag => ({type:'html-'+tag,name:'<'+tag+'>',hint:'Advanced HTML or document metadata element.'}))},
];

const makeBlock = (type) => {
  const base = { id: crypto.randomUUID(), type };
  const defaults = {
    'html-div': { title: 'Frame', text: 'Add content inside this frame.' },
    'html-section': { title: 'Section', text: 'Add a section description.' },
    'html-main': { title: 'Main content', text: 'Your primary page content.' },
    'html-header': { title: 'Header', text: 'Introductory content.' },
    'html-nav': { title: 'Navigation', text: 'Home     About     Contact' },
    'html-footer': { title: 'Footer', text: '© Your website' },
    'html-h1': { title: 'Your heading' }, 'html-h2': { title: 'Section heading' }, 'html-h3': { title: 'Small heading' },
    'html-p': { text: 'Write something meaningful for your visitors.' }, 'html-span': { text: 'Inline text' },
    'html-blockquote': { text: 'Add a quotation here.' }, 'html-pre': { text: 'Your code goes here.' },
    'html-img': { title: 'Image', imageUrl: '', imageFit: 'cover' }, 'html-video': { title: 'Video', text: 'Add a video URL.' },
    'html-figure': { title: 'Figure', text: 'Add a caption.' }, 'html-button': { title: 'Button' }, 'html-a': { title: 'Link' },
    'html-input': { title: 'Input', placeholder: 'Enter text' }, 'html-textarea': { title: 'Text area', placeholder: 'Write here…' },
    'html-select': { title: 'Select', text: 'Option one' }, 'html-label': { title: 'Field label' }, 'html-form': { title: 'Form' },
    'html-ul': { title: 'List', text: 'First item\\nSecond item\\nThird item' }, 'html-ol': { title: 'List', text: 'First item\\nSecond item\\nThird item' },
    'html-li': { title: 'List item' }, 'html-hr': {},
  };
  const isHtml = type.startsWith('html-');
  return { ...base, ...(defaults[type] || {}), ...(isHtml ? { htmlTag: type.slice(5), x: 48, y: 48, width: ['div','section','main','header','nav','footer','form'].includes(type.slice(5)) ? 520 : undefined } : {}) };
};

const sanitizeImportedHtml = source => {
  const doc = new DOMParser().parseFromString(String(source || ''), 'text/html');
  doc.querySelectorAll('script,object,embed,meta[http-equiv="refresh"]').forEach(node => node.remove());
  doc.querySelectorAll('*').forEach(node => {
    [...node.attributes].forEach(attr => {
      const name = attr.name.toLowerCase();
      const value = String(attr.value || '').trim();
      if (name.startsWith('on') || name === 'srcdoc' || (['href','src','action','formaction','xlink:href'].includes(name) && /^javascript:/i.test(value))) {
        node.removeAttribute(attr.name);
      }
    });
  });
  return '<!doctype html>\\n' + doc.documentElement.outerHTML;
};

const safeUrl = (url, fallback = '#') => /^(https?:|mailto:|tel:|#|\/)/i.test(String(url || '').trim()) ? String(url).trim() : fallback;


const BASE_KEYS=[{id:'a',time:0,opacity:0,y:24,scale:.96,rotate:0,curve:[.22,1,.36,1]},{id:'b',time:1000,opacity:1,y:0,scale:1,rotate:0,curve:[.22,1,.36,1]}];
const motionClass=b=>'mavlo-motion-'+String(b.id).replace(/[^a-z0-9_-]/gi,'');
const motionCss=list=>list.filter(b=>b.keyframes?.length>1).map(b=>{const d=Math.max(100,Number(b.animationDuration)||1000);const k=b.keyframes.map(f=>{const c=f.curve||[.22,1,.36,1];return (f.time/d*100)+'%{opacity:'+(f.opacity??1)+';transform:translateY('+(f.y??0)+'px) scale('+(f.scale??1)+') rotate('+(f.rotate??0)+'deg);animation-timing-function:cubic-bezier('+c.join(',')+')}'}).join('');return '@keyframes '+motionClass(b)+'{'+k+'} .'+motionClass(b)+'{animation:'+motionClass(b)+' '+d+'ms ease-out 1 both}'}).join('');
function AnimationEditor({block,onEdit,onClose,defaultDuration=1000}){
 const duration=block.animationDuration||defaultDuration;const keys=block.keyframes?.length?block.keyframes:BASE_KEYS.map(k=>({...k,time:k.time===1000?duration:k.time}));
 const [time,setTime]=useState(0),[playing,setPlaying]=useState(false),[selectedId,setSelectedId]=useState(keys[0].id);
 const frame=keys.find(k=>k.id===selectedId)||keys[0],curve=frame.curve||[.22,1,.36,1];
 useEffect(()=>{if(!playing)return;const t=setInterval(()=>setTime(v=>{if(v>=duration){setPlaying(false);return duration}return v+20}),20);return()=>clearInterval(t)},[playing,duration]);
 const change=patch=>onEdit(block.id,{keyframes:keys.map(k=>k.id===frame.id?{...k,...patch}:k)});
 const add=()=>{const f={...frame,id:crypto.randomUUID(),time};onEdit(block.id,{keyframes:[...keys.filter(k=>k.time!==time),f].sort((a,b)=>a.time-b.time)});setSelectedId(f.id)};
 return <div className="help-backdrop animation-backdrop" onClick={onClose}><section className="animation-dialog" onClick={e=>e.stopPropagation()}>
 <div className="animation-dialog-head"><div><span className="eyebrow">MAVLO MOTION STUDIO</span><h2>Animation editor</h2><p>Keyframe timeline and easing graph.</p></div><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
 <div className="animation-dialog-body"><div className="animation-timeline-panel"><div className="animation-track-head"><strong>{block.title||block.type}</strong><label>Duration <input type="number" min="100" max="10000" step="100" value={duration} onChange={e=>onEdit(block.id,'animationDuration',Number(e.target.value)||1000)}/> ms</label></div>
 <div className="timeline-track"><div className="timeline-track-label">Transform</div><div className="timeline-track-line">{keys.map(k=><button key={k.id} className={k.id===selectedId?'timeline-keyframe active':'timeline-keyframe'} style={{left:(k.time/duration*100)+'%'}} onClick={()=>{setSelectedId(k.id);setTime(k.time)}}/>)}<div className="timeline-playhead" style={{left:(time/duration*100)+'%'}}/></div></div>
 <input className="timeline-scrubber" type="range" min="0" max={duration} value={Math.min(time,duration)} onChange={e=>setTime(Number(e.target.value))}/>
 <div className="timeline-controls"><button onClick={()=>setTime(0)}>↤</button><button className="timeline-play" onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={14}/>:<Play size={14}/>} {playing?'Pause':'Play'}</button><span>{time} / {duration} ms</span><button className="add-keyframe-button" onClick={add}><Plus size={14}/> Add keyframe</button></div></div>
 <div className="animation-inspector"><strong>Keyframe properties</strong>
 <label className="animation-value-field">Opacity <input type="range" min="0" max="1" step=".01" value={frame.opacity??1} onChange={e=>change({opacity:Number(e.target.value)})}/></label>
 <label className="animation-value-field">Vertical offset <input type="range" min="-240" max="240" value={frame.y??0} onChange={e=>change({y:Number(e.target.value)})}/></label>
 <label className="animation-value-field">Scale <input type="range" min=".2" max="2" step=".01" value={frame.scale??1} onChange={e=>change({scale:Number(e.target.value)})}/></label>
 <label className="animation-value-field">Rotation <input type="range" min="-180" max="180" value={frame.rotate??0} onChange={e=>change({rotate:Number(e.target.value)})}/></label>
 <div className="graph-editor"><strong>Graph editor · Bezier curve</strong><svg viewBox="0 0 120 100"><path className="graph-grid" d="M10 10V90H110 M10 50H110 M60 10V90"/><path className="graph-curve" d={'M10 90 C '+(10+curve[0]*100)+' '+(90-curve[1]*80)+' '+(10+curve[2]*100)+' '+(90-curve[3]*80)+' 110 10'}/></svg>
 {['X1','Y1','X2','Y2'].map((name,i)=><label className="curve-control" key={name}>{name}<input type="range" min="0" max="1" step=".01" value={curve[i]} onChange={e=>{const c=[...curve];c[i]=Number(e.target.value);change({curve:c})}}/></label>)}</div>
 <button className="delete-keyframe-button" disabled={keys.length<=2} onClick={()=>{const rest=keys.filter(k=>k.id!==frame.id);onEdit(block.id,{keyframes:rest});setSelectedId(rest[0].id)}}><Trash2 size={13}/> Delete keyframe</button></div></div>
 <div className="animation-dialog-foot"><span>Animation data is stored on the selected element.</span><button className="publish-button" onClick={onClose}>Done</button></div></section></div>;
}

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function Block({ block, selected, onSelect, onEdit, preview, onDragStart, onDrop, dragging, children }) {
  const isHtmlElement = block.type.startsWith('html-');
  const common = { draggable: !preview && block.type !== 'textBox' && !isHtmlElement, onDragStart: (event) => onDragStart(event, block.id), onDragOver: (event) => event.preventDefault(), onDrop: (event) => { event.preventDefault(); event.stopPropagation(); onDrop(block.id); }, className: `site-block block-${block.type} motion-${block.animation || 'none'} ${block.keyframes?.length > 1 ? motionClass(block) : ''} ${selected && !preview ? 'is-selected' : ''} ${dragging ? 'is-dragging' : ''}`, style: { ...(block.importedStyle ? Object.fromEntries(block.importedStyle.split(';').map(part=>part.trim()).filter(Boolean).map(part=>{const at=part.indexOf(':');return at>0?[part.slice(0,at).trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase()),part.slice(at+1).trim()]:['',''];}).filter(([key])=>key)) : {}), color: block.color || undefined, backgroundColor: block.backgroundColor || undefined, backgroundImage: block.backgroundGradient || undefined, textAlign: block.textAlign || undefined, width: block.width ? `${block.width}px` : undefined, height: block.height ? `${block.height}px` : undefined, maxWidth: '100%', ...(block.type.startsWith('html-') ? { position:block.isImported?'relative':'absolute', left:block.x ?? (block.isImported?0:48), top:block.y ?? (block.isImported?0:48), zIndex:block.zIndex ?? 1, cursor:'move' } : {}) }, onPointerDown: event => {
    if (preview || !isHtmlElement || event.button !== 0 || event.target.closest('input,textarea,select,button,a,.html-resize-handle')) return;
    event.preventDefault(); event.stopPropagation();
    const sx=event.clientX, sy=event.clientY, ox=block.x??48, oy=block.y??48;
    const move=ev=>onEdit(block.id,{x:Math.max(0,ox+ev.clientX-sx),y:Math.max(0,oy+ev.clientY-sy)});
    const cleanup=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',cleanup);window.removeEventListener('pointercancel',cleanup);};
    window.addEventListener('pointermove',move);window.addEventListener('pointerup',cleanup,{once:true});window.addEventListener('pointercancel',cleanup,{once:true});
  }, onClick: (event) => { event.stopPropagation(); onSelect(); } };
  const action = (key, value) => onEdit(block.id, key, value);
  return (
    <section {...common}>
      {!preview && selected && <span className="selected-tag"> {block.htmlTag ? '<'+block.htmlTag+'>' : block.type} </span>}
      {!preview && selected && block.type.startsWith('html-') && <span className="html-resize-handle" title="Resize element" onPointerDown={e=>{e.preventDefault();e.stopPropagation();const sx=e.clientX,sy=e.clientY,sw=block.width||240,sh=block.height||160;const move=ev=>onEdit(block.id,{width:Math.max(40,sw+ev.clientX-sx),height:Math.max(24,sh+ev.clientY-sy)});const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});}}/>}
      {block.type === 'html-document' && <iframe className="imported-document-frame" title="Imported website preview" sandbox="allow-forms allow-popups" srcDoc={block.rawHtml || '<!doctype html><html><body></body></html>'} />}
      {block.type.startsWith('html-') && (() => {
        const tag = block.htmlTag || block.type.slice(5);
        const content = block.htmlText ?? block.text ?? block.title ?? '';
        const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
        const attrs = {...(block.htmlAttributes || {})};
        delete attrs.children;
        delete attrs.dangerouslySetInnerHTML;
        if (attrs.href) attrs.href = safeUrl(attrs.href);
        if (attrs.src && !['data:','blob:'].some(prefix=>String(attrs.src).startsWith(prefix))) attrs.src = safeUrl(attrs.src, '');
        if (tag === 'iframe') { attrs.sandbox = attrs.sandbox || 'allow-forms allow-scripts allow-same-origin'; attrs.loading = attrs.loading || 'lazy'; }
        if (tag === 'form' && !preview) attrs.onSubmit = event => event.preventDefault();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button') attrs.disabled = preview ? attrs.disabled : true;
        const styleText = block.importedStyle || '';
        const importedStyle = Object.fromEntries(styleText.split(';').map(part=>part.trim()).filter(Boolean).map(part=>{const at=part.indexOf(':');return at>0?[part.slice(0,at).trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase()),part.slice(at+1).trim()]:['',''];}).filter(([key])=>key));
        const style = {...importedStyle};
        const HtmlTag = tag;
        const childContent = content ? content : undefined;
        const body = voidTags.has(tag) ? undefined : <>{childContent}{children}</>;
        return <div className="html-canvas-element" style={{position:'relative',minHeight:0,width:'auto',maxWidth:'100%',minWidth:0,padding:0,boxSizing:'border-box',overflow:'visible'}}>
          {selected && !preview && <span className="html-tag-label">{'<'+tag+'>'}</span>}
          {React.createElement(HtmlTag,{...attrs,style:{...style,...(attrs.style||{})},className:[attrs.className, 'mavlo-imported-element'].filter(Boolean).join(' ')},body)}
        </div>;
      })()}
      {block.type === 'header' && <div className="simple-header"><strong>{block.title}</strong><span>{block.text}</span></div>}
      {block.type === 'textBox' && <div className="free-text-box" style={{left:block.x ?? 120,top:block.y ?? 150,width:block.width ?? 320}} onPointerDown={e=>{if(preview)return;e.stopPropagation();const el=e.currentTarget;const sx=e.clientX,sy=e.clientY,ox=block.x??120,oy=block.y??150;el.setPointerCapture(e.pointerId);const move=ev=>{onEdit(block.id,{x:Math.max(0,ox+ev.clientX-sx),y:Math.max(0,oy+ev.clientY-sy)});};const up=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);};el.addEventListener('pointermove',move);el.addEventListener('pointerup',up,{once:true});}}><span>{block.title}</span></div>}
      {block.type === 'navbar' && <div className="mock-nav"><strong>{block.title}</strong><span>{block.text}</span><button className="nav-menu"><Menu size={17}/></button></div>}
      {block.type === 'hero' && <div className="hero-content"><span className="eyebrow">A LITTLE INTRODUCTION</span><h1>{block.title}</h1><p>{block.text}</p><button className="primary-cta">{block.button}</button><div className="hero-orb" /></div>}
      {block.type === 'columns' && <div className="columns-content"><div><span className="eyebrow">MADE TO FIT</span><h2>{block.title}</h2><p>{block.text}</p></div><div className="column-art"><Sparkles size={34}/><span>Good ideas<br/>start here.</span></div></div>}
      {block.type === 'footer' && <div className="footer-content"><strong>{block.title}</strong><span>{block.text}</span></div>}
      {block.type === 'heading' && <h2 className="simple-heading">{block.title}</h2>}
      {block.type === 'text' && <p className="simple-text">{block.text}</p>}
      {block.type === 'image' && <div className="image-element" style={{width:block.width ? `${block.width}px` : '100%',height:block.height ? `${block.height}px` : 'auto'}}>{block.imageUrl ? <img src={block.imageUrl} alt={block.title||'Website image'} style={{objectFit:block.imageFit||'cover'}}/> : <div className="image-placeholder"><Image size={25}/><span>{block.title || 'Upload an image'}</span></div>}</div>}
      {block.type === 'container' && <div className="free-container" style={{width:block.width ? `${block.width}px` : '100%',minHeight:block.height ? `${block.height}px` : 180,borderRadius:block.radius??14}}><span className="container-label">{block.title || 'Frame'}</span><div className="container-children" onDragOver={event=>{event.preventDefault();event.stopPropagation();event.dataTransfer.dropEffect=dragging?'move':'copy';}} onDrop={event=>{event.preventDefault();event.stopPropagation();onDrop(block.id);}}>{children}{children.length===0 && <span className="container-empty">Drop elements here</span>}</div></div>}
      {block.type === 'shape' && <div className="shape-element" style={{width:block.width ? `${block.width}px` : '100%',minHeight:block.height ? `${block.height}px` : 120,height:block.height ? `${block.height}px` : undefined,borderRadius:block.shape==='circle'?'50%':(block.radius??16)}}/>}
      {block.type === 'button' && <div className="button-wrap"><a className="primary-cta" href={preview ? safeUrl(block.href) : undefined} onClick={e=>{if(!preview)e.preventDefault();}}>{block.title}</a></div>}
      {block.type === 'link' && <div className="link-wrap"><a href={preview ? safeUrl(block.href) : undefined} onClick={e=>{if(!preview)e.preventDefault();}}>{block.title} <span>↗</span></a></div>}
      {block.type === 'list' && <div className="list-content"><h3>{block.title}</h3><ul>{block.text.split('\n').map((item, i) => <li key={i}>{item}</li>)}</ul></div>}
      {block.type === 'cards' && <div className="cards-content"><h2>{block.title}</h2><div className="cards-grid">{(block.text || '').split('\n').filter(Boolean).map((item,i)=><article className="feature-card" key={i}><span className="feature-card-icon"><Sparkles size={18}/></span><h3>{item}</h3><p>Describe this feature and why it matters to your visitors.</p></article>)}</div></div>}
      {block.type === 'testimonial' && <div className="testimonial-content"><span className="eyebrow">KIND WORDS</span><blockquote>{block.title}</blockquote><p>{block.text}</p></div>}
      {block.type === 'faq' && <div className="faq-content"><h2>{block.title}</h2>{(block.text || '').split('\n').filter(Boolean).reduce((pairs,item,i,arr)=>i%2===0?[...pairs,{q:item,a:arr[i+1]||'Add an answer in the properties panel.'}]:pairs,[]).map((pair,i)=><article className="faq-item" key={i}><strong>{pair.q}</strong><p>{pair.a}</p></article>)}</div>}
      {block.type.startsWith('kit-') && <div className={`kit-element kit-${block.kind || 'layout'}`} data-element={block.type} style={block.type.includes('scroll') ? {maxHeight:block.height || 280,overflowY:'auto'} : undefined}><span className="kit-element-label">{block.title || 'Untitled element'}</span>{block.kind === 'button' && <a className="kit-action" href={preview ? safeUrl(block.href) : undefined} onClick={e=>{if(!preview)e.preventDefault();}}>{block.buttonLabel || block.title}</a>}{block.kind === 'text' && <p>{block.text}</p>}{block.kind === 'media' && <div className="kit-media-placeholder"><Image size={24}/><span>{block.text || 'Add media'}</span></div>}{block.kind === 'interactive' && (block.type.includes('accordion') || block.type.includes('faq-item') ? <details className="kit-accordion" open={preview ? undefined : false}><summary>{block.title || 'Open details'}</summary><p>{block.text}</p></details> : <div className="kit-control">{block.type.includes('checkbox') || block.type.includes('toggle') ? <label><input type="checkbox" disabled={!preview}/> {block.text || 'Option'}</label> : block.type.includes('select') ? <select disabled={!preview}><option>{block.text || 'Choose an option'}</option></select> : block.type.includes('textarea') ? <textarea placeholder={block.text || 'Write here…'} disabled={!preview}/> : <input placeholder={block.text || 'Enter a value'} type={block.type.includes('email')?'email':block.type.includes('number')?'number':'text'} disabled={!preview}/>}</div>)}{block.kind === 'nav' && <nav className="kit-nav"><a href="#home">Home</a><a href="#about">About</a><a href="#contact">Contact</a></nav>}{block.kind === 'layout' && <div className="kit-empty-area"><span>{block.text || 'Layout frame'}</span><div className="container-children" onDragOver={event=>{event.preventDefault();event.stopPropagation();event.dataTransfer.dropEffect=dragging?'move':'copy';}} onDrop={event=>{event.preventDefault();event.stopPropagation();onDrop(block.id);}}>{children}{children.length===0 && <small>Drop elements here</small>}</div></div>}{block.kind === 'card' && <div className="kit-card-body"><p>{block.text}</p></div>}{block.kind === 'data' && <div className="kit-data-body"><strong>{block.value || '—'}</strong><p>{block.text}</p></div>}</div>}
      {block.type === 'divider' && <hr className="content-divider"/>}
      {block.type === 'spacer' && <div className="content-spacer"/>}
      {!preview && selected && <><span className="block-handle"><MousePointer2 size={12}/> Selected</span><span className="resize-handle" title="Drag to resize" onPointerDown={event=>{event.preventDefault();event.stopPropagation();const el=event.currentTarget.parentElement;const rect=el.getBoundingClientRect();const sx=event.clientX,sy=event.clientY,sw=rect.width,sh=rect.height;const move=ev=>onEdit(block.id,{width:Math.max(40,Math.round(sw+ev.clientX-sx)),height:Math.max(28,Math.round(sh+ev.clientY-sy))});const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});}}/></>}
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
      blocks: [],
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
  const [showHelp, setShowHelp] = useState(false);
  const [showAnimationEditor, setShowAnimationEditor] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [codeModalMode, setCodeModalMode] = useState('export');
  const [htmlCode, setHtmlCode] = useState('');
  const [showPublish, setShowPublish] = useState(false);
  const [publishSlug, setPublishSlug] = useState('');
  const [publishMessage, setPublishMessage] = useState('');
  const [colorTheme, setColorTheme] = useState(() => localStorage.getItem('mavlo-color-theme') || 'light');
  const [motionDefaultDuration,setMotionDefaultDuration]=useState(()=>Number(localStorage.getItem('mavlo-motion-duration'))||1000);
  const [motionPreviewEnabled,setMotionPreviewEnabled]=useState(()=>localStorage.getItem('mavlo-motion-preview')!=='false');
  const [activeTab, setActiveTab] = useState('Elements');
  const [search, setSearch] = useState('');
  const [preview, setPreview] = useState(false);
  const [device, setDevice] = useState('desktop');
  const [mobilePanel, setMobilePanel] = useState(null);
  const [leftPanelMinimized, setLeftPanelMinimized] = useState(false);
  const [rightPanelMinimized, setRightPanelMinimized] = useState(false);
  const [expandedLayers, setExpandedLayers] = useState({});
  const [showMavloSearch, setShowMavloSearch] = useState(false);
  const [mavloQuery, setMavloQuery] = useState('');
  const [mavloResults, setMavloResults] = useState([]);
  const [mavloSearchState, setMavloSearchState] = useState('idle');
  const [authToken, setAuthToken] = useState(() => localStorage.getItem('mavlo-auth-token') || '');
  const [authUser, setAuthUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authUsername, setAuthUsername] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [cloudProjects, setCloudProjects] = useState([]);
  const [cloudProjectId, setCloudProjectId] = useState(null);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [cloudSaving, setCloudSaving] = useState(false);
  const [cloudMessage, setCloudMessage] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminStats, setAdminStats] = useState(null);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminQuery, setAdminQuery] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminNotice, setAdminNotice] = useState('');
  const [adminTab, setAdminTab] = useState('Overview');
  const [adminTrollPreview, setAdminTrollPreview] = useState(() => new URLSearchParams(window.location.search).get('mavlo-effect') || '');
  const [livePrank, setLivePrank] = useState(null);
  const [livePrankRevealed, setLivePrankRevealed] = useState(false);
  const [prankSending, setPrankSending] = useState('');
  const [selectedPrankEffect, setSelectedPrankEffect] = useState('ban');
  const [adminTrollShareMessage, setAdminTrollShareMessage] = useState('');
  const [adminCodes, setAdminCodes] = useState([]);
  const [codeRewardType, setCodeRewardType] = useState('PREMIUM_DAYS');
  const [codeRewardDays, setCodeRewardDays] = useState(1);
  const [codeCount, setCodeCount] = useState(1);
  const [codeMaxUses, setCodeMaxUses] = useState(1);
  const [codeExpiry, setCodeExpiry] = useState('');
  const [generatedCodes, setGeneratedCodes] = useState([]);
  const [showRedeem, setShowRedeem] = useState(false);
  const [redeemValue, setRedeemValue] = useState('');
  const [redeemMessage, setRedeemMessage] = useState('');
  const [redeemBusy, setRedeemBusy] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [billingPlans, setBillingPlans] = useState([]);
  const [billingMode, setBillingMode] = useState('disabled');
  const [billingBusy, setBillingBusy] = useState('');
  const [billingMessage, setBillingMessage] = useState('');
  const [testCheckout, setTestCheckout] = useState(null);
  const [testPaymentResult, setTestPaymentResult] = useState(null);



  const pageWidth = activePage?.width || '100%';
  const setPageWidth = width => setPages(items => items.map(page => page.id === activePage?.id ? {...page,width:width==='100%'?'100%':Number(width)} : page));

  useEffect(() => { localStorage.setItem('mavlo-motion-duration',String(motionDefaultDuration)); localStorage.setItem('mavlo-motion-preview',String(motionPreviewEnabled)); }, [motionDefaultDuration,motionPreviewEnabled]);
  useEffect(() => {
    document.documentElement.dataset.theme = colorTheme;
    localStorage.setItem('mavlo-color-theme', colorTheme);
  }, [colorTheme]);

  useEffect(() => {
    if (!authToken || !API_BASE) return;
    let cancelled = false;
    fetch(API_BASE + '/api/me', { headers: { Authorization: 'Bearer ' + authToken } })
      .then(response => { if (!response.ok) throw new Error('Session expired'); return response.json(); })
      .then(data => { if (!cancelled) setAuthUser(data.user || null); })
      .catch(() => { if (!cancelled) { localStorage.removeItem('mavlo-auth-token'); setAuthToken(''); setAuthUser(null); } });
    return () => { cancelled = true; };
  }, [authToken]);

  useEffect(() => {
    if (!authToken || !API_BASE) return;
    let stopped = false;
    const poll = async () => {
      try {
        const response = await fetch(API_BASE + '/api/session/effect', { headers: { Authorization: 'Bearer ' + authToken } });
        if (!response.ok) return;
        const data = await response.json();
        if (!stopped && data.effect?.effect) { setLivePrank(data.effect); setLivePrankRevealed(false); }
      } catch {}
    };
    const heartbeat = async () => {
      try { await fetch(API_BASE + '/api/session/presence', { method: 'POST', headers: { Authorization: 'Bearer ' + authToken } }); } catch {}
    };
    heartbeat(); poll();
    const timer = window.setInterval(() => { heartbeat(); poll(); }, 2500);
    return () => { stopped = true; window.clearInterval(timer); };
  }, [authToken]);

  const triggerLivePrank = async user => {
    setPrankSending(user.id); setAdminError(''); setAdminNotice('');
    try {
      await cloudRequest('/api/admin/users/' + user.id + '/prank', { method: 'POST', body: JSON.stringify({ effect: selectedPrankEffect }) });
      setAdminNotice('Live ' + selectedPrankEffect + ' prank sent to ' + user.username + '.');
    } catch (error) { setAdminError(error.message); }
    finally { setPrankSending(''); }
  };

  const submitAuth = async (event) => {
    event.preventDefault();
    if (!API_BASE) { setAuthError('The Mavlo API URL is not configured in this build.'); return; }
    setAuthBusy(true); setAuthError('');
    try {
      const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body = authMode === 'register'
        ? { email: authEmail.trim(), username: authUsername.trim(), password: authPassword }
        : { email: authEmail.trim(), password: authPassword };
      const response = await fetch(API_BASE + endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Unable to authenticate.');
      localStorage.setItem('mavlo-auth-token', data.token);
      setAuthToken(data.token); setAuthUser(data.user); setAuthPassword(''); setShowAuth(false);
    } catch (error) { setAuthError(error.message || 'Something went wrong.'); }
    finally { setAuthBusy(false); }
  };
  const signOut = () => { localStorage.removeItem('mavlo-auth-token'); setAuthToken(''); setAuthUser(null); };
  const loadAdminDashboard = async (query = adminQuery) => {
    if (!authToken || !['ADMIN','OWNER'].includes(authUser?.role)) return;
    setAdminLoading(true); setAdminError('');
    try {
      const requests = [cloudRequest('/api/admin/overview'), cloudRequest('/api/admin/users?q=' + encodeURIComponent(query))];
      if (authUser?.role === 'OWNER') requests.push(cloudRequest('/api/admin/codes'));
      const [overview, users, codes] = await Promise.all(requests);
      setAdminStats(overview.stats || null);
      setAdminUsers(users.users || []);
      if (codes) setAdminCodes(codes.codes || []);
    } catch (error) { setAdminError(error.message); }
    finally { setAdminLoading(false); }
  };
  const openAdminDashboard = () => {
    setShowAdmin(true); setAdminQuery(''); setAdminNotice(''); setAdminTab('Overview');
    loadAdminDashboard('');
  };
  const grantUserTime = async (user, field, label) => {
    const raw = window.prompt('How many days of '+label+' should '+user.username+' receive? Enter inf for permanent Premium, or 0 to remove it.','30');
    if (raw === null) return;
    if (field === 'premiumDays' && raw.trim().toLowerCase() === 'inf') { await updateAdminUser(user.id,{premiumForever:true}); return; }
    const days = Number(raw);
    if (!Number.isInteger(days) || days < 0 || days > 3650) { setAdminError('Enter a whole number from 0 to 3650, or inf for permanent Premium.'); return; }
    await updateAdminUser(user.id,{[field]:days});
  };
  const createRewardCodes = async (event) => {
    event.preventDefault(); setAdminError(''); setGeneratedCodes([]);
    try {
      const data = await cloudRequest('/api/admin/codes',{method:'POST',body:JSON.stringify({rewardType:codeRewardType,rewardDays:Number(codeRewardDays),count:Number(codeCount),maxRedemptions:Number(codeMaxUses),expiresAt:codeExpiry ? new Date(codeExpiry).toISOString() : null})});
      setGeneratedCodes(data.codes || []); setAdminNotice('Created '+(data.codes || []).length+' reward code(s).'); await loadAdminDashboard();
    } catch(error) { setAdminError(error.message); }
  };
  const toggleRewardCode = async (code) => { try { await cloudRequest('/api/admin/codes/'+code.id,{method:'PATCH',body:JSON.stringify({disabled:!code.disabledAt})}); await loadAdminDashboard(); } catch(error) { setAdminError(error.message); } };
  const redeemRewardCode = async (event) => {
    event.preventDefault(); setRedeemBusy(true); setRedeemMessage('');
    try { const data=await cloudRequest('/api/codes/redeem',{method:'POST',body:JSON.stringify({code:redeemValue})}); setAuthUser(data.user); setRedeemMessage('Success! '+data.rewardDays+' days added. Expires '+new Date(data.expiresAt).toLocaleString()+'.'); setRedeemValue(''); }
    catch(error) { setRedeemMessage(error.message); } finally { setRedeemBusy(false); }
  };
  const updateAdminUser = async (id, changes) => {
    try {
      await cloudRequest('/api/admin/users/' + id, { method: 'PATCH', body: JSON.stringify(changes) });
      setAdminNotice('Account updated.');
      await loadAdminDashboard();
    } catch (error) { setAdminError(error.message); }
  };


  const cloudRequest = async (path, options = {}) => {
    const response = await fetch(API_BASE + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + authToken, ...(options.headers || {}) }
    });
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Cloud request failed.');
    return data;
  };
  const openPremium = async () => {
    if (!authToken) { setAuthError('Sign in to view Premium plans.'); setShowAuth(true); return; }
    setShowPremium(true); setBillingMessage(''); setBillingBusy('plans');
    try {
      const response = await fetch(API_BASE + '/api/billing/plans');
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Unable to load Premium plans.');
      setBillingPlans(data.plans || []); setBillingMode(data.mode || 'disabled');
    } catch (error) { setBillingMessage(error.message); }
    finally { setBillingBusy(''); }
  };
  const startTestPurchase = async (planId) => {
    setBillingBusy(planId); setBillingMessage(''); setTestPaymentResult(null);
    try {
      const checkout = await cloudRequest('/api/billing/checkout', { method: 'POST', body: JSON.stringify({ planId }) });
      const selectedPlan = billingPlans.find(plan => plan.id === planId);
      setTestCheckout({ ...checkout.payment, plan: selectedPlan, session: checkout.session || null });
    } catch (error) { setBillingMessage(error.message); }
    finally { setBillingBusy(''); }
  };
  const confirmTestPayment = async () => {
    if (!testCheckout?.reference) return;
    setBillingBusy('paying'); setBillingMessage('');
    try {
      const completed = await cloudRequest('/api/billing/test/complete', { method: 'POST', body: JSON.stringify({ reference: testCheckout.reference }) });
      setAuthUser(completed.user);
      setTestPaymentResult({ success: true, message: completed.message, reference: testCheckout.reference });
    } catch (error) { setTestPaymentResult({ success: false, message: error.message }); }
    finally { setBillingBusy(''); }
  };
  const refreshCloudProjects = async () => {
    if (!authToken) return;
    setCloudLoading(true); setCloudMessage('');
    try {
      const data = await cloudRequest('/api/projects');
      setCloudProjects(data.projects || []);
    } catch (error) { setCloudMessage(error.message); }
    finally { setCloudLoading(false); }
  };
  const saveProjectToCloud = async () => {
    if (!authToken) { setShowAuth(true); setCloudMessage('Sign in to save websites to your Mavlo account.'); return; }
    setCloudSaving(true); setCloudMessage('');
    try {
      const payload = { name: projectName.trim() || 'Untitled website', visibility: 'PRIVATE', document: { pages, activePageId } };
      let data;
      if (cloudProjectId) data = await cloudRequest('/api/projects/' + cloudProjectId, { method: 'PUT', body: JSON.stringify(payload) });
      else data = await cloudRequest('/api/projects', { method: 'POST', body: JSON.stringify(payload) });
      const id = data.project.id;
      setCloudProjectId(id);
      setCloudProjects(items => [data.project, ...items.filter(item => item.id !== id)]);
      setCloudMessage('Saved to your Mavlo cloud.');
      setSaved(true);
    } catch (error) { setCloudMessage(error.message); }
    finally { setCloudSaving(false); }
  };
  const openCloudProject = async (id) => {
    setCloudLoading(true); setCloudMessage('');
    try {
      const data = await cloudRequest('/api/projects/' + id);
      const document = data.project.document || {};
      if (!Array.isArray(document.pages) || !document.pages.length) throw new Error('This cloud project has no valid pages.');
      setPages(document.pages);
      setActivePageId(document.activePageId || document.pages[0].id);
      setProjectName(data.project.name);
      setCloudProjectId(data.project.id);
      setSelected(null); setPreview(false); setShowProjects(false);
      setCloudMessage('Cloud project opened.');
    } catch (error) { setCloudMessage(error.message); }
    finally { setCloudLoading(false); }
  };
  const deleteCloudProject = async (id) => {
    if (!window.confirm('Delete this cloud website permanently?')) return;
    try {
      await cloudRequest('/api/projects/' + id, { method: 'DELETE' });
      setCloudProjects(items => items.filter(item => item.id !== id));
      if (cloudProjectId === id) setCloudProjectId(null);
      setCloudMessage('Cloud project deleted.');
    } catch (error) { setCloudMessage(error.message); }
  };

  useEffect(() => {
    if (!cloudProjectId || !authToken) return;
    const timer = window.setTimeout(async () => {
      try {
        setCloudSaving(true);
        const data = await cloudRequest('/api/projects/' + cloudProjectId, {
          method: 'PUT',
          body: JSON.stringify({ name: projectName.trim() || 'Untitled website', visibility: 'PRIVATE', document: { pages, activePageId } })
        });
        setCloudProjects(items => items.map(item => item.id === cloudProjectId ? data.project : item));
        setCloudMessage('All changes saved to your Mavlo cloud.');
      } catch (error) { setCloudMessage('Cloud save failed: ' + error.message); }
      finally { setCloudSaving(false); }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [pages, activePageId, projectName, cloudProjectId, authToken]);

  useEffect(() => {
    if (!authUser || !authToken) { setCloudProjects([]); setCloudProjectId(null); return; }
    refreshCloudProjects();
  }, [authUser?.id, authToken]);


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
  const createNewProject = () => { const page = { id: crypto.randomUUID(), name: 'Home', blocks: [] }; setPages([page]); setActivePageId(page.id); setProjectName('Untitled website'); setCloudProjectId(null); setSelected(null); setPreview(false); setShowProjects(false); };
  const deleteSavedProject = id => setProjectLibrary(items => items.filter(item => item.id !== id));
  const exportWebsite = (download = true) => {
    if (blocks.length === 1 && blocks[0].type === 'html-document') {
      let original = blocks[0].rawHtml || '<!doctype html><html><body></body></html>';
      const watermark = authUser?.hasNoWatermark ? '' : '<a class="mavlo-watermark" href="https://azmiyt.github.io/Mavlo/" target="_blank" rel="noopener" style="position:fixed;right:16px;bottom:14px;z-index:99999;padding:8px 12px;border:1px solid #e5e2f8;border-radius:9px;background:#fff;color:#6557e8;font:600 12px Arial,sans-serif;text-decoration:none">Made with Mavlo</a>';
      if (watermark) original = original.replace('</body>', watermark + '</body>');
      if (download) {
        const url = URL.createObjectURL(new Blob([original], { type: 'text/html' }));
        const a = document.createElement('a'); a.href = url; a.download = (projectName || 'mavlo-site').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase() + '.html'; a.click(); URL.revokeObjectURL(url);
      }
      return original;
    }
    const esc = value => String(value ?? '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
    const styleOf = b => [b.importedStyle,
        b.color && 'color:'+esc(b.color),
        b.backgroundColor && 'background-color:'+esc(b.backgroundColor),
        b.backgroundGradient && 'background-image:'+esc(b.backgroundGradient),
        b.textAlign && 'text-align:'+esc(b.textAlign),
        b.width && 'width:'+Math.max(1,Number(b.width))+'px',
        b.height && 'min-height:'+Math.max(1,Number(b.height))+'px',
        b.radius != null && 'border-radius:'+Math.max(0,Number(b.radius))+'px'
      ].filter(Boolean).join(';');
      const renderBlock = b => {
        const children = blocks.filter(item => item.parentId === b.id).map(child => '<div class=\"' + (child.keyframes?.length > 1 ? motionClass(child) : '') + '\">' + renderBlock(child) + '</div>').join('');
        if (b.type.startsWith('html-')) {
          const tag = b.htmlTag || b.type.slice(5);
          const safeAttrs = Object.entries(b.htmlAttributes || {}).filter(([name])=>!/^on/i.test(name) && !['dangerouslySetInnerHTML','srcdoc','nonce','integrity','style'].includes(name)).map(([name,value])=>{const attrName=name==='className'?'class':name==='htmlFor'?'for':name;return ' '+attrName+'="'+esc(value)+'"';}).join('');
          const attrs = safeAttrs + (styleOf(b) ? ' style="'+styleOf(b)+'"' : '');
          const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
          const content = tag === 'img' ? '<img src="'+esc(b.imageUrl||'')+'" alt="'+esc(b.title||'')+'" style="display:block;max-width:100%;width:100%;height:auto;object-fit:'+esc(b.imageFit||'cover')+'">' :
            tag === 'input' ? '<input type="'+esc(b.inputType||'text')+'" placeholder="'+esc(b.placeholder||'')+'">' :
            tag === 'textarea' ? '<textarea placeholder="'+esc(b.placeholder||'')+'">'+esc(b.text||'')+'</textarea>' :
            tag === 'select' ? '<select><option>'+esc(b.text||'Choose an option')+'</option></select>' :
            tag === 'video' ? '<video controls src="'+esc(b.videoUrl||'')+'" style="max-width:100%;width:100%"></video>' :
            tag === 'figure' ? '<img src="'+esc(b.imageUrl||'')+'" alt="'+esc(b.title||'')+'" style="display:block;max-width:100%"><figcaption>'+esc(b.text||'Figure caption')+'</figcaption>' :
            tag === 'button' ? '<button type="button">'+esc(b.title||'Button')+'</button>' :
            tag === 'a' ? '<a href="'+esc(safeUrl(b.href))+'">'+esc(b.title||'Link')+'</a>' :
            tag === 'hr' ? '' :
            tag === 'ul' || tag === 'ol' ? String(b.text||'').split(String.fromCharCode(10)).filter(Boolean).map(x=>'<li>'+esc(x)+'</li>').join('') :
            tag === 'li' ? esc(b.title||'List item') :
            tag === 'pre' || tag === 'blockquote' ? esc(b.text||b.title||'') :
            tag === 'p' || tag === 'span' ? esc(b.text||b.title||'') :
            tag === 'label' ? esc(b.title||'Label') : esc(b.text||b.title||'');
          if (voidTags.has(tag)) return '<'+tag+attrs+'>';
          return '<'+tag+attrs+'>'+content+children+'</'+tag+'>';
        }
        if (b.type === 'header') return '<header><strong>'+esc(b.title)+'</strong><nav>'+esc(b.text)+'</nav></header>';
      if (b.type === 'textBox') return '<div style="position:absolute;left:'+Number(b.x||0)+'px;top:'+Number(b.y||0)+'px;width:'+Number(b.width||320)+'px">'+esc(b.title)+'</div>';
      if (b.type === 'image') return b.imageUrl ? '<section><img src="'+esc(b.imageUrl)+'" alt="'+esc(b.title)+'" style="display:block;width:'+Number(b.width||520)+'px;height:'+Number(b.height||280)+'px;object-fit:'+esc(b.imageFit||'cover')+';max-width:100%"></section>' : '<section>'+esc(b.title||'Image')+'</section>';
      if (b.type === 'container' || (b.type.startsWith('kit-') && b.kind === 'layout')) return '<div style="width:'+Number(b.width||520)+'px;min-height:'+Number(b.height||220)+'px;border:1px solid #ddd;border-radius:'+Number(b.radius??14)+'px;margin:24px 7%;padding:16px">'+esc(b.title||'')+children+'</div>';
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
    const exportedMotion = motionCss(blocks);
    const parts = blocks.filter(b => !b.parentId).map(b => '<div class="'+(b.keyframes?.length > 1 ? motionClass(b) : '')+'" style="'+styleOf(b)+'">'+renderBlock(b)+'</div>').join('');
    const watermark = authUser?.hasNoWatermark ? '' : '<a class="mavlo-watermark" href="https://azmiyt.github.io/Mavlo/" target="_blank" rel="noopener">Made with Mavlo</a>';
    const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(projectName)+'</title><style>*{box-sizing:border-box}body{margin:0;font:16px Arial,sans-serif;color:#20232b}header,footer{padding:24px 7%;display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid #eee}section{padding:64px 8%;max-width:1200px;margin:auto}.hero{background:#f4f1ff;min-height:480px;padding-top:90px}.hero h1{font-size:clamp(40px,7vw,76px);max-width:760px}.hero p{font-size:19px;color:#747987}.button{display:inline-block;background:#6557e8;color:white;padding:14px 22px;border-radius:9px;text-decoration:none}.columns{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.art{background:#f2efff;border-radius:18px;padding:60px;text-align:center}footer{display:block;background:#fafafa}.mavlo-watermark{position:fixed;right:16px;bottom:14px;z-index:99999;padding:8px 12px;border:1px solid #e5e2f8;border-radius:9px;background:#fff;color:#6557e8;font:600 12px Arial,sans-serif;text-decoration:none;box-shadow:0 3px 14px #0002}@media(max-width:650px){.columns{grid-template-columns:1fr}header{display:block}section{padding:42px 7%}}'+exportedMotion+'</style></head><body>'+parts+watermark+'</body></html>';
    if (download) { const url = URL.createObjectURL(new Blob([html], {type:'text/html'})); const a = document.createElement('a'); a.href=url; a.download=(projectName || 'mavlo-site').replace(/[^a-z0-9-_]+/gi,'-').toLowerCase()+'.html'; a.click(); URL.revokeObjectURL(url); }
    return html;
  };
  const openCodeExport = () => { setHtmlCode(exportWebsite(false)); setCodeModalMode('export'); setShowCodeModal(true); };
  const importWebsiteCode = code => {
    const rawHtml = sanitizeImportedHtml(code);
    if (!rawHtml || !/<html[\\s>]/i.test(rawHtml)) {
      setPublishMessage('That HTML document could not be imported.');
      return false;
    }
    const importedDocument = {
      id: crypto.randomUUID(),
      type: 'html-document',
      title: 'Imported website',
      rawHtml,
      x: 0,
      y: 0
    };
    setBlocks([importedDocument]);
    setSelected(null);
    setSaved(false);
    setShowCodeModal(false);
    return true;
  };
  const startPublish = () => { if(!authToken){setAuthError('Sign in to publish a website.');setShowAuth(true);return;} if(!cloudProjectId){setPublishMessage('Save this website to your Mavlo cloud projects first.');setShowProjects(true);return;} setPublishSlug((projectName||'my-website').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));setPublishMessage('');setShowPublish(true); };
  const publishWebsite = async () => { try { await cloudRequest('/api/projects/'+cloudProjectId,{method:'PUT',body:JSON.stringify({name:projectName.trim()||'Untitled website',visibility:'PRIVATE',document:{pages,activePageId}})}); const data=await cloudRequest('/api/projects/'+cloudProjectId+'/publish',{method:'POST',body:JSON.stringify({slug:publishSlug})}); const url=data.url || (API_BASE + '/site/' + data.project.slug); setPublishedUrl(url); setPublishMessage('Your website is live!'); } catch(error){setPublishedUrl('');setPublishMessage(error.message||'Could not publish website.');} };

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
      const ok = importWebsiteCode(String(reader.result || ''));
      if (!ok) alert('That HTML file could not be imported.');
    };
    reader.onerror = () => alert('Could not read that HTML file.');
    reader.readAsText(file);
  };

  const handleLibraryDragStart = (event, type) => {
    setDragged({ kind: 'new', type });
    event.dataTransfer.effectAllowed = 'copyMove';
    event.dataTransfer.setData('text/plain', type);
    const ghost = document.createElement('canvas'); ghost.width = 1; ghost.height = 1; event.dataTransfer.setDragImage(ghost, 0, 0);
  };
  const handleBlockDragStart = (event, id) => {
    setDragged({ kind: 'move', id });
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
    const ghost = document.createElement('canvas'); ghost.width = 1; ghost.height = 1; event.dataTransfer.setDragImage(ghost, 0, 0);
  };
  const handleDrop = (targetId = null) => {
    if (!dragged) return;
    const newBlock = dragged.kind === 'new' ? makeBlock(dragged.type) : null;
    if (newBlock) setSelected(newBlock.id);
    setBlocks(items => {
      const target = items.find(item => item.id === targetId);
      const canContain = canContainBlock(target);
      if (dragged.kind === 'new') {
        const siblingCount = items.filter(item => (item.parentId || null) === (canContain ? target.id : null)).length;
        newBlock.x = 48 + (siblingCount % 4) * 42;
        newBlock.y = 48 + (siblingCount % 5) * 42;
        if (canContain) newBlock.parentId = target.id;
        const next = [...items];
        const index = targetId && !canContain ? next.findIndex(item => item.id === targetId) : -1;
        next.splice(index < 0 ? next.length : index, 0, newBlock);
        return next;
      }
      if (dragged.kind !== 'move' || dragged.id === targetId) return items;
      const source = items.find(item => item.id === dragged.id);
      if (!source) return items;

      // Never allow a frame to be dropped into itself or one of its descendants.
      const isDescendant = (candidateId, ancestorId) => {
        let current = items.find(item => item.id === candidateId);
        const seen = new Set();
        while (current?.parentId && !seen.has(current.parentId)) {
          if (current.parentId === ancestorId) return true;
          seen.add(current.parentId);
          current = items.find(item => item.id === current.parentId);
        }
        return false;
      };
      if (canContain) {
        if (target.id === source.id || isDescendant(target.id, source.id)) return items;
        return items.map(item => item.id === source.id ? { ...item, parentId: target.id } : item);
      }

      const next = [...items];
      const from = next.findIndex(item => item.id === dragged.id);
      const to = targetId ? next.findIndex(item => item.id === targetId) : next.length;
      if (from < 0 || (targetId && to < 0)) return items;
      const [item] = next.splice(from, 1);
      const insertAt = targetId ? (from < to ? to - 1 : to) : next.length;
      item.parentId = target?.parentId || null;
      next.splice(Math.min(insertAt, next.length), 0, item);
      return next;
    });
    setDragged(null);
    setSaved(false);
  };
  const renderBlock = (block) => {
    const nested = blocks.filter(item => item.parentId === block.id);
    return <Block key={block.id} block={block} selected={selected === block.id} onSelect={() => !preview && setSelected(block.id)} onEdit={editBlock} preview={preview} onDragStart={handleBlockDragStart} onDrop={handleDrop} dragging={dragged?.kind === 'move' && dragged.id === block.id} children={nested.map(child => renderBlock(child))}/>;
  };
  const current = blocks.find((block) => block.id === selected);
  const filtered = useMemo(() => library.map(group => ({ ...group, items: group.items.filter(item => item.name.toLowerCase().includes(search.toLowerCase())) })).filter(group => group.items.length), [search]);

  const canContainBlock = (block) => !!block && (block.type === 'container' || ['div','section','main','header','nav','footer','form'].includes(block.htmlTag) || (block.type.startsWith('kit-') && block.kind === 'layout'));
  const addBlock = (type) => {
    const block = makeBlock(type);
    const parent = blocks.find(item => item.id === selected);
    const parentId = canContainBlock(parent) ? parent.id : null;
    const offset = blocks.filter(item => (item.parentId || null) === parentId).length;
    block.x = 48 + (offset % 4) * 42;
    block.y = 48 + (offset % 5) * 42;
    if (parentId) block.parentId = parentId;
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
    if (index < 0) return;
    const parentId = blocks[index].parentId || null;
    const siblings = blocks.map((item, i) => ({ item, i })).filter(entry => (entry.item.parentId || null) === parentId);
    const siblingIndex = siblings.findIndex(entry => entry.item.id === selected);
    const target = siblings[siblingIndex + direction];
    if (!target) return;
    const copy = [...blocks];
    const moving = copy[index];
    copy[index] = copy[target.i];
    copy[target.i] = moving;
    setBlocks(copy);
    setSaved(false);
  };
  const getDescendantIds = (rootId, source = blocks) => {
    const ids = new Set([rootId]);
    let changed = true;
    while (changed) {
      changed = false;
      source.forEach(item => {
        if (item.parentId && ids.has(item.parentId) && !ids.has(item.id)) { ids.add(item.id); changed = true; }
      });
    }
    return ids;
  };
  const deleteBlock = () => {
    if (!selected) return;
    const removeIds = getDescendantIds(selected);
    setBlocks(items => items.filter(block => !removeIds.has(block.id)));
    setSelected(null);
    setSaved(false);
  };

  const duplicateBlock = () => {
    const src = blocks.find(b => b.id === selected);
    if (!src) return;
    const subtreeIds = getDescendantIds(src.id);
    const originals = blocks.filter(b => subtreeIds.has(b.id));
    const idMap = new Map(originals.map(b => [b.id, crypto.randomUUID()]));
    const copies = originals.map(item => ({
      ...item,
      id: idMap.get(item.id),
      parentId: item.id === src.id ? (src.parentId || null) : idMap.get(item.parentId),
      ...(item.type === 'textBox' && item.id === src.id ? { x: (item.x ?? 120) + 24, y: (item.y ?? 150) + 24 } : {}),
    }));
    setBlocks(items => {
      const next = [...items];
      const sourceIndex = next.findIndex(item => item.id === src.id);
      next.splice(sourceIndex + 1, 0, ...copies);
      return next;
    });
    setSelected(idMap.get(src.id));
    setSaved(false);
  };

  useEffect(() => {
    if (!showMavloSearch) return;
    const query = mavloQuery.trim();
    if (query.length < 2) { setMavloResults([]); setMavloSearchState('idle'); return; }
    const apiBase = import.meta.env.VITE_API_URL;
    if (!apiBase) { setMavloSearchState('offline'); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setMavloSearchState('loading');
      try {
        const response = await fetch(apiBase.replace(/\/$/, '') + '/api/search?q=' + encodeURIComponent(query), { signal: controller.signal });
        if (!response.ok) throw new Error('Search is temporarily unavailable.');
        const data = await response.json();
        setMavloResults(Array.isArray(data.results) ? data.results : []);
        setMavloSearchState('ready');
      } catch (error) { if (error.name !== 'AbortError') setMavloSearchState('error'); }
    }, 250);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [showMavloSearch, mavloQuery]);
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
    <div className={`app-shell ${preview ? 'preview-mode' : ''} ${colorTheme}-theme`}>
      <header className="topbar">
        <div className="brand"><img className="brand-mark-image" src={import.meta.env.BASE_URL+'mavlo-studio-mark.svg'} alt="Mavlo Studio"/> <span>mavlo</span><span className="studio-label">STUDIO</span></div>
        <div className="project-title"><span className="status-dot"/>{renamingProject ? <input className="project-name-input" value={projectName} autoFocus onChange={e=>setProjectName(e.target.value)} onBlur={()=>setRenamingProject(false)} onKeyDown={e=>{if(e.key==="Enter")setRenamingProject(false)}}/> : <button className="project-name-button" onClick={()=>setRenamingProject(true)}>{projectName}<ChevronDown size={14}/></button>}<span className="save-status">{storageFull ? 'Not saved: browser storage is full' : saved ? 'Saved on this device' : 'Saving…'}</span></div>
        <div className="top-actions"><button className="preview-button account-trigger" onClick={()=>authUser ? signOut() : (setAuthError(''),setShowAuth(true))}>{authUser ? authUser.username + ' · Sign out' : 'Sign in'}</button>{authUser && <button className="preview-button" onClick={openPremium}>Premium</button>}{authUser && <button className="preview-button" onClick={()=>{setRedeemMessage('');setShowRedeem(true);}}>Redeem code</button>}{authUser && ['ADMIN','OWNER'].includes(authUser.role) && <button className="preview-button admin-trigger" onClick={openAdminDashboard}>Admin</button>}<button className="preview-button mavlo-search-trigger" onClick={()=>setShowMavloSearch(true)}><Search size={15}/> Search</button><button className="preview-button" onClick={()=>{saveToProjectLibrary();setShowProjects(true);}}>Projects</button><button className="icon-button settings-trigger" title="Settings" onClick={()=>setShowSettings(true)}><Settings2 size={17}/></button>
          <button className="icon-button" title="Undo (Ctrl+Z)" onClick={undo} disabled={historyIndex===0}><Undo2 size={17}/></button>
          <button className="icon-button" title="Redo (Ctrl+Y)" onClick={redo} disabled={historyIndex>=history.length-1}><Redo2 size={17}/></button>
          <span className="top-divider"/>
          <button className="preview-button" onClick={() => setPreview(!preview)}><Eye size={16}/>{preview ? 'Back to editor' : 'Preview'}</button>
          <button className="publish-button" onClick={startPublish}><Globe2 size={15}/> Publish website</button>
        </div>
      </header>


      {showAdmin && <div className="help-backdrop admin-backdrop" onClick={()=>setShowAdmin(false)}><section className="admin-dialog admin-dialog-expanded" onClick={e=>e.stopPropagation()}>
        <div className="admin-head"><div><span className="eyebrow">MAVLO CONTROL CENTER</span><h2>Admin dashboard</h2><p>Manage the platform, accounts, premium access and reward codes.</p></div><button className="icon-button" onClick={()=>setShowAdmin(false)}><X size={18}/></button></div>
        {adminError && <p className="admin-error" role="alert">{adminError}</p>}{adminNotice && <p className="admin-notice" role="status">{adminNotice}</p>}
        <nav className="admin-nav">{['Overview','Users','Premium','Codes','Trolls'].map(tab=><button className={adminTab===tab?'active':''} key={tab} onClick={()=>setAdminTab(tab)}>{tab}</button>)}</nav>
        {adminTab==='Overview' && <div className="admin-stats admin-stats-rich">
          <article><span>Total users</span><strong>{adminStats?.users ?? '—'}</strong></article><article><span>Total websites</span><strong>{adminStats?.projects ?? '—'}</strong></article><article><span>Public websites</span><strong>{adminStats?.publicProjects ?? '—'}</strong></article><article><span>Suspended users</span><strong>{adminStats?.suspendedUsers ?? '—'}</strong></article><article><span>Active premium</span><strong>{adminStats?.premiumUsers ?? '—'}</strong></article><article><span>No-watermark access</span><strong>{adminStats?.noWatermarkUsers ?? '—'}</strong></article><article><span>Reward codes</span><strong>{adminStats?.codes ?? '—'}</strong></article><article><span>Redemptions</span><strong>{adminStats?.redemptions ?? '—'}</strong></article>
        </div>}
        {adminTab==='Users' && <><div className="admin-users-head"><div><h3>Account management</h3><p>Search, moderate and manage account access.</p></div><button className="preview-button" onClick={()=>loadAdminDashboard()}>Refresh</button></div><input className="admin-search" value={adminQuery} onChange={e=>setAdminQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')loadAdminDashboard(adminQuery);}} placeholder="Search username or email…"/><div className="admin-user-list">{adminLoading?<p className="empty-projects">Loading accounts…</p>:adminUsers.map(user=><article className="admin-user-row admin-user-row-rich" key={user.id}><div className="admin-user-main"><strong>{user.username}</strong><span>{user.email}</span><small>{user.role} · Joined {new Date(user.createdAt).toLocaleDateString()} · <span className={user.online?'admin-online':'admin-offline'}>{user.online?'Online now':'Offline'}</span></small><small>Premium: {user.premiumForever?'Permanent':user.premiumUntil && new Date(user.premiumUntil)>new Date()?new Date(user.premiumUntil).toLocaleDateString():'Inactive'} · No watermark: {user.isPremium || user.premiumForever || (user.premiumUntil && new Date(user.premiumUntil)>new Date()) ? 'Included with Premium' : user.noWatermarkUntil && new Date(user.noWatermarkUntil)>new Date()?new Date(user.noWatermarkUntil).toLocaleDateString():'Inactive'}</small></div>{authUser.role==='OWNER'&&(user.role!=='OWNER'||user.id===authUser.id)&&<div className="admin-user-actions admin-user-actions-rich">{user.role!=='OWNER'&&<><select value={user.role} onChange={e=>updateAdminUser(user.id,{role:e.target.value})}><option value="USER">User</option><option value="MODERATOR">Moderator</option><option value="ADMIN">Admin</option></select></>}<button className="admin-action-button" onClick={()=>grantUserTime(user,'premiumDays','Premium')}>+ Premium</button><button className="admin-action-button" onClick={()=>updateAdminUser(user.id,{premiumDays:0,premiumForever:false})}>Remove Premium</button><button className="admin-action-button" onClick={()=>grantUserTime(user,'noWatermarkDays','No watermark')}>+ No watermark</button>{user.role!=='OWNER'&&<><select aria-label={'Prank type for '+user.username} value={selectedPrankEffect} onChange={e=>setSelectedPrankEffect(e.target.value)}><option value="ban">Fake ban</option><option value="error">Server error</option><option value="maintenance">Maintenance</option><option value="owner">Owner mode</option><option value="captcha">CAPTCHA</option><option value="update">System update</option><option value="storage">Storage full</option><option value="achievement">Achievement</option><option value="scan">Security scan</option><option value="keyboard">Keyboard detected</option></select><button className="admin-action-button admin-prank-trigger" disabled={!user.online || prankSending===user.id} onClick={()=>triggerLivePrank(user)}>{prankSending===user.id?'Sending…':'Send prank'}</button><button className="admin-action-button" onClick={()=>updateAdminUser(user.id,{suspended:!user.suspendedAt})}>{user.suspendedAt?'Unsuspend':'Suspend'}</button></>}</div>}</article>)}</div></>}
        {adminTab==='Premium' && <div className="admin-premium-panel"><h3>Premium access</h3><p>Premium always includes no-watermark access. Standalone no-watermark rewards can still be granted separately.</p><div className="admin-premium-cards"><article><strong>{adminStats?.premiumUsers??0}</strong><span>Active Premium users</span></article><article><strong>{adminStats?.noWatermarkUsers??0}</strong><span>Users with no-watermark access (including Premium)</span></article></div><button className="publish-button" onClick={()=>setAdminTab('Users')}>Manage user entitlements</button></div>}
        {adminTab==='Codes' && <div className="admin-codes-panel"><div className="admin-users-head"><div><h3>Reward code maker</h3><p>Create redeemable codes for Premium or no-watermark access.</p></div></div><form className="admin-code-form" onSubmit={createRewardCodes}><label>Reward<select value={codeRewardType} onChange={e=>setCodeRewardType(e.target.value)}><option value="PREMIUM_DAYS">Premium access</option><option value="NO_WATERMARK_DAYS">No watermark</option></select></label><label>Duration in days<input type="number" min="1" max="3650" value={codeRewardDays} onChange={e=>setCodeRewardDays(e.target.value)} required/></label><label>Number of codes<input type="number" min="1" max="50" value={codeCount} onChange={e=>setCodeCount(e.target.value)} required/></label><label>Uses per code<input type="number" min="1" max="100000" value={codeMaxUses} onChange={e=>setCodeMaxUses(e.target.value)} required/></label><label>Expiry (optional)<input type="datetime-local" value={codeExpiry} onChange={e=>setCodeExpiry(e.target.value)}/></label><button className="publish-button" type="submit">Generate reward codes</button></form>
          {generatedCodes.length>0&&<div className="generated-codes"><strong>New codes — copy and store these now</strong><button className="preview-button" onClick={()=>navigator.clipboard?.writeText(generatedCodes.map(item=>item.code).join('\n'))}>Copy all</button>{generatedCodes.map(item=><code key={item.id}>{item.code}</code>)}</div>}
          <h3 className="admin-code-list-title">Existing codes</h3><div className="admin-user-list">{adminCodes.map(code=><article className="admin-user-row" key={code.id}><div className="admin-user-main"><strong>{code.code}</strong><span>{code.rewardType==='PREMIUM_DAYS'?'Premium':'No watermark'} · {code.rewardDays} days</span><small>{code.redemptionCount}/{code.maxRedemptions} used{code.expiresAt?' · Expires '+new Date(code.expiresAt).toLocaleDateString():''}{code.disabledAt?' · Disabled':''}</small></div><div className="admin-user-actions"><button className="admin-action-button" onClick={()=>navigator.clipboard?.writeText(code.code)}>Copy</button><button className="admin-action-button" onClick={()=>toggleRewardCode(code)}>{code.disabledAt?'Enable':'Disable'}</button></div></article>)}</div></div>}
        {adminTab==='Trolls' && <div className="admin-troll-panel">
          <div className="admin-users-head"><div><h3>Effects lab</h3><p>Preview the exact live prank screen here, or share a clearly marked simulation link.</p></div></div>
          <div className="admin-troll-grid">
            <article><span>🚫</span><strong>Fake ban notice</strong><p>A dramatic pretend ban screen. No account is suspended.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'ban',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview exact screen</button></article>
            <article><span>💥</span><strong>Fake server error</strong><p>A ridiculous pretend 500 error page.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'error',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>🛠️</span><strong>Fake maintenance</strong><p>A pretend maintenance notice.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'maintenance',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>👑</span><strong>Fake owner mode</strong><p>A silly "too much power" announcement.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'owner',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>🤖</span><strong>Fake CAPTCHA</strong><p>A very unnecessary human verification challenge.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'captcha',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>🔄</span><strong>Fake system update</strong><p>A dramatic update screen with a totally fake progress bar.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'update',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>💾</span><strong>Fake storage full</strong><p>Warn that Mavlo has run out of pixels to store.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'storage',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>🏆</span><strong>Fake achievement</strong><p>Celebrate an extremely ordinary admin action.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'achievement',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>🔍</span><strong>Fake security scan</strong><p>Reveal the very serious threat: too many open tabs.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'scan',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
            <article><span>⌨️</span><strong>Keyboard detected</strong><p>Accuse the keyboard of suspicious typing activity.</p><button className="admin-action-button" onClick={()=>{setLivePrank({effect:'keyboard',id:'PREVIEW',issuedAt:new Date().toISOString()});setLivePrankRevealed(false);}}>Preview prank</button></article>
          </div>
          <p className="admin-troll-note">Simulation mode · Share a preview link to let another person view the same Mavlo demo screen.</p>
        </div>}

        <div className="admin-foot"><span>Signed in as {authUser?.username} · {authUser?.role}</span><span>Owner-only controls are protected by the API.</span></div>
      </section></div>}
        {adminTrollPreview && <div className="admin-troll-overlay" role="dialog" aria-modal="true" aria-label="Mavlo simulation preview"><div className="admin-troll-screen">
          <div className="admin-troll-topline"><span className="admin-troll-brand">MAVLO</span><span className="admin-troll-demo">SIMULATION</span><button className="admin-troll-close" onClick={()=>{setAdminTrollPreview('');const u=new URL(window.location.href);u.searchParams.delete('mavlo-effect');window.history.replaceState({},'',u);}}>Exit preview</button></div>
          {adminTrollPreview==='ban' && <><span>ACCOUNT ENFORCEMENT</span><h1>Account suspended</h1><p>This account has been temporarily restricted due to a violation of the Mavlo Community Guidelines.</p><div className="admin-troll-detail"><span>Enforcement ID</span><strong>MV-2026-08419</strong><span>Reason</span><strong>Repeated policy violations</strong><span>Restriction</span><strong>Account access limited</strong></div><strong>Appeals may be submitted through Support.</strong></>}
          {adminTrollPreview==='error' && <><span>SERVICE STATUS</span><h1>500 · Internal Server Error</h1><p>The server encountered an unexpected condition and could not complete your request.</p><div className="admin-troll-detail"><span>Request ID</span><strong>req_8f21c04a</strong><span>Service</span><strong>website-renderer</strong><span>Status</span><strong>Temporarily unavailable</strong></div><strong>Please try again later.</strong></>}
          {adminTrollPreview==='maintenance' && <><span>SYSTEM NOTICE</span><h1>Scheduled maintenance</h1><p>Mavlo is temporarily unavailable while we perform platform maintenance.</p><div className="admin-troll-detail"><span>Current status</span><strong>Maintenance in progress</strong><span>Services affected</span><strong>Editor · Publishing · Projects</strong><span>Last updated</span><strong>Just now</strong></div><strong>Thank you for your patience.</strong></>}
          {adminTrollPreview==='owner' && <><span>ADMINISTRATION</span><h1>Elevated access enabled</h1><p>Your account permissions have been updated.</p><div className="admin-troll-detail"><span>Role</span><strong>Platform Owner</strong><span>Access scope</span><strong>All workspaces and settings</strong><span>Session</span><strong>Current session</strong></div><strong>Review your access permissions in account settings.</strong></>}
          {adminTrollPreview==='captcha' && <><span>SECURITY CHECK</span><h1>Verify that you're human</h1><p>Select all squares containing traffic lights.</p><div className="admin-troll-captcha">□ &nbsp; □ &nbsp; □<br/>□ &nbsp; □ &nbsp; □<br/>□ &nbsp; □ &nbsp; □</div><strong>Verification required to continue.</strong></>}
          {adminTrollPreview==='update' && <><span>MAVLO SYSTEM UPDATE</span><h1>Installing update</h1><p>Your workspace is being updated. Please keep this window open.</p><div className="admin-troll-progress"><i/></div><strong>Applying platform components · 0%</strong></>}
          {adminTrollPreview==='storage' && <><span>STORAGE MANAGEMENT</span><h1>Storage limit reached</h1><p>Your workspace has reached its current storage allocation.</p><div className="admin-troll-detail"><span>Used storage</span><strong>5.0 GB / 5.0 GB</strong><span>Available space</span><strong>0 MB</strong><span>Largest item</span><strong>Untitled website · 2.4 GB</strong></div><strong>Remove unused files or review your plan.</strong></>}
          {adminTrollPreview==='achievement' && <><span>ACCOUNT MILESTONE</span><h1>Workspace created</h1><p>Your first workspace milestone has been recorded.</p><div className="admin-troll-detail"><span>Milestone</span><strong>Getting started</strong><span>Completed</span><strong>Today</strong><span>Progress</span><strong>1 of 5 milestones</strong></div><strong>Continue building to unlock more milestones.</strong></>}
          {adminTrollPreview==='scan' && <><span>SECURITY CENTER</span><h1>Security scan complete</h1><p>The workspace security check has finished.</p><div className="admin-troll-detail"><span>Files scanned</span><strong>1,284</strong><span>Potential issues</span><strong>3 items require review</strong><span>Overall status</span><strong>Action recommended</strong></div><strong>Review the security report for details.</strong></>}
          {adminTrollPreview==='keyboard' && <><span>DEVICE SECURITY</span><h1>Unrecognized input device</h1><p>A new keyboard was detected during this session.</p><div className="admin-troll-detail"><span>Device</span><strong>USB HID Keyboard</strong><span>Connection</span><strong>Local device</strong><span>Verification</span><strong>Pending</strong></div><strong>Confirm this device if you recognize it.</strong></>}
          <div className="admin-troll-footer"><span>Interactive preview · No real account or system changes</span><button className="admin-action-button" onClick={()=>{const u=new URL(window.location.href);u.searchParams.set('mavlo-effect',adminTrollPreview);if(navigator.clipboard?.writeText){navigator.clipboard.writeText(u.toString()).then(()=>setAdminTrollShareMessage('Share link copied')).catch(()=>setAdminTrollShareMessage(u.toString()));}else setAdminTrollShareMessage(u.toString());}}><Copy size={13}/> Share preview</button><button className="publish-button" onClick={()=>{setAdminTrollPreview('');const u=new URL(window.location.href);u.searchParams.delete('mavlo-effect');window.history.replaceState({},'',u);}}>Exit</button></div>{adminTrollShareMessage&&<span className="admin-troll-share-message">{adminTrollShareMessage}</span>}
        </div></div>}
      {livePrank && <div className="admin-troll-overlay live-prank-overlay" role="dialog" aria-modal="true" aria-label="Mavlo notice"><div className="admin-troll-screen live-prank-screen">
        {!livePrankRevealed ? <>
          <div className="live-prank-brand"><span className="admin-troll-brand">MAVLO</span><span>{({ban:'ACCOUNT ENFORCEMENT',error:'SERVICE STATUS',maintenance:'SYSTEM NOTICE',owner:'ADMINISTRATION',captcha:'SECURITY CHECK',update:'SYSTEM UPDATE',storage:'STORAGE MANAGEMENT',achievement:'ACCOUNT MILESTONE',scan:'SECURITY CENTER',keyboard:'DEVICE SECURITY'})[livePrank.effect] || 'SYSTEM NOTICE'}</span></div>
          <div className="live-prank-icon"><span>{livePrank.effect==='error'?'×':livePrank.effect==='update'?'↻':'!'}</span></div>
          <span className="live-prank-eyebrow">MAVLO NOTICE · {livePrank.id}</span>
          <h1>{({ban:'Account suspended',error:'500 · Internal Server Error',maintenance:'Scheduled maintenance',owner:'Elevated access enabled',captcha:'Verify that you’re human',update:'Installing update',storage:'Storage limit reached',achievement:'Workspace created',scan:'Security scan complete',keyboard:'Unrecognized input device'})[livePrank.effect] || 'Important account notice'}</h1>
          <p>{({ban:'Your access to Mavlo has been temporarily restricted following a review of activity associated with this account.',error:'The server encountered an unexpected condition and could not complete your request.',maintenance:'Mavlo is temporarily unavailable while we perform platform maintenance.',owner:'Your account permissions have been updated.',captcha:'Complete the security check to continue using your workspace.',update:'Your workspace is being updated. Please keep this window open.',storage:'Your workspace has reached its current storage allocation.',achievement:'Your first workspace milestone has been recorded.',scan:'The workspace security check has finished.',keyboard:'A new keyboard was detected during this session.'})[livePrank.effect] || 'Please review this notice before continuing.'}</p>
          <div className="admin-troll-detail"><span>Reference</span><strong>MV-{livePrank.id}</strong><span>Notice</span><strong>{livePrank.effect}</strong><span>Issued</span><strong>{new Date(livePrank.issuedAt).toLocaleString()}</strong></div>
          <p className="live-prank-muted">Review the notice details below to continue.</p>
          <button className="live-prank-details-button" onClick={()=>setLivePrankRevealed(true)}>More details <span>→</span></button>
        </> : <div className="live-prank-reveal"><div className="live-prank-confetti">✦</div><span className="live-prank-eyebrow">NOTICE DETAILS</span><h1>YOU GOT TROLLED.</h1><p>Relax. Nothing happened to your account or workspace. An admin just got you with a live prank.</p><div className="live-prank-reveal-mark">MAVLO <span>· JUST KIDDING</span></div><button className="live-prank-details-button" onClick={()=>setLivePrank(null)}>Back to Mavlo</button></div>}
      </div></div>}
      {showCodeModal && <div className="help-backdrop" onClick={()=>setShowCodeModal(false)}><section className="code-modal" onClick={e=>e.stopPropagation()}><div className="help-head"><div><span className="eyebrow">HTML SOURCE</span><h2>{codeModalMode==='export'?'Export HTML code':codeModalMode==='element'?'Edit element HTML':'Import HTML code'}</h2><p>{codeModalMode==='export'?'Copy your generated website HTML directly.':codeModalMode==='element'?'Edit this element’s markup. Event-handler attributes and unsafe URLs are removed.':'Paste HTML to import supported elements into your project.'}</p></div><button className="icon-button" onClick={()=>setShowCodeModal(false)}><X size={18}/></button></div><textarea className="html-code-area" spellCheck="false" value={htmlCode} onChange={e=>setHtmlCode(e.target.value)} placeholder="Paste your HTML code here..."/><div className="code-modal-actions">{codeModalMode==='export'?<button className="publish-button" onClick={()=>navigator.clipboard?.writeText(htmlCode)}> <Copy size={14}/> Copy HTML code</button>:codeModalMode==='element'?<button className="publish-button" onClick={()=>{try{const doc=new DOMParser().parseFromString(htmlCode,'text/html');const node=doc.body.firstElementChild;if(!node)throw new Error('Add one HTML element first.');const tag=node.tagName.toLowerCase();const voidTags=['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'];const attrs={};[...node.attributes].forEach(a=>{const k=a.name.toLowerCase(),v=a.value;if(k.startsWith('on')||k==='srcdoc'||(['href','src','action','formaction'].includes(k)&&/^\\s*javascript:/i.test(v)))return;attrs[k]=v;});const style=node.getAttribute('style')||'';const textContent=voidTags.includes(tag)?'':node.innerHTML;const safeText=textContent.replace(/<script[\\s\\S]*?<\\/script>/gi,'');editBlock(current.id,{htmlTag:tag,htmlAttributes:attrs,htmlText:safeText,importedStyle:style,imageUrl:tag==='img'?(attrs.src||''):current.imageUrl,title:tag==='img'?(attrs.alt||''):(current.title||'')});setShowCodeModal(false);}catch(error){alert(error.message||'Unable to apply HTML.');}}}>Apply HTML</button>:<button className="publish-button" onClick={()=>importWebsiteCode(htmlCode)}>Import code</button>}<button className="preview-button" onClick={()=>setShowCodeModal(false)}>Close</button></div></section></div>}
      {showPublish && <div className="help-backdrop" onClick={()=>setShowPublish(false)}><section className="settings-dialog publish-dialog" onClick={e=>e.stopPropagation()}><div className="help-head"><div><span className="eyebrow">PUBLISH WEBSITE</span><h2>Publish your website</h2><p>Give your website a public Mavlo address that anyone can visit.</p></div><button className="icon-button" onClick={()=>setShowPublish(false)}><X size={18}/></button></div><label className="publish-slug-label">Website address<input value={publishSlug} onChange={e=>{setPublishSlug(e.target.value);setPublishedUrl('');}} placeholder="my-website"/><small>Public URL: {API_BASE.replace(/\/api\/?$/,'')}/site/{publishSlug||'your-site'}</small></label><button className="publish-button" onClick={publishWebsite}>Publish website</button>{publishMessage&&<p className="publish-result">{publishMessage}</p>}{publishedUrl&&<a className="publish-button" href={publishedUrl} target="_blank" rel="noopener noreferrer" style={{display:'flex',justifyContent:'center',textDecoration:'none',marginTop:10}}>View website ↗</a>}</section></div>}
      {showSettings && <div className="help-backdrop" onClick={()=>setShowSettings(false)}><section className="settings-dialog" onClick={e=>e.stopPropagation()}>
        <div className="help-head"><div><span className="eyebrow">PREFERENCES</span><h2>Settings</h2><p>Customize your Mavlo workspace.</p></div><button className="icon-button" onClick={()=>setShowSettings(false)}><X size={18}/></button></div>
        <div className="settings-section"><div className="settings-section-heading"><strong>Appearance</strong><span>Choose how Mavlo looks.</span></div><div className="theme-options">
          <button className={colorTheme==='light'?'theme-option selected':'theme-option'} onClick={()=>setColorTheme('light')}><span className="theme-swatch light-swatch"><Sun size={20}/></span><span><strong>Light mode</strong><small>Bright and clean</small></span>{colorTheme==='light'&&<Check size={17}/>}</button>
          <button className={colorTheme==='dark'?'theme-option selected':'theme-option'} onClick={()=>setColorTheme('dark')}><span className="theme-swatch dark-swatch"><Moon size={20}/></span><span><strong>Dark mode</strong><small>Easy on the eyes</small></span>{colorTheme==='dark'&&<Check size={17}/>}</button>
        </div></div>
        <input ref={projectInput} type="file" accept=".json,application/json" hidden onChange={e=>{importProjectFile(e.target.files?.[0]);e.target.value="";}}/><input ref={importInput} type="file" accept=".html,.htm,text/html" hidden onChange={e=>{importWebsite(e.target.files?.[0]);e.target.value="";}}/><div className="settings-section"><div className="settings-section-heading"><strong>Motion preferences</strong><span>Defaults for the animation editor.</span></div><label className="motion-setting-row"><span><strong>Default animation duration</strong><small>Used when creating a new keyframe animation.</small></span><input type="number" min="100" max="10000" step="100" value={motionDefaultDuration} onChange={e=>setMotionDefaultDuration(Math.max(100,Math.min(10000,Number(e.target.value)||1000)))}/> <small>ms</small></label><label className="motion-setting-row"><span><strong>Live animation preview</strong><small>Play custom keyframe animations on the canvas.</small></span><input type="checkbox" checked={motionPreviewEnabled} onChange={e=>setMotionPreviewEnabled(e.target.checked)}/></label></div><div className="settings-section"><div className="settings-section-heading"><strong>Import & export</strong><span>Move your website in and out of Mavlo.</span></div><div className="settings-action-grid">
          <button onClick={()=>{setCodeModalMode('export');setHtmlCode(exportWebsite(false));setShowCodeModal(true);}}><Copy size={16}/><span><strong>Export HTML code</strong><small>View and copy your website source</small></span></button>
          <button onClick={()=>{setCodeModalMode('import');setHtmlCode('');setShowCodeModal(true);}}><Upload size={16}/><span><strong>Import HTML code</strong><small>Paste HTML directly into Mavlo</small></span></button>
          <button onClick={exportWebsite}><Globe2 size={16}/><span><strong>Download HTML file</strong><small>Save a ready-to-open website file</small></span></button>
          <button onClick={exportProjectFile}><FilePlus2 size={16}/><span><strong>Export project file</strong><small>Back up all editable project data</small></span></button>
          <button onClick={()=>projectInput.current?.click()}><FolderOpen size={16}/><span><strong>Import project file</strong><small>Restore a Mavlo project backup</small></span></button>
          <button onClick={()=>importInput.current?.click()}><FileCode2 size={16}/><span><strong>Import HTML file</strong><small>Bring in supported HTML content</small></span></button>
        </div></div>
        <div className="settings-section"><div className="settings-section-heading"><strong>Workspace</strong><span>Editor preferences</span></div><div className="settings-info-row"><span>Current project</span><strong>{projectName}</strong></div><div className="settings-info-row"><span>Save location</span><strong>{authUser?'Mavlo cloud + this device':'This device'}</strong></div><div className="settings-info-row"><span>Keyboard shortcuts</span><button className="settings-link" onClick={()=>{setShowSettings(false);setShowHelp(true);}}>View editor help</button></div></div>
        <div className="settings-footer">Mavlo Studio · Workspace settings</div>
      </section></div>}
      {showPremium && <div className="help-backdrop" onClick={()=>setShowPremium(false)}><section className="premium-dialog" onClick={e=>e.stopPropagation()}>
        <div className="help-head"><div><span className="eyebrow">UPGRADE YOUR WORKSPACE</span><h2>Mavlo Premium</h2><p>Unlock Premium access for your account.</p></div><button className="icon-button" onClick={()=>setShowPremium(false)}><X size={18}/></button></div>
        <div className="premium-status"><span className="premium-status-dot"/><div><strong>{authUser?.premiumForever ? 'Premium · Lifetime' : authUser?.premiumUntil && new Date(authUser.premiumUntil)>new Date() ? 'Premium active' : 'Free plan'}</strong><small>{authUser?.premiumForever ? 'Your account has permanent Premium.' : authUser?.premiumUntil && new Date(authUser.premiumUntil)>new Date() ? 'Your access expires '+new Date(authUser.premiumUntil).toLocaleDateString()+'.' : 'Choose a plan to upgrade.'}</small></div></div>
        {billingMode==='test' && <div className="billing-test-notice"><strong>PREVIEW</strong><span>Checkout is currently a preview. No real payment will be collected.</span></div>}
        {billingBusy==='plans' ? <p className="empty-projects">Loading plans…</p> : <div className="premium-plans">{billingPlans.map(plan=><article className="premium-plan" key={plan.id}><div><strong>{plan.name}</strong><small>{plan.days} days of Premium</small></div><div className="premium-price">{billingMode==='test' ? 'Included in demo' : 'Coming soon'}</div><button className="publish-button" disabled={billingMode!=='test'||!!billingBusy} onClick={()=>startTestPurchase(plan.id)}>{billingBusy===plan.id?'Processing…':billingMode==='test'?'Continue to checkout':'Unavailable'}</button></article>)}</div>}
        {billingMode!=='test' && !billingMessage && <p className="billing-muted">Real payments are not connected yet. Mavlo is waiting for an approved merchant account and payment provider.</p>}
        {billingMessage && <p className={billingMessage.toLowerCase().includes('successful')||billingMessage.toLowerCase().includes('activated')?'admin-notice':'auth-error'}>{billingMessage}</p>}
      </section></div>}
      {testCheckout && <div className="help-backdrop test-checkout-backdrop" onClick={()=>{if(!billingBusy)setTestCheckout(null);}}><section className="test-checkout-dialog" onClick={e=>e.stopPropagation()}>
        <div className="test-checkout-top"><div className="test-checkout-brand"><span className="test-checkout-mark">M</span><div><strong>Mavlo Checkout</strong><small>Secure demo payment</small></div></div><span className="test-mode-pill">SECURE CHECKOUT</span></div>
        {!testPaymentResult ? <>
          <div className="test-checkout-title"><span className="eyebrow">ORDER SUMMARY</span><h2>Complete your purchase</h2><p>Review your Premium plan before continuing.</p></div>
          <div className="test-order-row"><div><strong>{testCheckout.plan?.name || 'Mavlo Premium'}</strong><small>{testCheckout.plan?.days || ''} days of Premium · No Watermark included</small></div><strong className="test-order-price">PREMIUM</strong></div>
          <div className="test-card-preview"><div className="test-card-heading"><span>PAYMENT METHOD</span><span>•••</span></div><strong>4242&nbsp; 4242&nbsp; 4242&nbsp; 4242</strong><div className="test-card-footer"><span>TEST CUSTOMER</span><span>12/30</span></div></div>
          <p className="test-card-caption"><ShieldCheck size={14}/> This preview checkout does not collect or charge card details.</p>
          <button className="publish-button test-pay-button" disabled={!!billingBusy} onClick={confirmTestPayment}>{billingBusy==='paying'?'Processing…':'Complete purchase'}</button>
          <button className="test-cancel-button" disabled={!!billingBusy} onClick={()=>setTestCheckout(null)}>Cancel checkout</button>
        </> : <div className="test-payment-result">
          <span className={testPaymentResult.success?'test-result-icon success':'test-result-icon failed'}>{testPaymentResult.success?<Check size={28}/>:<X size={28}/>}</span>
          <h2>{testPaymentResult.success?'Payment successful!':'Payment could not be completed'}</h2>
          <p>{testPaymentResult.success?'Your simulated payment was approved. Premium and No Watermark are now active on your account.':testPaymentResult.message}</p>
          {testPaymentResult.success&&<div className="test-receipt"><span>ORDER REFERENCE</span><strong>{testPaymentResult.reference}</strong><small>Demo order · No payment was collected.</small></div>}
          <button className="publish-button test-pay-button" onClick={()=>{setTestCheckout(null);setTestPaymentResult(null);}}> {testPaymentResult.success?'Done':'Close'} </button>
        </div>}
      </section></div>}
      {showRedeem && <div className="help-backdrop" onClick={()=>setShowRedeem(false)}><section className="auth-dialog" onClick={e=>e.stopPropagation()}><div className="help-head"><div><span className="eyebrow">MAVLO REWARDS</span><h2>Redeem a code</h2><p>Unlock Premium or no-watermark access.</p></div><button className="icon-button" onClick={()=>setShowRedeem(false)}><X size={18}/></button></div><form className="auth-form" onSubmit={redeemRewardCode}><label>Reward code<input value={redeemValue} onChange={e=>setRedeemValue(e.target.value.toUpperCase())} placeholder="MAVLO-XXXXXXXXXX" required maxLength={64}/></label>{redeemMessage&&<p className="auth-error">{redeemMessage}</p>}<button className="publish-button auth-submit" type="submit" disabled={redeemBusy}>{redeemBusy?'Redeeming…':'Redeem code'}</button></form></section></div>}
      {showAuth && <div className="help-backdrop" onClick={()=>setShowAuth(false)}><section className="auth-dialog" onClick={e=>e.stopPropagation()}>
        <div className="help-head"><div><span className="eyebrow">YOUR MAVLO ACCOUNT</span><h2>{authMode === 'register' ? 'Create your account' : 'Welcome back'}</h2><p>{authMode === 'register' ? 'Create an account to start using cloud features.' : 'Sign in to your Mavlo workspace.'}</p></div><button className="icon-button" onClick={()=>setShowAuth(false)}><X size={18}/></button></div>
        <form className="auth-form" onSubmit={submitAuth}>
          <label>Email address<input type="email" value={authEmail} onChange={e=>setAuthEmail(e.target.value)} autoComplete="email" required maxLength={254}/></label>
          {authMode === 'register' && <label>Username<input value={authUsername} onChange={e=>setAuthUsername(e.target.value)} autoComplete="username" minLength={3} maxLength={24} pattern="[A-Za-z0-9_-]+" required/></label>}
          <label>Password<input type="password" value={authPassword} onChange={e=>setAuthPassword(e.target.value)} autoComplete={authMode === 'register' ? 'new-password' : 'current-password'} minLength={authMode === 'register' ? 10 : 1} maxLength={128} required/></label>
          {authError && <p className="auth-error" role="alert">{authError}</p>}
          <button className="publish-button auth-submit" type="submit" disabled={authBusy}>{authBusy ? 'Please wait…' : authMode === 'register' ? 'Create account' : 'Sign in'}</button>
        </form>
        <p className="auth-switch">{authMode === 'register' ? 'Already have an account?' : 'New to Mavlo?'} <button type="button" onClick={()=>{setAuthMode(authMode === 'register' ? 'login' : 'register');setAuthError('');}}>{authMode === 'register' ? 'Sign in' : 'Create an account'}</button></p>
      </section></div>}
      {showMavloSearch && <div className="help-backdrop" onClick={()=>setShowMavloSearch(false)}><section className="mavlo-search-dialog" onClick={e=>e.stopPropagation()}>
        <div className="help-head"><div><span className="eyebrow">EXPLORE MAVLO</span><h2>Mavlo Search</h2><p>Find public websites made with Mavlo.</p></div><button className="icon-button" onClick={()=>setShowMavloSearch(false)}><X size={18}/></button></div>
        <label className="mavlo-search-input"><Search size={18}/><input autoFocus value={mavloQuery} onChange={e=>setMavloQuery(e.target.value)} placeholder="Search websites and creators…"/></label>
        <div className="mavlo-search-results">
          {mavloSearchState==='offline' && <div className="search-empty"><Globe2 size={24}/><strong>Search is not connected yet</strong><span>The Mavlo Search API needs to be deployed and VITE_API_URL configured.</span></div>}
          {mavloSearchState==='loading' && <div className="search-empty">Searching public websites…</div>}
          {mavloSearchState==='error' && <div className="search-empty"><strong>Couldn't load search results</strong><span>Check the API connection and try again.</span></div>}
          {mavloSearchState==='idle' && <div className="search-empty"><Search size={24}/><strong>Discover something new</strong><span>Enter at least two characters to search.</span></div>}
          {mavloSearchState==='ready' && (mavloResults.length ? mavloResults.map(result=><a className="mavlo-result mavlo-result-link" key={result.id} href={API_BASE + '/site/' + encodeURIComponent(result.slug)} target="_blank" rel="noopener noreferrer" aria-label={"Open " + result.name}><span className="mavlo-result-icon"><Globe2 size={18}/></span><div><strong>{result.name}</strong><small>by {result.owner?.username || 'Mavlo creator'}</small></div><span className="result-tag">Public</span></a>) : <div className="search-empty">No public websites matched that search.</div>)}
        </div>
      </section></div>}
      {showProjects && <div className="projects-backdrop" onClick={()=>setShowProjects(false)}><section className="projects-dialog" onClick={e=>e.stopPropagation()}>
        <div className="projects-dialog-head"><div><span className="eyebrow">MAVLO WORKSPACE</span><h2>Your websites</h2><p>Save websites to your Mavlo account and open them on any device.</p></div><button className="icon-button" onClick={()=>setShowProjects(false)}><X size={17}/></button></div>
        <button className="new-project-card" onClick={createNewProject}><Plus size={20}/><span><strong>Create a new website</strong><small>Start with a fresh page and components.</small></span></button>
        <div className="cloud-project-section"><div className="cloud-section-head"><strong>Cloud websites</strong><button className="preview-button" onClick={saveProjectToCloud} disabled={cloudSaving || !authUser}>{cloudSaving ? 'Saving…' : 'Save to cloud'}</button></div>
          {!authUser ? <p className="empty-projects">Sign in to save and access websites across devices.</p> : cloudLoading ? <p className="empty-projects">Loading cloud websites…</p> : cloudProjects.length ? cloudProjects.map(project=><article className="saved-project-card cloud-project-card" key={project.id}><button className="saved-project-open" onClick={()=>openCloudProject(project.id)}><span className="saved-project-thumb"><Globe2 size={22}/></span><span><strong>{project.name}</strong><small>Cloud · Updated {new Date(project.updatedAt).toLocaleDateString()}</small></span></button><button className="icon-button" title="Delete cloud website" onClick={()=>deleteCloudProject(project.id)}><Trash2 size={15}/></button></article>) : <p className="empty-projects">No cloud websites yet. Save this website to your account.</p>}
          {cloudMessage && <p className="cloud-message" role="status">{cloudMessage}</p>}
        </div><div className="local-project-heading"><strong>Saved on this device</strong></div><div className="saved-project-list">{projectLibrary.length ? projectLibrary.map(project=><article className="saved-project-card" key={project.id}><button className="saved-project-open" onClick={()=>openSavedProject(project)}><span className="saved-project-thumb"><Globe2 size={22}/></span><span><strong>{project.name}</strong><small>{project.pages.length} pages · Updated {new Date(project.updatedAt).toLocaleDateString()}</small></span></button><button className="icon-button" title="Delete saved project" onClick={()=>deleteSavedProject(project.id)}><Trash2 size={15}/></button></article>) : <p className="empty-projects">No saved projects yet. Save this website to add it to your workspace.</p>}</div>
      </section></div>}
      {showAnimationEditor && current && <AnimationEditor block={current} onEdit={editBlock} onClose={()=>setShowAnimationEditor(false)} defaultDuration={motionDefaultDuration}/>}
      {showHelp && <div className="help-backdrop" onClick={()=>setShowHelp(false)}><section className="help-dialog elements-guide-dialog" onClick={e=>e.stopPropagation()}><div className="help-head"><div><span className="eyebrow">MAVLO QUICK START</span><h2>How to build a page</h2><p>You don't need to know HTML. Think of elements as building blocks.</p></div><button className="icon-button" onClick={()=>setShowHelp(false)}><X size={18}/></button></div><div className="elements-guide-steps"><article><span>1</span><div><strong>Add a section</strong><p>A section is a horizontal area of your page. Use it to separate your hero, about, features and contact areas.</p></div></article><article><span>2</span><div><strong>Add content inside it</strong><p>Use a heading for a title, a paragraph for normal text, and an image for photos or artwork.</p></div></article><article><span>3</span><div><strong>Add something people can click</strong><p>Buttons are for actions like “Get started”. Links take visitors to another page or website.</p></div></article><article><span>4</span><div><strong>Select and edit</strong><p>Click an element on the canvas. Its settings appear on the right, where you can change its text, size, colour and other properties.</p></div></article><article><span>5</span><div><strong>Put elements inside frames</strong><p>Use a Frame to group related content. Drag elements into its drop area to keep them together. You can also drag elements on the canvas to rearrange them.</p></div></article></div><div className="elements-guide-example"><strong>A simple website usually looks like this</strong><div><span>Header</span><ChevronRight size={13}/><span>Hero section</span><ChevronRight size={13}/><span>About section</span><ChevronRight size={13}/><span>Features</span><ChevronRight size={13}/><span>Footer</span></div></div><details className="elements-guide-reference"><summary>What do the other elements mean?</summary><div className="help-grid">{library.flatMap(group=>group.items.map(item=><article className="help-item" key={item.type}><code>{'<'+item.type.slice(5)+'>'}</code><strong>{item.name}</strong><p>{item.hint}</p></article>))}</div></details><div className="elements-guide-footer"><button className="publish-button" onClick={()=>setShowHelp(false)}>Got it — let's build</button></div></section></div>}
      <style>{motionPreviewEnabled ? motionCss(blocks) : ""}</style><div className="workspace">
        {!preview && <aside className={`left-panel ${mobilePanel === "elements" ? "mobile-open" : ""} ${leftPanelMinimized ? 'panel-minimized' : ''}`}>
          <button className="panel-minimize-button left-minimize-button" onClick={()=>setLeftPanelMinimized(v=>!v)} title={leftPanelMinimized?'Expand elements panel':'Minimize elements panel'} aria-label={leftPanelMinimized?'Expand elements panel':'Minimize elements panel'}>{leftPanelMinimized?'›':'‹'}</button>
          <div className="panel-tabs"><button className={activeTab === 'Elements' ? 'active' : ''} onClick={() => setActiveTab('Elements')}><Plus size={15}/> Elements</button><button className={activeTab === 'Layers' ? 'active' : ''} onClick={() => setActiveTab('Layers')}><Columns2 size={15}/> Layers</button><button className={activeTab === 'Pages' ? 'active' : ''} onClick={() => setActiveTab('Pages')}><FilePlus2 size={15}/> Pages</button></div>
          {activeTab === 'Elements' ? <>
<div className="panel-heading"><div><h2>Add elements</h2><p>Build your page one piece at a time.</p></div><span className="tiny-spark"><Sparkles size={15}/></span></div>
            <button className="elements-guide-trigger" onClick={()=>setShowHelp(true)}><span className="elements-guide-icon"><CircleHelp size={16}/></span><span><strong>New to elements?</strong><small>Learn what to add and how to put a page together</small></span><ChevronRight size={15}/></button>
            <label className="search-box"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find an element..."/><kbd>/</kbd></label>
            <div className="element-groups">{filtered.map(group => <details className="element-group" key={group.group} open={group.group === "Layout" || group.group === "Text"}><summary className="element-group-heading"><span>{group.group}</span><small>{group.items.length}</small></summary><div className="element-grid">{group.items.map(item => <button key={item.type} draggable title={item.hint} className={`element-card ${dragged?.kind === 'new' && dragged.type === item.type ? 'is-dragging' : ''}`} onDragStart={(event) => handleLibraryDragStart(event, item.type)} onDragEnd={() => setDragged(null)} onClick={() => addBlock(item.type)}><span className={`element-thumb thumb-${item.type.slice(5)}`}><i/><b/><em/></span><span className="element-card-name">{item.name}</span><small>{item.hint}</small></button>)}</div></details>)}</div>
            <div className="tip-card"><div className="tip-icon"><Sparkles size={15}/></div><div><strong>Keep it simple</strong><p>Add a few pieces, then arrange them into your own website.</p></div></div>
          </> : activeTab === 'Pages' ? <div className="pages-panel"><div className="panel-heading"><div><h2>Your pages</h2><p>{pages.length} {pages.length === 1 ? 'page' : 'pages'} in this website.</p></div></div>{pages.map(page => <button className={page.id === activePage?.id ? 'page-row active' : 'page-row'} key={page.id} onClick={() => { setActivePageId(page.id); setSelected(null); }}><Globe2 size={16}/><span>{page.name}</span>{page.id === activePage?.id && <span className="page-dot"/>}</button>)}<button className="add-page" onClick={() => { const page = { id: crypto.randomUUID(), name: `Page ${pages.length + 1}`, blocks: [] }; setPages(items => [...items, page]); setActivePageId(page.id); setSelected(null); setSaved(false); }}><Plus size={15}/> Add a page</button><button className="add-page" disabled={pages.length < 2} onClick={() => { if (pages.length < 2 || !window.confirm('Delete the page "' + pageName + '"?')) return; const rest = pages.filter(page => page.id !== activePage.id); setPages(rest); setActivePageId(rest[0].id); setSelected(null); }}><Trash2 size={15}/> Delete this page</button></div> : <div className="layers-panel">
            <div className="panel-heading"><div><h2>Layers</h2><p>{blocks.length} elements on this page.</p></div><button className="tiny-spark" title="Expand all layers" onClick={()=>setExpandedLayers({})}><ChevronDown size={15}/></button></div>
            <div className="layer-tree">{(() => {
              const renderLayer = (parentId = null, depth = 0) => blocks.filter(item => (item.parentId || null) === parentId).map(item => {
                const children = blocks.filter(child => child.parentId === item.id);
                const isExpanded = expandedLayers[item.id] !== false;
                const name = library.flatMap(group => group.items).find(entry => entry.type === item.type)?.name || item.title || item.type;
                return <div className="layer-node" key={item.id}>
                  <div className={selected === item.id ? 'layer-row active' : 'layer-row'} style={{paddingLeft:10+depth*15}}>
                    {children.length ? <button className="layer-expand" onClick={()=>setExpandedLayers(value=>({...value,[item.id]:!isExpanded}))}>{isExpanded?<ChevronDown size={13}/>:<ChevronRight size={13}/>}</button> : <span className="layer-spacer"/>}
                    <button className="layer-select" draggable onDragStart={event=>handleBlockDragStart(event,item.id)} onDragEnd={()=>setDragged(null)} onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();event.stopPropagation();handleDrop(item.id)}} onClick={()=>{setSelected(item.id);setMobilePanel('properties')}}><span className="layer-type-icon">{item.htmlTag ? '<'+item.htmlTag+'>' : '◇'}</span><span>{name}</span></button>
                    <button className="layer-visibility" title="Select layer" onClick={()=>setSelected(item.id)}><Eye size={12}/></button>
                  </div>
                  {children.length>0 && isExpanded && <div className="layer-children">{renderLayer(item.id,depth+1)}</div>}
                </div>;
              });
              const roots = renderLayer();
              return roots.length ? roots : <div className="layers-empty"><Columns2 size={24}/><strong>No layers yet</strong><span>Add an element to see it here.</span></div>;
            })()}</div>
          </div>}
        </aside>}

        <main className="canvas-area" onClick={() => setSelected(null)}>
          <div className="canvas-toolbar"><div className="breadcrumb"><span>{projectName}</span><ChevronRight size={13}/><strong>{pageName}</strong></div><div className="canvas-tools"><button className="animation-toolbar-button" onClick={e=>{e.stopPropagation();if(current)setShowAnimationEditor(true)}} title="Animation timeline"><Clapperboard size={15}/><span>Animate</span></button><button className="mobile-panel-toggle" onClick={e=>{e.stopPropagation();setMobilePanel(mobilePanel==='elements'?null:'elements')}} title="Elements"><Plus size={16}/></button><button className="mobile-panel-toggle" onClick={e=>{e.stopPropagation();setMobilePanel(mobilePanel==='properties'?null:'properties')}} title="Properties"><Settings2 size={16}/></button><button className={device === 'desktop' ? 'chosen' : ''} onClick={(e) => {e.stopPropagation();setDevice('desktop')}} title="Desktop"><Monitor size={16}/></button><button className={device === 'mobile' ? 'chosen' : ''} onClick={(e) => {e.stopPropagation();setDevice('mobile')}} title="Mobile"><Smartphone size={16}/></button><span className="zoom-label">{device === 'desktop' ? '100%' : 'Mobile'}</span></div></div>
          <div className={`page-stage ${dragged ? 'is-drop-target' : ''}`} onDragOver={event => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; }} onDrop={event => { event.preventDefault(); handleDrop(null); }}><div className={`website-page ${device === 'mobile' ? 'mobile-page' : ''}`} style={{width:device==='mobile'?390:'100%'}} onClick={e => { if(e.target===e.currentTarget) setSelected(null); e.stopPropagation(); }}>
            {blocks.filter(block => !block.parentId).map(block => renderBlock(block))}
            {!preview && <button className="add-section" onClick={() => addBlock('html-section')}><Plus size={15}/> Add section</button>}
          </div></div>
          <div className="canvas-footer"><span><span className="footer-dot"/> Your site is private until you publish it.</span><span>Made with <b>mavlo</b></span></div>
        </main>

        {!preview && <aside className={`right-panel ${mobilePanel === "properties" ? "mobile-open" : ""} ${rightPanelMinimized ? 'panel-minimized' : ''}`}>
          <button className="panel-minimize-button right-minimize-button" onClick={()=>setRightPanelMinimized(v=>!v)} title={rightPanelMinimized?'Expand page settings panel':'Minimize page settings panel'} aria-label={rightPanelMinimized?'Expand page settings panel':'Minimize page settings panel'}>{rightPanelMinimized?'‹':'›'}</button>
          <div className="right-heading"><h2>{current ? 'Edit element' : 'Page settings'}</h2><button className="icon-button" title="HTML element help" onClick={()=>setShowHelp(true)}><CircleHelp size={17}/></button></div>
          {current ? <div className="properties">
            <div className="selected-summary"><span className="property-icon"><Settings2 size={17}/></span><div><strong>{library.flatMap(g => g.items).find(i => i.type === current.type)?.name || current.type}</strong><small>Selected element</small></div></div>
            <div className="property-actions"><button onClick={() => moveBlock(-1)} title="Move up"><ArrowUp size={15}/></button><button onClick={() => moveBlock(1)} title="Move down"><ArrowDown size={15}/></button><button onClick={duplicateBlock} title="Duplicate (Ctrl+D)"><Copy size={15}/></button><button className="delete-action" onClick={deleteBlock} title="Delete element"><Trash2 size={15}/></button></div>
            <div className="property-section"><h3>Content</h3>
              {current.title !== undefined && current.type !== 'image' && <label className="field-label">Title<input value={current.title} onChange={e => editBlock(current.id, 'title', e.target.value)}/></label>}
              {current.text !== undefined && <label className="field-label">{current.type === 'navbar' ? 'Navigation links' : 'Text'}<textarea rows={current.type === 'list' ? 4 : 3} value={current.text} onChange={e => editBlock(current.id, 'text', e.target.value)}/></label>}
              {current.type.startsWith('kit-') && current.kind === 'button' && <label className="field-label">Button destination<input value={current.href || ''} placeholder="https://example.com" onChange={e=>editBlock(current.id,'href',e.target.value)}/></label>}
              {current.button !== undefined && <label className="field-label">Button label<input value={current.button} onChange={e => editBlock(current.id, 'button', e.target.value)}/></label>}
              {(current.type==='button'||current.type==='link') && <label className="field-label">Link URL<input value={current.href||''} placeholder="https://example.com" onChange={e=>editBlock(current.id,'href',e.target.value)}/></label>}
              {['img','figure'].includes(current.htmlTag) && <><label className="field-label">Image URL<input value={current.imageUrl || ''} placeholder="https://..." onChange={e=>editBlock(current.id,'imageUrl',e.target.value)}/></label><label className="field-label">Alt text<input value={current.title || ''} onChange={e=>editBlock(current.id,'title',e.target.value)}/></label><label className="field-label">Image fit<select value={current.imageFit || 'cover'} onChange={e=>editBlock(current.id,'imageFit',e.target.value)}><option value="cover">Cover</option><option value="contain">Contain</option></select></label></>}
              {current.htmlTag === 'video' && <label className="field-label">Video URL<input value={current.videoUrl || ''} placeholder="https://..." onChange={e=>editBlock(current.id,'videoUrl',e.target.value)}/></label>}{current.type.startsWith('html-') && <button className="open-animation-editor" onClick={()=>{const tag=current.htmlTag||current.type.slice(5);const attrs=Object.entries(current.htmlAttributes||{}).map(([k,v])=>k+'="'+String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"').join(' ');const voidTags=['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'];const body=current.htmlText??current.text??current.title??'';setHtmlCode('<'+tag+(attrs?' '+attrs:'')+(voidTags.includes(tag)?' />':(current.importedStyle?' style="'+current.importedStyle+'"':'')+'>'+body+'</'+tag+'>'));setCodeModalMode('element');setShowCodeModal(true);}}> <FileCode2 size={14}/> Edit HTML source</button>}
              {(current.htmlTag === 'a' || current.htmlTag === 'button') && <label className="field-label">Destination URL<input value={current.href || ''} placeholder="https://..." onChange={e=>editBlock(current.id,'href',e.target.value)}/></label>}
              {['input','textarea','select'].includes(current.htmlTag) && <label className="field-label">Placeholder / option text<input value={current.placeholder || current.text || ''} onChange={e=>editBlock(current.id,current.htmlTag==='select'?'text':'placeholder',e.target.value)}/></label>}
              {current.type==='image' && <><button className="upload-image-button" onClick={()=>imageInput.current?.click()}><Upload size={14}/> Upload your image</button><input ref={imageInput} hidden type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>1500000){alert('Please choose an image smaller than 1.5 MB.');e.target.value='';return;}const reader=new FileReader();reader.onload=()=>editBlock(current.id,'imageUrl',String(reader.result));reader.readAsDataURL(file);e.target.value='';}}/><label className="field-label">Image URL<input value={current.imageUrl?.startsWith('data:')?'':current.imageUrl||''} placeholder="https://..." onChange={e=>editBlock(current.id,'imageUrl',e.target.value)}/></label><label className="field-label">Alt text<input value={current.title||''} onChange={e=>editBlock(current.id,'title',e.target.value)}/></label><label className="field-label">Image fit<select value={current.imageFit||'cover'} onChange={e=>editBlock(current.id,'imageFit',e.target.value)}><option value="cover">Cover</option><option value="contain">Contain</option></select></label><label className="field-label">Width<input type="number" min="80" value={current.width||520} onChange={e=>editBlock(current.id,'width',Number(e.target.value))}/></label><label className="field-label">Height<input type="number" min="60" value={current.height||280} onChange={e=>editBlock(current.id,'height',Number(e.target.value))}/></label></>}
              {current.type === 'textBox' && <><label className="field-label">Horizontal position<input type="number" value={current.x ?? 120} onChange={e=>editBlock(current.id,'x',Number(e.target.value))}/></label><label className="field-label">Vertical position<input type="number" value={current.y ?? 150} onChange={e=>editBlock(current.id,'y',Number(e.target.value))}/></label><label className="field-label">Width<input type="number" min="80" value={current.width ?? 320} onChange={e=>editBlock(current.id,'width',Number(e.target.value))}/></label></>}
            </div>
            {current.type.startsWith('html-') && <div className="property-section"><h3>Layout & position</h3>
              <div className="position-fields">
                <label className="field-label">X<input type="number" min="0" value={current.x ?? 48} onChange={e=>editBlock(current.id,'x',Math.max(0,Number(e.target.value)||0))}/></label>
                <label className="field-label">Y<input type="number" min="0" value={current.y ?? 48} onChange={e=>editBlock(current.id,'y',Math.max(0,Number(e.target.value)||0))}/></label>
                <label className="field-label">Width<input type="number" min="40" value={current.width ?? 240} onChange={e=>editBlock(current.id,'width',Math.max(40,Number(e.target.value)||40))}/></label>
                <label className="field-label">Height<input type="number" min="24" value={current.height ?? 160} onChange={e=>editBlock(current.id,'height',Math.max(24,Number(e.target.value)||24))}/></label>
              </div>
              <label className="field-label">Layer order<input type="number" value={current.zIndex ?? 1} onChange={e=>editBlock(current.id,'zIndex',Number(e.target.value)||1)}/></label>
            </div>}
            <div className="property-section"><h3>Appearance</h3>
              <label className="field-label color-field">Text color<input type="color" value={current.color || '#252837'} onChange={e => editBlock(current.id, 'color', e.target.value)}/></label>
              <label className="field-label">Text color · HEX / RGB<input value={current.color || '#252837'} onChange={e => editBlock(current.id, 'color', e.target.value)} placeholder="#252837 or rgb(37,40,55)" spellCheck="false"/></label>
              <label className="field-label color-field">Background color<input type="color" value={/^#[0-9a-f]{6}$/i.test(current.backgroundColor || '') ? current.backgroundColor : '#ffffff'} onChange={e => editBlock(current.id, 'backgroundColor', e.target.value)}/></label>
              <label className="field-label">Background · HEX / RGB<input value={current.backgroundColor || '#ffffff'} onChange={e => editBlock(current.id, 'backgroundColor', e.target.value)} placeholder="#ffffff or rgb(255,255,255)" spellCheck="false"/></label>
              <label className="field-label">Gradient background<input value={current.backgroundGradient || ''} onChange={e => editBlock(current.id, 'backgroundGradient', e.target.value)} placeholder="linear-gradient(135deg, #6557e8, #9b8cff)" spellCheck="false"/></label>
              <small className="field-hint">Use CSS gradient syntax. HEX and RGB values are supported.</small>
              <label className="field-label">Text alignment<select value={current.textAlign || 'left'} onChange={e => editBlock(current.id, 'textAlign', e.target.value)}><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></label>
              <button className="reset-style-button" onClick={() => { editBlock(current.id, 'color', ''); editBlock(current.id, 'backgroundColor', ''); editBlock(current.id, 'textAlign', ''); }}>Reset appearance</button>
            </div>
            <div className="property-section"><h3>Motion</h3><button className="open-animation-editor" onClick={()=>setShowAnimationEditor(true)}><Clapperboard size={14}/> Open keyframe editor</button><label className="field-label">Entrance animation<select value={current.animation||'none'} onChange={e=>editBlock(current.id,'animation',e.target.value)}><option value="none">None</option><option value="fade">Fade in</option><option value="rise">Rise</option><option value="zoom">Zoom</option><option value="slide">Slide in</option><option value="bounce">Bounce in</option><option value="flip">Flip in</option><option value="blur">Blur in</option></select></label></div>
            <div className="property-note"><Sparkles size={15}/><span>Changes apply to this element only.</span></div>
          </div> : <div className="page-settings"><div className="settings-preview"><div className="settings-preview-icon"><Globe2 size={21}/></div><strong>{pageName} page</strong><span>Your website page</span></div><label className="field-label">Page name<input value={pageName} onChange={e => {setPageName(e.target.value);setSaved(false)}}/></label><div className="property-note"><MousePointer2 size={15}/><span>Select an element on the page to edit its content and move it around.</span></div></div>}
        </aside>}
      </div>
      <div className="bottom-hint"><span><kbd>Click</kbd> to select</span><span><kbd>+</kbd> to add elements</span><span>Simple by design <Sparkles size={12}/></span></div>
    </div>
  );
}