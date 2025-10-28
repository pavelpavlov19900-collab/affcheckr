'use client';
import React from 'react';
import disclosures from '../../../../content/disclosures.json';

const platforms = [
  {key:'blog', label:'Blog'},
  {key:'youtube', label:'YouTube'},
  {key:'instagram', label:'Instagram'},
  {key:'tiktok', label:'TikTok'},
  {key:'podcast', label:'Podcast'}
];

export default function DisclosurePage(){
  const [lang, setLang] = React.useState<'en'|'es'|'de'>('en');
  const [platform, setPlatform] = React.useState('blog');
  const [style, setStyle] = React.useState<'short'|'long'>('short');

  function getText(){
    const d = (disclosures as any)[lang];
    if(platform==='blog' && style==='long') return d.blog_long;
    if(platform==='youtube' && style==='long') return d.youtube_long;
    if(platform==='instagram' || platform==='tiktok') return d.insta_short;
    if(style==='short') return d.short;
    if(platform==='podcast') return d.podcast;
    return d.short;
  }

  const text = getText();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Affiliate Disclosure Generator</h1>
      <div className="card grid md:grid-cols-4 gap-3">
        <div className="space-y-1">
          <label className="text-sm">Language</label>
          <select className="w-full border rounded-xl px-3 py-2 bg-transparent" value={lang} onChange={e=>setLang(e.target.value as any)}>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="de">Deutsch</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm">Platform</label>
          <select className="w-full border rounded-xl px-3 py-2 bg-transparent" value={platform} onChange={e=>setPlatform(e.target.value)}>
            {platforms.map(p=>(<option key={p.key} value={p.key}>{p.label}</option>))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm">Style</label>
          <select className="w-full border rounded-xl px-3 py-2 bg-transparent" value={style} onChange={e=>setStyle(e.target.value as any)}>
            <option value="short">Short</option>
            <option value="long">Long</option>
          </select>
        </div>
        <div className="flex items-end"><button className="btn" onClick={()=>{navigator.clipboard.writeText(text)}}>Copy text</button></div>
      </div>

      <div className="card">
        <label className="text-sm mb-2 inline-block">Your disclosure</label>
        <textarea className="w-full min-h-[140px] border rounded-xl px-3 py-2 bg-transparent" value={text} readOnly />
      </div>
      <p className="text-xs text-neutral-500">Not legal advice. Always follow your platform’s own rules.</p>
    </div>
  )
}
