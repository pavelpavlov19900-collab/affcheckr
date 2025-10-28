export default function Page(){
  return (<div><h1 className="text-3xl md:text-4xl font-bold mb-3">Fix Your Affiliate Links. Ship Compliant Disclosures.</h1>
<p className="text-neutral-600 dark:text-neutral-300 mb-6">
Paste a URL. We’ll find broken or non-tracking affiliate links and generate platform-ready disclosures.
</p>
<div className="flex gap-3 mb-10">
  <a href="/en/tool/link-scanner" className="btn btn-primary">Scan a page</a>
  <a href="/en/tool/disclosure-generator" className="btn">Generate a disclosure</a>
</div>
<div className="grid md:grid-cols-3 gap-4">
  <div className="card"><h3 className="font-semibold mb-1">Stop losing commissions</h3><p>Detect missing ID params and wrong marketplace tags.</p></div>
  <div className="card"><h3 className="font-semibold mb-1">Stay compliant</h3><p>One-click disclosures for Blog, YouTube, Instagram, TikTok, Podcast.</p></div>
  <div className="card"><h3 className="font-semibold mb-1">Work faster</h3><p>Bulk scans, CSV/PDF exports, email reports (Pro).</p></div>
</div>
</div>)
}
