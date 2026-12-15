// Reads candidates.txt and writes sni.txt: the names Cloudflare serves, with a valid certificate
// of their own, at the addresses Free WARP connects to. Only such a name can carry a WARP tunnel.
// It runs outside Iran, so it can't tell which names the firewall lets through: Bridge finds that
// out on the user's own network. A name must also exist in DNS: with a wildcard certificate any
// made-up subdomain would pass otherwise. Plain Node, no packages.
import { Resolver } from 'node:dns/promises'
import { readFileSync, writeFileSync } from 'node:fs'
import tls from 'node:tls'

const ADDRESSES = ['162.159.198.1', '162.159.198.2']
const PARALLEL = 16
const TIMEOUT_MS = 6_000
const TRIES = 3
/** Fewer than this share of the candidates passing means the check itself failed, so the old list stays. */
const MIN_SHARE = 0.6
/** Stable on Iranian lines: these stay at the top of the list, even when a check of theirs fails. */
const ALWAYS = ['www.chess.com', 'chatgpt.com', 'stackoverflow.com', 'www.riotgames.com', 'nodejs.org', 'www.hubspot.com', 'openai.com']
const HOST_NAME = /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/

const read = (file) => {
  try {
    return readFileSync(file, 'utf8').split('\n').map((l) => l.trim().toLowerCase()).filter((l) => l && !l.startsWith('#'))
  } catch {
    return []
  }
}

const handshake = (host, name) =>
  new Promise((done) => {
    const socket = tls.connect({ host, port: 443, servername: name, ALPNProtocols: ['h2', 'http/1.1'] })
    const end = (ok) => {
      socket.destroy()
      done(ok)
    }
    socket.setTimeout(TIMEOUT_MS, () => end(false))
    // authorized: the certificate is valid and is for this name.
    socket.on('secureConnect', () => end(socket.authorized))
    socket.on('error', () => end(false))
  })

const resolver = new Resolver({ timeout: 3_000, tries: 3 })
resolver.setServers(['1.1.1.1', '8.8.8.8'])
const exists = (name) => resolver.resolve4(name).then((a) => a.length > 0, () => false)

async function served(name) {
  if (!(await exists(name))) return false
  for (let i = 0; i < TRIES; i++) if (await handshake(ADDRESSES[i % ADDRESSES.length], name)) return true
  return false
}

const names = [...new Set(read('candidates.txt'))]
const bad = names.filter((n) => !HOST_NAME.test(n))
if (bad.length) throw new Error(`Not host names: ${bad.join(', ')}`)

const ok = new Set()
let next = 0
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (next < names.length) {
      const name = names[next++]
      if (await served(name)) ok.add(name)
    }
  })
)
const list = [...ALWAYS, ...names.filter((n) => ok.has(n) && !ALWAYS.includes(n))]
const dropped = names.filter((n) => !ok.has(n) && !ALWAYS.includes(n))
const failed = ALWAYS.filter((n) => !ok.has(n))
if (failed.length) console.log(`Kept, but not served now: ${failed.join(', ')}`)
console.log(`${ok.size} of ${names.length} pass${dropped.length ? `; not served: ${dropped.join(', ')}` : ''}`)
if (ok.size < names.length * MIN_SHARE) throw new Error(`Only ${ok.size} of ${names.length} pass: keeping the old list`)
writeFileSync('sni.txt', `${list.join('\n')}\n`)
