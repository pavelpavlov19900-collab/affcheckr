import { NextRequest, NextResponse } from 'next/server'
import * as cheerio from 'cheerio'
import networks from '../../../configs/networks.json'

type Result = { url: string; network: string|null; status: 'PASS'|'WARN'|'FAIL'; messages: string[] }
type NetDef = any

function isValidUrl(s: string){
  try{ new URL(s); return true } catch{ return false }
}

function hostMatches(host: string, regexStr: string){
  try{
    const re = new RegExp(regexStr, 'i')
    return re.test(host)
  }catch{ return false }
}

function pathMatches(pathname: string, regexStr: string){
  try{
    const re = new RegExp(regexStr, 'i')
    return re.test(pathname)
  }catch{ return false }
}

async function fetchHtml(url: string){
  const res = await fetch(url, { method:'GET', redirect:'follow', headers:{'user-agent':'AffCheckrBot/1.0'} })
  if(!res.ok) throw new Error(`Failed to fetch page: ${res.status}`)
  const html = await res.text()
  return html
}

async function headWithTimeout(url: string, ms = 8000){
  const ctrl = new AbortController()
  const t = setTimeout(()=>ctrl.abort(), ms)
  try{
    const res = await fetch(url, { method:'HEAD', redirect:'manual', signal: ctrl.signal })
    const code = res.status
    const location = res.headers.get('location') || ''
    return { status: code, location }
  }catch(e){
    return { status: 0, location: '' }
  }finally{
    clearTimeout(t)
  }
}

function classify(urlStr: string){
  const u = new URL(urlStr)
  const host = u.hostname
  const pathname = u.pathname
  const search = u.searchParams
  let matched: string|null = null

  for(const key of Object.keys(networks)){
    if(key === '_http') continue
    const def: NetDef = (networks as any)[key]
    if(def.detect?.host_regex && hostMatches(host, def.detect.host_regex)){
      matched = key
      break
    }
  }
  const messages: string[] = []
  let status: 'PASS'|'WARN'|'FAIL' = 'PASS'

  // HTTP validations (lightweight)
  const http = (networks as any)['_http']
  if(http && Array.isArray(http.validate)){
    for(const rule of http.validate){
      if(rule.type === 'redirect_depth'){
        // handled during HEAD check; placeholder here
      }
    }
  }

  // Network-specific validations
  if(matched){
    const def: NetDef = (networks as any)[matched]
    if(Array.isArray(def.validate)){
      for(const v of def.validate){
        if(v.type === 'queryparam_present'){
          const present = search.has(v.param)
          if(present){ messages.push(v.pass_message) }
          else { messages.push(v.warn_message); status = status==='FAIL'?'FAIL':'WARN' }
        }
        if(v.type === 'queryparam_present_any'){
          const hasAny = (v.params||[]).some((p:string)=> search.has(p))
          if(hasAny){ messages.push(v.pass_message) }
          else { messages.push(v.warn_message); status = status==='FAIL'?'FAIL':'WARN' }
        }
        if(v.type === 'queryparam_optional'){
          const found = (v.param_candidates||[]).some((p:string)=> search.has(p))
          if(found){ messages.push(v.pass_message) }
          else { messages.push(v.warn_message); status = status==='FAIL'?'FAIL':'WARN' }
        }
        if(v.type === 'path_regex'){
          if(pathMatches(pathname, v.pattern)){ messages.push(v.pass_message) }
          else { messages.push(v.warn_message); status = status==='FAIL'?'FAIL':'WARN' }
        }
        if(v.type === 'market_match_hint'){
          const tld = host.split('.').pop() || ''
          if(['com','uk','de','es','fr','it','nl','se','pl'].includes(tld)){
            messages.push(v.warn_message)
          }
        }
        if(v.type === 'shortener_note'){
          if(v.host_regex && hostMatches(host, v.host_regex)){
            messages.push(v.warn_message)
          }
        }
      }
    }
  }

  return { url: urlStr, network: matched ? (networks as any)[matched].label : null, status, messages }
}

export async function POST(req: NextRequest){
  try{
    const { url } = await req.json()
    if(!url || !isValidUrl(url)) return new NextResponse('Invalid URL', { status: 400 })

    const html = await fetchHtml(url)
    const $ = cheerio.load(html)
    const hrefs = new Set<string>()
    $('a[href]').each((_, el)=>{
      const raw = $(el).attr('href') || ''
      try{
        const u = new URL(raw, url) // resolve relative
        if(u.protocol.startsWith('http')) hrefs.add(u.toString())
      }catch{}
    })

    const links = Array.from(hrefs).slice(0, 100) // limit for free tier
    const results: Result[] = []

    // HEAD checks (basic reachability + redirect hint)
    const headPromises = links.map(l => headWithTimeout(l))
    const headRes = await Promise.all(headPromises)

    for(let i=0;i<links.length;i++){
      const l = links[i]
      const r = await classify(l)
      const h = headRes[i]
      if(h.status === 0){
        r.status = 'FAIL'
        r.messages.push('HEAD request failed (possible broken link or blocked).')
      }else if(h.status >= 400){
        r.status = 'FAIL'
        r.messages.push(`HTTP status ${h.status} (broken or server error).`)
      }else if(h.status >= 300 && h.status < 400){
        r.messages.push('Redirect detected; ensure tracking survives the redirect.')
      }
      results.push(r)
    }

    return NextResponse.json({ results })
  }catch(e:any){
    return new NextResponse(e?.message || 'Unexpected error', { status: 500 })
  }
}
