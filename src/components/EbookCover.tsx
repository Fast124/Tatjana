import {ArrowUpRight} from 'lucide-react';

interface EbookCoverProps {
  onSelectPreview: () => void;
}

export function EbookCover({onSelectPreview}: EbookCoverProps) {
  return (
    <div className="relative flex flex-col justify-between rounded-xl border border-[#141413]/12 bg-[#141413] p-6 sm:p-8 text-[#F7F6F3] h-full min-h-[440px]">
      <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
        <div className="text-xs font-mono tracking-wide text-white/70">
          <span>EDITION 01</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>21 PAGES</span>
        </div>
        <span className="text-xs font-mono text-[#F4A18D]">WHOP DIGITAL</span>
      </div>

      <div className="my-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        <div className="sm:col-span-7 space-y-4">
          <p className="text-xs font-medium tracking-wide text-white/65">
            Tatjana X Zyvflo · @tanjica.tatjana
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-[0.95] tracking-tight text-white text-balance">
            SCULPT &amp; STRENGTH BLUEPRINT
          </h2>
          <p className="text-sm leading-relaxed text-white/75 max-w-sm">
            8-Week Two-Phase Training System, Posterior Chain Mechanics, High-Protein Nutrition &amp; Daily Wellness Discipline.
          </p>
        </div>

        <div className="sm:col-span-5 flex justify-end">
          <div className="relative w-full max-w-[200px] aspect-[3/4] overflow-hidden rounded-lg border border-white/15 bg-[#222220]">
            <img
              src="/assets/aistudio/Screenshot_20261216_105127_com.instagram.android_b501e670.jpg"
              alt="Tatjana creator profile preview from @tanjica.tatjana"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-3 bottom-3">
              <p className="font-mono text-[11px] text-white/80 tabular-nums">
                24.4K Community
              </p>
              <p className="text-xs font-semibold text-white">
                @ghetto_gym_bor
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
        <div className="flex items-center gap-3 text-xs text-white/70 font-mono tabular-nums">
          <span>PDF + EPUB</span>
          <span aria-hidden="true">/</span>
          <span>2 PHASES</span>
          <span aria-hidden="true">/</span>
          <span>8 WEEKS</span>
        </div>
        <button
          type="button"
          onClick={onSelectPreview}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#F4A18D] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B]"
        >
          <span>Inspect Chapters</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
