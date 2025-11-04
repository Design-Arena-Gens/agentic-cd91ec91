export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080a12] px-4 py-12 text-white">
      <div className="relative isolate w-full max-w-6xl space-y-12 rounded-[56px] border border-white/5 bg-gradient-to-br from-[#121826] via-[#141a29] to-[#0a0d16] p-8 shadow-[0_40px_120px_-45px_rgba(0,0,0,0.9)]">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#f97316]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-20 h-60 w-60 rounded-full bg-[#22d3ee]/10 blur-3xl" />
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr]">
          <section className="relative overflow-hidden rounded-[42px] border border-white/10 bg-gradient-to-br from-[#1e2435] via-[#1a2133] to-[#101622] p-6 shadow-[0_25px_80px_-50px_rgba(9,11,18,0.8)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16)_0%,rgba(16,20,32,0.6)_58%,rgba(10,13,22,0.95)_100%)] mix-blend-screen opacity-70" />
            <div className="relative mt-8 flex min-h-[420px] flex-col justify-end">
              <div className="relative mx-auto w-full max-w-xl">
                <div className="absolute left-1/2 top-0 h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#1f2536] blur-[60px]" />
                <div className="relative mx-auto flex flex-col items-center">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <div className="h-28 w-28 rounded-[36px] bg-[#f6d8c3] shadow-[inset_0_-8px_18px_rgba(0,0,0,0.18)]" />
                    <div className="absolute top-8 flex w-14 items-center justify-between">
                      <span className="block h-[6px] w-7 rounded-full bg-[#1f1f1f]" />
                      <span className="block h-[6px] w-7 rounded-full bg-[#1f1f1f]" />
                    </div>
                    <div className="absolute top-[68%] h-8 w-16 rounded-b-full border-b-4 border-[#232323]/60 bg-[#f5ad9a]" />
                    <div className="absolute -top-5 h-12 w-32 rounded-t-full bg-[#1b1f2e] shadow-[0_24px_34px_rgba(0,0,0,0.45)]" />
                  </div>
                  <div className="relative mt-2 h-40 w-40 rounded-[48px] bg-[#2c3f6e] shadow-[0_20px_30px_rgba(12,17,27,0.6)]">
                    <div className="absolute -left-10 top-10 h-4 w-16 rounded-full bg-[#f6d8c3]" />
                    <div className="absolute -right-10 top-10 h-4 w-16 rounded-full bg-[#f6d8c3]" />
                    <div className="absolute inset-x-8 bottom-4 h-6 rounded-full bg-[#1b253d]" />
                  </div>
                  <div className="relative mt-[-36px] h-36 w-full rounded-[28px] bg-[#3d2f23] shadow-[0_22px_35px_rgba(9,7,4,0.45)]">
                    <div className="absolute -top-8 left-8 w-36 rotate-6 rounded-xl bg-[#fef3c7] px-4 py-3 text-sm font-medium text-[#6b3c11] shadow-[0_18px_30px_rgba(32,21,6,0.35)]">
                      <span className="text-xs uppercase tracking-[0.28em] text-[#b45309]">
                        invoices
                      </span>
                      <p className="mt-1 leading-tight text-[#4b250a]">
                        Brake pads × 18?
                      </p>
                    </div>
                    <div className="absolute -top-16 right-6 w-32 -rotate-12 rounded-xl bg-[#fee2e2] px-3 py-2 text-sm font-semibold text-[#991b1b] shadow-[0_16px_26px_rgba(73,0,0,0.35)]">
                      <span className="text-xs uppercase text-[#b91c1c]">
                        returns
                      </span>
                      <p className="mt-[2px] text-[#6f1313]">Clutches -2</p>
                    </div>
                    <div className="absolute -left-4 bottom-8 w-32 -rotate-[18deg] rounded-xl bg-[#dbeafe] px-4 py-3 text-sm font-semibold text-[#1d4ed8] shadow-[0_16px_30px_rgba(19,50,110,0.3)]">
                      <span className="text-xs uppercase tracking-[0.3em] text-[#2563eb]">
                        orders
                      </span>
                      <p className="mt-[2px] text-[#1d4ed8]/90">Filters +12</p>
                    </div>
                    <div className="absolute inset-x-6 bottom-3 flex items-center justify-between rounded-2xl bg-[#131821] px-5 py-4 shadow-[inset_0_6px_14px_rgba(255,255,255,0.05)]">
                      <div className="grid gap-1">
                        <span className="text-xs uppercase tracking-[0.4em] text-white/60">
                          ledger
                        </span>
                        <span className="text-lg font-semibold text-white">
                          Unbalanced
                        </span>
                      </div>
                      <div className="flex h-14 w-28 items-center justify-end rounded-xl bg-[#0f1625] px-4 text-right text-lg font-black text-[#fb923c] shadow-[inset_0_0_14px_rgba(255,255,255,0.07)]">
                        0.00
                      </div>
                    </div>
                    <div className="absolute right-3 bottom-20 grid h-14 w-24 place-content-center rounded-3xl bg-[#0f172a] shadow-[0_12px_24px_rgba(8,12,24,0.72)]">
                      <span className="text-2xl">🧮</span>
                    </div>
                    <div className="absolute left-1/2 bottom-[72px] h-14 w-14 -translate-x-1/2 rounded-full border-4 border-[#fde68a] bg-[#fde68a] text-2xl shadow-[0_12px_30px_rgba(253,230,138,0.38)]">
                      🛠️
                    </div>
                    <div className="absolute left-6 bottom-20 flex h-14 w-28 rotate-3 items-center justify-center rounded-xl bg-[#111827] text-2xl shadow-[0_16px_24px_rgba(8,10,18,0.55)]">
                      📞
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a]/80 via-[#0b1120]/95 to-transparent p-5">
                <p className="text-2xl font-semibold leading-snug text-white/95">
                  “Every evening… the same question — ‘Aaj ka hisaab kidhar gaya?’ 😩”
                </p>
              </div>
            </div>
          </section>
          <aside className="flex flex-col justify-center gap-7 px-2 py-4">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#fb923c]">
                Manual inventory blues
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white/95">
                The cluttered counter tells the story of every small autoparts shop.
              </h1>
            </div>
            <p className="text-base leading-relaxed text-white/70">
              Receipts, rough calculations, endless phone calls—by the time the shutter rolls down,
              the stock numbers still refuse to add up. The frustration is real and the night is
              already gone.
            </p>
            <div className="grid gap-4 text-white/75">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_18px_32px_-28px_rgba(15,23,42,1)]">
                <span className="mt-1 text-lg text-[#fbbf24]">✏️</span>
                <p>
                  Ledger columns get crossed out, rewritten, and still leave the last line blank.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_18px_32px_-28px_rgba(15,23,42,1)]">
                <span className="mt-1 text-lg text-[#22d3ee]">🧾</span>
                <p>
                  Invoices stack up faster than the calculator can crunch, and one missing slip
                  wrecks the balance.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_18px_32px_-28px_rgba(15,23,42,1)]">
                <span className="mt-1 text-lg text-[#f97316]">⏰</span>
                <p>
                  Closing time turns into another late-night audit—again—because the numbers never
                  quite settle.
                </p>
              </div>
            </div>
          </aside>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-white/5 bg-white/[0.02] px-8 py-6 text-sm text-white/60 shadow-[0_18px_42px_-32px_rgba(12,16,28,1)]">
          <div className="font-semibold uppercase tracking-[0.3em] text-[#22d3ee]">
            Tomorrow needs better tools.
          </div>
          <div className="text-white/70">
            Tonight&apos;s chaos is the clearest sign that manual stock math has reached its limit.
          </div>
        </footer>
      </div>
    </main>
  );
}
