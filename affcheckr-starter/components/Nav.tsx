'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const labels: Record<string, any> = {
  en: {home:'Home', scanner:'Link Scanner', disclosure:'Disclosure', pricing:'Pricing', faq:'FAQ'},
  es: {home:'Inicio', scanner:'Auditor', disclosure:'Aviso', pricing:'Precios', faq:'FAQ'},
  de: {home:'Start', scanner:'Link-Prüfer', disclosure:'Hinweis', pricing:'Preise', faq:'FAQ'},
};

export default function Nav({ locale='en' }: { locale?: 'en'|'es'|'de' }){
  const t = labels[locale] || labels.en;
  const base = `/${locale}`;
  const pathname = usePathname();
  return (
    <nav className="border-b border-neutral-200 dark:border-neutral-800">
      <div className="container flex items-center justify-between h-14">
        <Link href={base} className="font-bold">AffCheckr</Link>
        <div className="flex gap-4 text-sm">
          <Link className={`hover:underline ${pathname===`${base}`?'font-semibold':''}`} href={base}>{t.home}</Link>
          <Link className={`hover:underline ${pathname?.startsWith(`${base}/tool/link-scanner`)?'font-semibold':''}`} href={`${base}/tool/link-scanner`}>{t.scanner}</Link>
          <Link className={`hover:underline ${pathname?.startsWith(`${base}/tool/disclosure-generator`)?'font-semibold':''}`} href={`${base}/tool/disclosure-generator`}>{t.disclosure}</Link>
          <Link className={`hover:underline ${pathname?.startsWith(`${base}/pricing`)?'font-semibold':''}`} href={`${base}/pricing`}>{t.pricing}</Link>
          <Link className={`hover:underline ${pathname?.startsWith(`${base}/faq`)?'font-semibold':''}`} href={`${base}/faq`}>{t.faq}</Link>
        </div>
      </div>
    </nav>
  );
}
