export default function Page(){
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <h2 className="text-xl font-bold">Gratis</h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">1 scan/day, up to 100 links, basic report.</p>
      </div>
      <div className="card border-2 border-black dark:border-white">
        <h2 className="text-xl font-bold">Pro 7€/mes</h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">Bulk (50 URLs/run), CSV/PDF, email reports, white-label.</p>
      </div>
      <div className="card">
        <h2 className="text-xl font-bold">Equipo 19€/mes</h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">3 seats, API access (rate-limited).</p>
      </div>
    </div>
  )
}
