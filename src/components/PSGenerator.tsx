import { useEffect, useMemo, useState } from 'react'

type KeyLength = 25 | 30 | 40

const ALPHANUM = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function randomAlphanumeric(length: number) {
  let out = ''
  for (let i = 0; i < length; i++) {
    out += ALPHANUM[Math.floor(Math.random() * ALPHANUM.length)]
  }
  return out
}

export default function PSGenerator() {
  const [keyLength, setKeyLength] = useState<KeyLength>(25)
  const [lastKey, setLastKey] = useState<string>('')
  const [copied, setCopied] = useState(false)

  const canCopy = useMemo(() => Boolean(lastKey), [lastKey])

  function generate() {
    setLastKey(randomAlphanumeric(keyLength))
    setCopied(false)
  }

  async function copyToClipboard() {
    if (!lastKey) return
    await navigator.clipboard.writeText(lastKey)
    setCopied(true)
  }

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1300)
    return () => window.clearTimeout(t)
  }, [copied])

  return (
    <div className="w-full max-w-xl">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-fuchsia-500/25 to-cyan-500/25 blur-3xl" />

        <div className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                PS Script Key Generator
              </div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Generate an alphanumeric key
              </h2>
              <p className="mt-1 text-sm text-white/60">
                Exactly {keyLength} characters. No symbols.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-white/60">Length</label>
              <select
                className="h-9 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white outline-none ring-0 transition focus:border-white/20 focus:bg-white/10"
                value={keyLength}
                onChange={(e) => setKeyLength(Number(e.target.value) as KeyLength)}
              >
                <option className="bg-slate-900" value={25}>
                  25 characters
                </option>
                <option className="bg-slate-900" value={30}>
                  30 characters
                </option>
                <option className="bg-slate-900" value={40}>
                  40 characters
                </option>
              </select>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="text-xs font-medium text-white/60">Generated key</div>
                <div className="mt-1 select-all font-mono text-sm tracking-wider text-white sm:text-base">
                  {lastKey ? (
                    <span className="break-all">{lastKey}</span>
                  ) : (
                    <span className="text-white/35">
                      Click “Generate PS Script” to create a key
                    </span>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={copyToClipboard}
                  disabled={!canCopy}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 text-sm font-medium text-white/85 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Copy generated key"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={generate}
                  disabled={!lastKey}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 text-sm font-medium text-white/85 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Regenerate key"
                >
                  Regenerate
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={generate}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition active:scale-[0.98] motion-safe:hover:scale-[1.01] motion-safe:hover:shadow-fuchsia-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/70"
            >
              <span className="relative">
                <span className="absolute -inset-x-6 -inset-y-3 -z-10 opacity-0 blur-md transition-opacity group-hover:opacity-100 bg-white/20" />
                Generate PS Script
              </span>
            </button>
            <p className="mt-3 text-xs text-white/45">
              Allowed characters: A–Z, a–z, 0–9. No symbols.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

