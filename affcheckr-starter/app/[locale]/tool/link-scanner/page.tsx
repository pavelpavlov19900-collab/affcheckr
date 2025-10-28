'use client';
import React from 'react';

type Result = {
  url: string;
  network: string | null;
  status: 'PASS'|'WARN'|'FAIL';
  messages: string[];
}

export default function ScannerPage(){
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState<Result[]|null>(null);
  const [error, setError] = React.useState<string|null>(null);

  async function onScan(){
    setError(null); setResults(null); setLoading(true);
    try{
      const res = await fetch('/api/scan', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ url: input })});
      if(!res.ok){ throw new Error(await res.text()); }
      const data = await res.json();
      setResults(data.results);
    }catch(e:any){
      setError(e.message || 'Scan failed');
    }finally{ setLoading(false); }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Affiliate Link Scanner</h1>
      <div className="card space-y-3">
        <input className="w-full border rounded-xl px-3 py-2 bg-transparent" placeholder="https://yourpage.com" value={input} onChange={e=>setInput(e.target.value)} />
        <div className="flex gap-3">
          <button onClick={onScan} className="btn btn-primary" disabled={loading || !input}>{loading?'Scanning…':'Scan now'}</button>
          <button onClick={()=>setInput('https://example.org')} className="btn">Paste demo URL</button>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>

      {results && (
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Results</h2>
            <button className="btn" onClick={()=>{
              const header = 'url,network,status,messages\n';
              const rows = results.map(r=>`${JSON.stringify(r.url)},${r.network||''},${r.status},${JSON.stringify(r.messages.join('; '))}`).join('\n');
              const blob = new Blob([header+rows], {type:'text/csv'});
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = 'affcheckr-results.csv';
              a.click();
            }}>Download CSV</button>
          </div>
          <div className="space-y-2">
            {results.map((r,i)=>(
              <div key={i} className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm break-all">{r.url}</div>
                  <div className="flex items-center gap-2">
                    {r.network && <span className="text-xs px-2 py-1 rounded bg-neutral-200 dark:bg-neutral-800">{r.network}</span>}
                    <span className={`badge ${r.status==='PASS'?'badge-pass':r.status==='WARN'?'badge-warn':'badge-fail'}`}>{r.status}</span>
                  </div>
                </div>
                {r.messages.length>0 && <ul className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 list-disc pl-5">
                  {r.messages.map((m,idx)=>(<li key={idx}>{m}</li>))}
                </ul>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
