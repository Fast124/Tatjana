import {ShoppingBag} from 'lucide-react';

interface HeaderProps {
  onOpenCheckout: () => void;
  selectedTierPrice: number;
}

export function Header({onOpenCheckout, selectedTierPrice}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#141413]/10 bg-[#F7F6F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8381B]"
        >
          TATJANA
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#141413]/75"
        >
          <a
            href="#ebook"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8381B]"
          >
            The Ebook
          </a>
          <a
            href="#chapters"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8381B]"
          >
            Inside the Guide
          </a>
          <a
            href="#creator"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8381B]"
          >
            Creator
          </a>
          <a
            href="#partnerships"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8381B]"
          >
            Partnerships
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCheckout}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C8381B] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#AE2F15] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Buy on Whop · ${selectedTierPrice.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
