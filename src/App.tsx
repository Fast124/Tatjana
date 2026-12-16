import {useState} from 'react';
import {ArrowRight, BookOpen} from 'lucide-react';
import {ChapterExplorer} from './components/ChapterExplorer';
import {CreatorAndWhopSection} from './components/CreatorAndWhopSection';
import {EbookCover} from './components/EbookCover';
import {Header} from './components/Header';
import {PartnershipForm} from './components/PartnershipForm';
import {WhopCheckoutDrawer} from './components/WhopCheckoutDrawer';
import {CREATOR_PROFILE, EBOOK_AUTHORS, WHOP_TIERS, type TierId} from './data/ebookData';

export default function App() {
  const [selectedTierId, setSelectedTierId] = useState<TierId>('core-ebook');
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const selectedTier =
    WHOP_TIERS.find((t) => t.id === selectedTierId) ?? WHOP_TIERS[0];

  const handleOpenCheckoutForTier = (tierId: TierId) => {
    setSelectedTierId(tierId);
    setCheckoutOpen(true);
  };

  const scrollToChapters = () => {
    const el = document.getElementById('chapters');
    el?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F6F3] text-[#141413]">
      <Header
        onOpenCheckout={() => setCheckoutOpen(true)}
        selectedTierPrice={selectedTier.price}
      />

      <main>
        {/* Section 1: Hero & Storefront Proposition */}
        <section id="ebook" className="py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
                <div className="space-y-5">
                  <p className="text-xs font-mono text-[#141413]/65">
                    <span>{CREATOR_PROFILE.handle}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{CREATOR_PROFILE.location}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>Sold on Whop</span>
                  </p>

                  <h1 className="font-display text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight text-[#141413] text-balance max-w-2xl">
                    Sculpt strength, posture, and daily confidence in 8 weeks.
                  </h1>

                  <p className="text-base sm:text-lg leading-relaxed text-[#141413]/75 max-w-xl">
                    The focused 21-page gym split, macro architecture, and wellness routine made by {EBOOK_AUTHORS}—delivered instantly through Whop.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleOpenCheckoutForTier('core-ebook')}
                      className="inline-flex items-center gap-2.5 rounded-lg bg-[#C8381B] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#AE2F15] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                    >
                      <span className="tabular-nums">Get the Ebook on Whop — $14.99</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={scrollToChapters}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#141413]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:border-[#141413] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B]"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Preview Chapters</span>
                    </button>
                  </div>

                  <p className="text-xs text-[#141413]/65">
                    Instant PDF + Mobile EPUB download via Whop ·{' '}
                    <span className="font-semibold text-[#141413]">
                      20% ongoing discount applied automatically
                    </span>{' '}
                    (no code needed · reg. <span className="line-through font-mono">$18.74</span>)
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <EbookCover onSelectPreview={scrollToChapters} />
              </div>
            </div>

            {/* Full-width 4-Column Proof Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-[#141413]/12 py-6">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#141413] tabular-nums">
                  24.4K
                </p>
                <p className="text-xs text-[#141413]/65 mt-1">
                  Instagram Followers ({CREATOR_PROFILE.handle})
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#141413] tabular-nums">
                  8 Weeks
                </p>
                <p className="text-xs text-[#141413]/65 mt-1">
                  Two-Phase Training &amp; Sculpt Program
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#141413] tabular-nums">
                  21 Pages
                </p>
                <p className="text-xs text-[#141413]/65 mt-1">
                  Training, Macros &amp; Wellness Guide
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#C8381B] tabular-nums">
                  Instant
                </p>
                <p className="text-xs text-[#141413]/65 mt-1">
                  Whop Digital Pass &amp; Community
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Inside-the-Ebook Explorer */}
        <ChapterExplorer onOpenCheckout={() => setCheckoutOpen(true)} />

        {/* Section 3: Creator Profile, Member Outcomes & Whop Editions */}
        <CreatorAndWhopSection
          selectedTierId={selectedTierId}
          onChooseTier={handleOpenCheckoutForTier}
        />

        {/* Section 4: PR, UGC & Brand Collaborations */}
        <PartnershipForm />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#141413]/12 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-xl font-bold tracking-tight text-[#141413]">
              TATJANA
            </p>
            <p className="text-xs text-[#141413]/60">
              {CREATOR_PROFILE.handle} · {CREATOR_PROFILE.gymHandle} · {CREATOR_PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#141413]/70">
            <a href="#ebook" className="hover:text-[#141413] transition-colors">
              The Ebook
            </a>
            <a href="#chapters" className="hover:text-[#141413] transition-colors">
              Inside the Guide
            </a>
            <a href="#whop-editions" className="hover:text-[#141413] transition-colors">
              Whop Editions
            </a>
            <a href="#partnerships" className="hover:text-[#141413] transition-colors">
              PR &amp; Partnerships
            </a>
          </div>

          <p className="text-xs text-[#141413]/55">
            © {new Date().getFullYear()} {EBOOK_AUTHORS}. Distributed via Whop.
          </p>
        </div>
      </footer>

      <WhopCheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        selectedTierId={selectedTierId}
        onSelectTier={setSelectedTierId}
      />
    </div>
  );
}
