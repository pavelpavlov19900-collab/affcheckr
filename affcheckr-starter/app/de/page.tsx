export default function Page(){
  return (<div><h1 className="text-3xl md:text-4xl font-bold mb-3">Behebe Affiliate-Links. Veröffentliche konforme Hinweise.</h1>
<p className="text-neutral-600 dark:text-neutral-300 mb-6">
Füge eine URL ein. Wir finden kaputte oder nicht trackende Links und erzeugen plattformfertige Hinweise.
</p>
<div className="flex gap-3 mb-10">
  <a href="/de/tool/link-scanner" className="btn btn-primary">Seite prüfen</a>
  <a href="/de/tool/disclosure-generator" className="btn">Hinweis erstellen</a>
</div>
<div className="grid md:grid-cols-3 gap-4">
  <div className="card"><h3 className="font-semibold mb-1">Keine Provisionen verlieren</h3><p>Fehlende Parameter und falsche Marketplace-Tags erkennen.</p></div>
  <div className="card"><h3 className="font-semibold mb-1">Rechtskonform bleiben</h3><p>Hinweise mit einem Klick für Blog, YouTube, Instagram, TikTok, Podcast.</p></div>
  <div className="card"><h3 className="font-semibold mb-1">Schneller arbeiten</h3><p>Bulk-Scans, CSV/PDF, E-Mail-Reports (Pro).</p></div>
</div>
</div>)
}
