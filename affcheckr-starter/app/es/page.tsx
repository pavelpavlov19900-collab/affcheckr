export default function Page(){
  return (<div><h1 className="text-3xl md:text-4xl font-bold mb-3">Arregla tus enlaces de afiliado. Publica avisos conformes.</h1>
<p className="text-neutral-600 dark:text-neutral-300 mb-6">
Pega una URL. Detectamos enlaces rotos o sin seguimiento y generamos avisos listos para cada plataforma.
</p>
<div className="flex gap-3 mb-10">
  <a href="/es/tool/link-scanner" className="btn btn-primary">Auditar página</a>
  <a href="/es/tool/disclosure-generator" className="btn">Crear aviso</a>
</div>
<div className="grid md:grid-cols-3 gap-4">
  <div className="card"><h3 className="font-semibold mb-1">No pierdas comisiones</h3><p>Detecta parámetros faltantes y etiquetas de marketplace incorrectas.</p></div>
  <div className="card"><h3 className="font-semibold mb-1">Cumple con las normas</h3><p>Avisos en un clic para Blog, YouTube, Instagram, TikTok, Podcast.</p></div>
  <div className="card"><h3 className="font-semibold mb-1">Trabaja más rápido</h3><p>Auditorías en lote, CSV/PDF, reportes por email (Pro).</p></div>
</div>
</div>)
}
