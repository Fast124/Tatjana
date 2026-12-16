import {useState} from 'react';
import {Check, ExternalLink} from 'lucide-react';
import {
  CREATOR_PROFILE,
  TESTIMONIALS,
  WHOP_TIERS,
  type TierId,
} from '../data/ebookData';

interface CreatorAndWhopSectionProps {
  selectedTierId: TierId;
  onChooseTier: (tierId: TierId) => void;
}

export function CreatorAndWhopSection({
  selectedTierId,
  onChooseTier,
}: CreatorAndWhopSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="creator" className="border-t border-[#141413]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 space-y-20">
        {/* Creator Profile + Verified Instagram Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#141413]/12 bg-white p-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#141413]/10 pb-4 mb-5">
              <div>
                <p className="font-mono text-xs text-[#C8381B]">
                  {CREATOR_PROFILE.handle}
                </p>
                <p className="text-xs text-[#141413]/65 mt-0.5">
                  {CREATOR_PROFILE.location} · {CREATOR_PROFILE.gymHandle}
                </p>
              </div>
              <a
                href="#partnerships"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413] hover:text-[#C8381B] transition-colors whitespace-nowrap"
              >
                <span>Inquiries</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] aspect-[720/1560] overflow-hidden rounded-xl border border-[#141413]/15 bg-[#F7F6F3]">
              {imgFailed ? (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center space-y-2">
                  <p className="font-display text-2xl font-bold text-[#141413]">
                    {CREATOR_PROFILE.displayName}
                  </p>
                  <p className="font-mono text-xs text-[#141413]/70">
                    {CREATOR_PROFILE.handle} · {CREATOR_PROFILE.followers} Followers
                  </p>
                  <p className="text-xs text-[#141413]/60">
                    {CREATOR_PROFILE.gymHandle} · {CREATOR_PROFILE.location}
                  </p>
                </div>
              ) : (
                <img
                  src={CREATOR_PROFILE.screenshotPath}
                  alt="Tatjana verified Instagram profile @tanjica.tatjana showing 24.4K followers and @ghetto_gym_bor"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>

            <div className="mt-5 grid grid-cols-3 border-t border-[#141413]/10 pt-4 text-center">
              <div>
                <p className="font-mono text-base font-semibold text-[#141413] tabular-nums">
                  {CREATOR_PROFILE.posts}
                </p>
                <p className="text-xs text-[#141413]/60">Posts</p>
              </div>
              <div>
                <p className="font-mono text-base font-semibold text-[#141413] tabular-nums">
                  {CREATOR_PROFILE.followers}
                </p>
                <p className="text-xs text-[#141413]/60">Followers</p>
              </div>
              <div>
                <p className="font-mono text-base font-semibold text-[#141413] tabular-nums">
                  {CREATOR_PROFILE.following}
                </p>
                <p className="text-xs text-[#141413]/60">Following</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-[#141413]/60">
                About the Creator · {CREATOR_PROFILE.gymHandle}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413] text-balance">
                Real training from Bor, built for everyday consistency.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#141413]/75 max-w-2xl">
                Sharing daily training sessions from {CREATOR_PROFILE.gymHandle} alongside beauty, fashion, and lifestyle routines, Tatjana distilled the exact 8-week, two-phase training and nutrition system she uses year-round into one clear Whop edition.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#141413]/70 pt-1">
                {CREATOR_PROFILE.categories.map((cat, idx) => (
                  <span key={cat} className="inline-flex items-center gap-3">
                    <span>{cat}</span>
                    {idx < CREATOR_PROFILE.categories.length - 1 && (
                      <span aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Adjacent Proof / Member Outcomes */}
            <div className="space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-[#141413]/60">
                Member Outcomes
              </p>
              <div className="grid grid-cols-1 gap-4">
                {TESTIMONIALS.map((item) => (
                  <article
                    key={item.name}
                    className="rounded-xl border border-[#141413]/10 bg-white p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-sm font-semibold text-[#141413]">
                        {item.name}
                        <span className="font-normal text-[#141413]/60">
                          {' '}
                          · {item.location}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#C8381B] tabular-nums">
                        {item.outcome}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#141413]/80">
                      “{item.quote}”
                    </p>
                    <p className="text-xs text-[#141413]/55">{item.program}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Whop Edition Purchase Tiers */}
        <div id="whop-editions" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#141413]/60 mb-2">
                Available Exclusively on Whop
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413]">
                Choose your edition.
              </h2>
            </div>
            <p className="text-sm text-[#141413]/70">
              Instant digital delivery.{' '}
              <span className="font-semibold text-[#141413]">
                20% ongoing discount applied automatically
              </span>{' '}
              — no code needed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {WHOP_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);
              const isSelected = selectedTierId === tier.id;
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 sm:p-8 transition-transform duration-150 hover:-translate-y-0.5 ${
                    isFeatured
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-[#141413]/15 bg-white text-[#141413]'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-start justify-between gap-4 border-b border-current/12 pb-5">
                      <div>
                        <p
                          className={`font-mono text-xs ${
                            isFeatured ? 'text-[#F4A18D]' : 'text-[#C8381B]'
                          }`}
                        >
                          {tier.code}. {isFeatured ? 'COMPLETE WHOP CLUB' : 'DIGITAL EBOOK'}
                        </p>
                        <h3 className="mt-1 font-display text-3xl font-bold">
                          {tier.name}
                        </h3>
                        <p
                          className={`mt-1 text-sm ${
                            isFeatured ? 'text-white/75' : 'text-[#141413]/70'
                          }`}
                        >
                          {tier.subtitle}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className={`font-mono text-xs line-through tabular-nums ${
                            isFeatured ? 'text-white/50' : 'text-[#141413]/45'
                          }`}
                        >
                          ${tier.originalPrice.toFixed(2)}
                        </p>
                        <p className="font-mono text-3xl font-semibold tabular-nums">
                          ${tier.price.toFixed(2)}
                        </p>
                        <p
                          className={`text-[11px] font-mono ${
                            isFeatured ? 'text-[#F4A18D]' : 'text-[#C8381B]'
                          }`}
                        >
                          20% OFF · USD
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-3 text-sm">
                      {tier.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check
                            className={`h-4 w-4 mt-0.5 shrink-0 ${
                              isFeatured ? 'text-[#F4A18D]' : 'text-[#C8381B]'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              isFeatured ? 'text-white/85' : 'text-[#141413]/85'
                            }
                          >
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-3 pt-5 border-t border-current/12">
                    <button
                      type="button"
                      onClick={() => onChooseTier(tier.id)}
                      className={`w-full rounded-lg px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B] ${
                        isFeatured
                          ? 'bg-[#C8381B] text-white hover:bg-[#AE2F15]'
                          : 'bg-[#141413] text-white hover:bg-[#2a2a28]'
                      }`}
                    >
                      {isSelected ? tier.ctaLabel : tier.ctaLabel}
                    </button>
                    <p
                      className={`text-center text-xs ${
                        isFeatured ? 'text-white/60' : 'text-[#141413]/55'
                      }`}
                    >
                      {tier.billing}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
