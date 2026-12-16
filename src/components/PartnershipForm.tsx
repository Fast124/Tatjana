import {useState, type FormEvent} from 'react';
import {CheckCircle2, Mail} from 'lucide-react';
import {CREATOR_PROFILE} from '../data/ebookData';

export function PartnershipForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('UGC & Brand Collaborations');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !message.trim()) {
      setError('Please include your name or brand and a brief summary of your inquiry.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="partnerships" className="border-t border-[#141413]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-mono uppercase tracking-wider text-[#141413]/60">
            PR · Partnerships · Inquiries
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413] text-balance">
            Brand collaborations &amp; UGC production.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#141413]/75">
            Available for activewear, nutrition, beauty, and lifestyle campaigns filmed on location in Serbia and at {CREATOR_PROFILE.gymHandle}. Direct inquiries receive a media kit and rate card within 24 hours.
          </p>

          <div className="border-t border-[#141413]/10 pt-5 space-y-2 text-sm text-[#141413]/80">
            <div className="flex justify-between py-1">
              <span className="text-[#141413]/60">PR &amp; Partnerships</span>
              <a
                href={`mailto:${CREATOR_PROFILE.prEmail}`}
                className="font-mono font-medium text-[#141413] hover:text-[#C8381B] transition-colors"
              >
                {CREATOR_PROFILE.prEmail}
              </a>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#141413]/60">Instagram</span>
              <span className="font-mono font-medium">{CREATOR_PROFILE.handle}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#141413]/60">Threads</span>
              <span className="font-mono font-medium">{CREATOR_PROFILE.handle}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#141413]/60">Training Base</span>
              <span className="font-mono font-medium">{CREATOR_PROFILE.gymHandle} · {CREATOR_PROFILE.location}</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={`mailto:${CREATOR_PROFILE.prEmail}?subject=${encodeURIComponent('PR & Partnership Inquiry — Tatjana')}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C8381B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#AE2F15] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email PR Desk · {CREATOR_PROFILE.prEmail}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-xl border border-[#141413]/12 bg-white p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-700 font-semibold text-sm">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>Inquiry Prepared for {CREATOR_PROFILE.prEmail}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#141413]">
                Thank you, {name}.
              </h3>
              <p className="text-sm text-[#141413]/75 leading-relaxed">
                Your <strong>{category}</strong> request is ready. Tatjana’s PR desk responds via{' '}
                <span className="font-mono">{CREATOR_PROFILE.prEmail}</span> to{' '}
                <span className="font-mono">{email}</span> with availability and collaboration rates.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${CREATOR_PROFILE.prEmail}?subject=${encodeURIComponent(`[${category}] Inquiry from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\nFocus: ${category}\n\n${message}`)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C8381B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE2F15] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Email App ({CREATOR_PROFILE.prEmail})</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="rounded-lg border border-[#141413]/20 px-4 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#F7F6F3] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[#141413]/12 bg-white p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="partner-name"
                    className="block text-xs font-semibold text-[#141413] mb-1.5"
                  >
                    Name / Brand
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Brand or Agency Name"
                    className="w-full rounded-lg border border-[#141413]/15 bg-[#F7F6F3]/60 px-3.5 py-2.5 text-sm focus:border-[#C8381B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-email"
                    className="block text-xs font-semibold text-[#141413] mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="pr@brand.com"
                    className="w-full rounded-lg border border-[#141413]/15 bg-[#F7F6F3]/60 px-3.5 py-2.5 text-sm focus:border-[#C8381B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="partner-category"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  Collaboration Focus
                </label>
                <select
                  id="partner-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-[#141413]/15 bg-[#F7F6F3]/60 px-3.5 py-2.5 text-sm focus:border-[#C8381B] focus:bg-white focus:outline-none"
                >
                  {CREATOR_PROFILE.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  <option value="1:1 Custom Coaching Inquiry">1:1 Custom Coaching Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="partner-message"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  Campaign Brief or Question
                </label>
                <textarea
                  id="partner-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share deliverables, timeline, or product details..."
                  className="w-full rounded-lg border border-[#141413]/15 bg-[#F7F6F3]/60 px-3.5 py-2.5 text-sm focus:border-[#C8381B] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#C8381B]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#141413] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2a2a28] transition-colors cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Partnership Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
