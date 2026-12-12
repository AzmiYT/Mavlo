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

const extraElements = [
  {
    "type": "kit-blank-frame",
    "name": "Blank frame",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a blank frame."
  },
  {
    "type": "kit-section",
    "name": "Section",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a section."
  },
  {
    "type": "kit-full-width-section",
    "name": "Full-width section",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a full-width section."
  },
  {
    "type": "kit-narrow-section",
    "name": "Narrow section",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a narrow section."
  },
  {
    "type": "kit-header-frame",
    "name": "Header frame",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a header frame."
  },
  {
    "type": "kit-footer-frame",
    "name": "Footer frame",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a footer frame."
  },
  {
    "type": "kit-content-wrapper",
    "name": "Content wrapper",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a content wrapper."
  },
  {
    "type": "kit-flex-row",
    "name": "Flex row",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a flex row."
  },
  {
    "type": "kit-flex-column",
    "name": "Flex column",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a flex column."
  },
  {
    "type": "kit-grid-layout",
    "name": "Grid layout",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a grid layout."
  },
  {
    "type": "kit-two-column-layout",
    "name": "Two-column layout",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a two-column layout."
  },
  {
    "type": "kit-three-column-layout",
    "name": "Three-column layout",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a three-column layout."
  },
  {
    "type": "kit-four-column-layout",
    "name": "Four-column layout",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a four-column layout."
  },
  {
    "type": "kit-sidebar-layout",
    "name": "Sidebar layout",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a sidebar layout."
  },
  {
    "type": "kit-sticky-container",
    "name": "Sticky container",
    "group": "Structure",
    "kind": "layout",
    "hint": "Add and customise a sticky container."
  },
  {
    "type": "kit-page-title",
    "name": "Page title",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a page title."
  },
  {
    "type": "kit-section-title",
    "name": "Section title",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a section title."
  },
  {
    "type": "kit-subheading",
    "name": "Subheading",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a subheading."
  },
  {
    "type": "kit-eyebrow-label",
    "name": "Eyebrow label",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a eyebrow label."
  },
  {
    "type": "kit-paragraph",
    "name": "Paragraph",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a paragraph."
  },
  {
    "type": "kit-lead-paragraph",
    "name": "Lead paragraph",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a lead paragraph."
  },
  {
    "type": "kit-caption",
    "name": "Caption",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a caption."
  },
  {
    "type": "kit-small-note",
    "name": "Small note",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a small note."
  },
  {
    "type": "kit-quote",
    "name": "Quote",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a quote."
  },
  {
    "type": "kit-blockquote",
    "name": "Blockquote",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a blockquote."
  },
  {
    "type": "kit-pull-quote",
    "name": "Pull quote",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a pull quote."
  },
  {
    "type": "kit-code-block",
    "name": "Code block",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a code block."
  },
  {
    "type": "kit-inline-code",
    "name": "Inline code",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a inline code."
  },
  {
    "type": "kit-numbered-list",
    "name": "Numbered list",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a numbered list."
  },
  {
    "type": "kit-bullet-list",
    "name": "Bullet list",
    "group": "Typography",
    "kind": "text",
    "hint": "Add and customise a bullet list."
  },
  {
    "type": "kit-primary-button",
    "name": "Primary button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a primary button."
  },
  {
    "type": "kit-secondary-button",
    "name": "Secondary button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a secondary button."
  },
  {
    "type": "kit-outline-button",
    "name": "Outline button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a outline button."
  },
  {
    "type": "kit-ghost-button",
    "name": "Ghost button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a ghost button."
  },
  {
    "type": "kit-icon-button",
    "name": "Icon button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a icon button."
  },
  {
    "type": "kit-text-button",
    "name": "Text button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a text button."
  },
  {
    "type": "kit-button-group",
    "name": "Button group",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a button group."
  },
  {
    "type": "kit-floating-action-button",
    "name": "Floating action button",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a floating action button."
  },
  {
    "type": "kit-external-link",
    "name": "External link",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a external link."
  },
  {
    "type": "kit-download-link",
    "name": "Download link",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a download link."
  },
  {
    "type": "kit-back-to-top-link",
    "name": "Back to top link",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a back to top link."
  },
  {
    "type": "kit-social-link",
    "name": "Social link",
    "group": "Buttons & links",
    "kind": "button",
    "hint": "Add and customise a social link."
  },
  {
    "type": "kit-image-frame",
    "name": "Image frame",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a image frame."
  },
  {
    "type": "kit-cover-image",
    "name": "Cover image",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a cover image."
  },
  {
    "type": "kit-avatar",
    "name": "Avatar",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a avatar."
  },
  {
    "type": "kit-logo-image",
    "name": "Logo image",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a logo image."
  },
  {
    "type": "kit-image-gallery",
    "name": "Image gallery",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a image gallery."
  },
  {
    "type": "kit-image-carousel",
    "name": "Image carousel",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a image carousel."
  },
  {
    "type": "kit-video-frame",
    "name": "Video frame",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a video frame."
  },
  {
    "type": "kit-video-embed",
    "name": "Video embed",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a video embed."
  },
  {
    "type": "kit-audio-player",
    "name": "Audio player",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a audio player."
  },
  {
    "type": "kit-map-frame",
    "name": "Map frame",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a map frame."
  },
  {
    "type": "kit-icon",
    "name": "Icon",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a icon."
  },
  {
    "type": "kit-decorative-shape",
    "name": "Decorative shape",
    "group": "Media",
    "kind": "media",
    "hint": "Add and customise a decorative shape."
  },
  {
    "type": "kit-navigation-menu",
    "name": "Navigation menu",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a navigation menu."
  },
  {
    "type": "kit-breadcrumbs",
    "name": "Breadcrumbs",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a breadcrumbs."
  },
  {
    "type": "kit-tab-bar",
    "name": "Tab bar",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a tab bar."
  },
  {
    "type": "kit-pill-navigation",
    "name": "Pill navigation",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a pill navigation."
  },
  {
    "type": "kit-pagination",
    "name": "Pagination",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a pagination."
  },
  {
    "type": "kit-anchor-menu",
    "name": "Anchor menu",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a anchor menu."
  },
  {
    "type": "kit-side-navigation",
    "name": "Side navigation",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a side navigation."
  },
  {
    "type": "kit-mobile-menu",
    "name": "Mobile menu",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a mobile menu."
  },
  {
    "type": "kit-progress-steps",
    "name": "Progress steps",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a progress steps."
  },
  {
    "type": "kit-footer-links",
    "name": "Footer links",
    "group": "Navigation",
    "kind": "nav",
    "hint": "Add and customise a footer links."
  },
  {
    "type": "kit-accordion",
    "name": "Accordion",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a accordion."
  },
  {
    "type": "kit-faq-item",
    "name": "FAQ item",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a faq item."
  },
  {
    "type": "kit-toggle-switch",
    "name": "Toggle switch",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a toggle switch."
  },
  {
    "type": "kit-checkbox",
    "name": "Checkbox",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a checkbox."
  },
  {
    "type": "kit-radio-group",
    "name": "Radio group",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a radio group."
  },
  {
    "type": "kit-select-menu",
    "name": "Select menu",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a select menu."
  },
  {
    "type": "kit-text-input",
    "name": "Text input",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a text input."
  },
  {
    "type": "kit-email-input",
    "name": "Email input",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a email input."
  },
  {
    "type": "kit-search-input",
    "name": "Search input",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a search input."
  },
  {
    "type": "kit-textarea",
    "name": "Textarea",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a textarea."
  },
  {
    "type": "kit-range-slider",
    "name": "Range slider",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a range slider."
  },
  {
    "type": "kit-number-input",
    "name": "Number input",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a number input."
  },
  {
    "type": "kit-date-picker",
    "name": "Date picker",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a date picker."
  },
  {
    "type": "kit-contact-form",
    "name": "Contact form",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a contact form."
  },
  {
    "type": "kit-newsletter-form",
    "name": "Newsletter form",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a newsletter form."
  },
  {
    "type": "kit-login-form",
    "name": "Login form",
    "group": "Interactive",
    "kind": "interactive",
    "hint": "Add and customise a login form."
  },
  {
    "type": "kit-basic-card",
    "name": "Basic card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a basic card."
  },
  {
    "type": "kit-feature-card",
    "name": "Feature card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a feature card."
  },
  {
    "type": "kit-profile-card",
    "name": "Profile card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a profile card."
  },
  {
    "type": "kit-product-card",
    "name": "Product card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a product card."
  },
  {
    "type": "kit-pricing-card",
    "name": "Pricing card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a pricing card."
  },
  {
    "type": "kit-testimonial-card",
    "name": "Testimonial card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a testimonial card."
  },
  {
    "type": "kit-stat-card",
    "name": "Stat card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a stat card."
  },
  {
    "type": "kit-team-member-card",
    "name": "Team member card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a team member card."
  },
  {
    "type": "kit-blog-post-card",
    "name": "Blog post card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a blog post card."
  },
  {
    "type": "kit-event-card",
    "name": "Event card",
    "group": "Cards & content",
    "kind": "card",
    "hint": "Add and customise a event card."
  },
  {
    "type": "kit-price-label",
    "name": "Price label",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a price label."
  },
  {
    "type": "kit-sale-badge",
    "name": "Sale badge",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a sale badge."
  },
  {
    "type": "kit-product-price",
    "name": "Product price",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a product price."
  },
  {
    "type": "kit-quantity-selector",
    "name": "Quantity selector",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a quantity selector."
  },
  {
    "type": "kit-add-to-cart-button",
    "name": "Add to cart button",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a add to cart button."
  },
  {
    "type": "kit-checkout-button",
    "name": "Checkout button",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a checkout button."
  },
  {
    "type": "kit-cart-summary",
    "name": "Cart summary",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a cart summary."
  },
  {
    "type": "kit-order-summary",
    "name": "Order summary",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a order summary."
  },
  {
    "type": "kit-feature-comparison",
    "name": "Feature comparison",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a feature comparison."
  },
  {
    "type": "kit-pricing-table",
    "name": "Pricing table",
    "group": "Commerce & data",
    "kind": "data",
    "hint": "Add and customise a pricing table."
  }
];
const extraLibrary = Object.entries(extraElements.reduce((groups,item)=>{(groups[item.group] ||= []).push({...item,icon:BoxIcon});return groups;},{})).map(([group,items])=>({group,items}));
library.push(...extraLibrary);

const makeBlock = (type) => {
  const base = { id: crypto.randomUUID(), type };
  const defaults = {
    navbar: { title: 'Mavlo Studio', text: 'Home     About     Contact' },
    header: { title: 'Your brand', text: 'Home     About     Contact' },
    textBox: { title: 'Your text', x: 120, y: 150 },
    hero: { title: 'Build something brilliant.', text: 'A beautiful website starts with a few simple pieces.', button: 'Get started' },
    columns: { title: 'Everything in its place', text: 'Combine content into a clean, balanced layout.' },
    footer: { title: 'Made with Mavlo', text: '© 2026 Your website. All rights reserved.' },
    heading: { title: 'A new section' },
    text: { text: 'Add your own text here. Tell visitors what makes your website special.' },
    image: { title: 'Your image', imageUrl: '', imageFit: 'cover' },
    container: { title: 'Container' },
    shape: { title: '', shape: 'rectangle', radius: 16 },
    button: { title: 'Click me' },
    link: { title: 'Learn more' },
    cards: { title: 'Everything you need', text: 'Simple setup\nFlexible tools\nHelpful support' },
    testimonial: { title: '“This made launching our website incredibly easy.”', text: 'Alex Morgan · Small business owner' },
    faq: { title: 'Frequently asked questions', text: 'How does it work?\nAdd your content and publish when ready.\nCan I edit later?\nYes, update your website whenever you need.' },
    divider: {},
    spacer: {},
    list: { title: 'What you get', text: 'Simple to use\nEasy to share\nMade for everyone' },
  };
  const extra = extraElements.find(item => item.type === type);
  return { ...base, ...(defaults[type] || {}), ...(extra ? { title: extra.name, text: extra.hint, kind: extra.kind } : {}) };
};

const safeUrl = (url, fallback = '#') => /^(https?:|mailto:|tel:|#|\/)/i.test(String(url || '').trim()) ? String(url).trim() : fallback;

function Block({ block, selected, onSelect, onEdit, preview, onDragStart, onDrop, dragging, children }) {
  const common = { draggable: !preview && block.type !== 'textBox', onDragStart: (event) => onDragStart(event, block.id), onDragOver: (event) => event.preventDefault(), onDrop: (event) => { event.preventDefault(); event.stopPropagation(); onDrop(block.id); }, className: `site-block block-${block.type} motion-${block.animation || 'none'} ${selected && !preview ? 'is-selected' : ''} ${dragging ? 'is-dragging' : ''}`, style: { color: block.color || undefined, backgroundColor: block.backgroundColor || undefined, textAlign: block.textAlign || undefined, width: block.width ? `${block.width}px` : undefined, height: block.height ? `${block.height}px` : undefined, maxWidth: '100%' }, onClick: (event) => { event.stopPropagation(); onSelect(); } };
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
  const pageWidth = activePage?.width || '100%';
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
      const children = blocks.filter(item => item.parentId === b.id).map(child => '<div style="'+styleOf(child)+'">'+renderBlock(child)+'</div>').join('');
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
    const parts = blocks.filter(b => !b.parentId).map(b => '<div style="'+styleOf(b)+'">'+renderBlock(b)+'</div>').join('');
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

  const canContainBlock = (block) => !!block && (block.type === 'container' || (block.type.startsWith('kit-') && block.kind === 'layout'));
  const addBlock = (type) => {
    const block = makeBlock(type);
    const parent = blocks.find(item => item.id === selected);
    if (canContainBlock(parent)) block.parentId = parent.id;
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
            <div className="element-groups">{filtered.map(group => <div className="element-group" key={group.group}><h3>{group.group}</h3><div className="element-grid">{group.items.map(item => <button key={item.type} draggable className={`element-card ${dragged?.kind === 'new' && dragged.type === item.type ? 'is-dragging' : ''}`} onDragStart={(event) => handleLibraryDragStart(event, item.type)} onDragEnd={() => setDragged(null)} onClick={() => addBlock(item.type)}><span className="element-icon"><item.icon size={19}/></span><span>{item.name}</span></button>)}</div></div>)}</div>
            <div className="tip-card"><div className="tip-icon"><Sparkles size={15}/></div><div><strong>Keep it simple</strong><p>Add a few pieces, then arrange them into your own website.</p></div></div>
          </> : <div className="pages-panel"><div className="panel-heading"><div><h2>Your pages</h2><p>{pages.length} {pages.length === 1 ? 'page' : 'pages'} in this website.</p></div></div>{pages.map(page => <button className={page.id === activePage?.id ? 'page-row active' : 'page-row'} key={page.id} onClick={() => { setActivePageId(page.id); setSelected(null); }}><Globe2 size={16}/><span>{page.name}</span>{page.id === activePage?.id && <span className="page-dot"/>}</button>)}<button className="add-page" onClick={() => { const page = { id: crypto.randomUUID(), name: `Page ${pages.length + 1}`, blocks: [makeBlock('navbar'), makeBlock('hero'), makeBlock('footer')] }; setPages(items => [...items, page]); setActivePageId(page.id); setSelected(null); setSaved(false); }}><Plus size={15}/> Add a page</button><button className="add-page" disabled={pages.length < 2} onClick={() => { if (pages.length < 2 || !window.confirm('Delete the page "' + pageName + '"?')) return; const rest = pages.filter(page => page.id !== activePage.id); setPages(rest); setActivePageId(rest[0].id); setSelected(null); }}><Trash2 size={15}/> Delete this page</button></div>}
        </aside>}

        <main className="canvas-area" onClick={() => setSelected(null)}>
          <div className="canvas-toolbar"><div className="breadcrumb"><span>{projectName}</span><ChevronRight size={13}/><strong>{pageName}</strong></div><div className="canvas-tools"><button className={device === 'desktop' ? 'chosen' : ''} onClick={(e) => {e.stopPropagation();setDevice('desktop')}} title="Desktop"><Monitor size={16}/></button><button className={device === 'mobile' ? 'chosen' : ''} onClick={(e) => {e.stopPropagation();setDevice('mobile')}} title="Mobile"><Smartphone size={16}/></button><span className="zoom-label">{device === 'desktop' ? '100%' : 'Mobile'}</span></div></div>
          <div className={`page-stage ${dragged ? 'is-drop-target' : ''}`} onDragOver={event => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; }} onDrop={event => { event.preventDefault(); handleDrop(null); }}><div className={`website-page ${device === 'mobile' ? 'mobile-page' : ''}`} style={{width:device==='mobile'?390:'100%'}} onClick={e => e.stopPropagation()}>
            {blocks.length === 0 ? <div className="empty-page"><div className="empty-icon"><LayoutTemplate size={25}/></div><h2>Your page is a blank canvas.</h2><p>Add an element from the left to get started.</p><button onClick={() => addBlock('hero')}><Plus size={15}/> Add your first element</button></div> : blocks.filter(block => !block.parentId).map(block => renderBlock(block))}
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
              {current.type.startsWith('kit-') && current.kind === 'button' && <label className="field-label">Button destination<input value={current.href || ''} placeholder="https://example.com" onChange={e=>editBlock(current.id,'href',e.target.value)}/></label>}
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
          </div> : <div className="page-settings"><div className="settings-preview"><div className="settings-preview-icon"><Globe2 size={21}/></div><strong>{pageName} page</strong><span>Your website page</span></div><label className="field-label">Page name<input value={pageName} onChange={e => {setPageName(e.target.value);setSaved(false)}}/></label><div className="property-note"><MousePointer2 size={15}/><span>Select an element on the page to edit its content and move it around.</span></div></div>}
        </aside>}
      </div>
      <div className="bottom-hint"><span><kbd>Click</kbd> to select</span><span><kbd>+</kbd> to add elements</span><span>Simple by design <Sparkles size={12}/></span></div>
    </div>
  );
}