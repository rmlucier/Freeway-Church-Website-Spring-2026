import { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';

// ─────────────────────────────────────────────────────────────────────────────
// FINISH 2026 STRONG — year-end match campaign on /giving.
//
// Update `raised` by hand as gifts come in (church family gifts only, before
// the match). The card and the hero button disappear on their own at `endsAt`
// (midnight at the end of Dec 31 in Albion = 05:00 UTC on Jan 1).
// To remove for good: delete this file and the two "YEAR-END MATCH" lines in
// src/pages/Giving.jsx.
// ─────────────────────────────────────────────────────────────────────────────
export const CAMPAIGN = {
  goal: 7400,
  raised: 500,
  matchCap: 10000,
  endsAt: '2027-01-01T05:00:00Z',
};

const GIVE_URL =
  'https://freewaychurch.churchcenter.com/giving/campaigns/26374/finish-2026-strong';

const reasons = [
  'For Jesus, who is worth it all.',
  'For a staff and Core Team who pour themselves out to this church family and community.',
  'For the next heart that walks through our doors looking for hope.',
  'For the next kid in Freeway Leadership Academy learning to follow God’s dream for them.',
  'For the next person stepping into the baptism tank — abandoning everything for God.',
];

const stats = [
  { value: '$14,762', label: 'the gap' },
  { value: '2×', label: 'every gift matched' },
  { value: 'Dec 31', label: 'deadline' },
];

// Pages are pre-rendered at build time (scripts/prerender.mjs), so the first
// render uses the build date: the pre-rendered HTML and the browser's first
// render agree, and a build made after endsAt leaves the card out entirely.
// After mount we re-check with the visitor's clock, so a cached build made
// before endsAt still hides it on time.
const BUILD_TIME =
  typeof __WONDER_BUILD_TIME__ !== 'undefined' ? new Date(__WONDER_BUILD_TIME__) : new Date();

const isLive = (now = new Date()) => now < new Date(CAMPAIGN.endsAt);

export function useYearEndMatch() {
  const [live, setLive] = useState(() => isLive(BUILD_TIME));
  useEffect(() => {
    setLive(isLive());
  }, []);
  return live;
}

const usd = (n) => `$${n.toLocaleString('en-US')}`;

export function YearEndMatchHeroButton() {
  const live = useYearEndMatch();
  if (!live) return null;
  return (
    <a href="#finish-2026" className="btn-outline">
      Finish 2026 Strong →
    </a>
  );
}

export default function YearEndMatch() {
  const live = useYearEndMatch();
  const [open, setOpen] = useState(false);
  const listId = useId();
  if (!live) return null;

  const { goal, raised, matchCap } = CAMPAIGN;
  const pct = Math.min(100, Math.max(0, (raised / goal) * 100));
  const reached = raised >= goal;
  const label = reached
    ? `Goal reached — gifts still doubled up to ${usd(matchCap)} through Dec 31.`
    : `${usd(raised)} of ${usd(goal)} given · doubled by the match`;

  return (
    <section id="finish-2026" className="py-16 md:py-24 bg-fc-black border-t border-fc-cream/10">
      <div className="container-fc">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative border border-fc-cream/10 p-6 sm:p-8 md:p-12"
        >
          <div className="absolute top-0 left-0 h-1 w-full bg-fc-gold" aria-hidden="true" />

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Copy */}
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4 text-fc-gold">Year-End Match</p>
              <h2 className="display-xl text-4xl md:text-6xl">
                Finish 2026 <span className="text-fc-gold">Strong</span>
              </h2>
              <p className="mt-6 text-lg text-fc-cream/80 leading-relaxed max-w-2xl">
                Our 2026 general fund budget is $136,343, and we’re $14,762 short. A generous
                donor will match every year-end gift, dollar for dollar, up to $10,000. Just
                $7,400 from our church family closes the gap. Pastors Roy &amp; Elissa have
                given the first $500.
              </p>
              <p className="mt-4 text-sm text-fc-cream/60 leading-relaxed max-w-2xl">
                A one-time gift above your tithe and Kingdom Builders commitment. All gifts go
                to the 2026 general fund.
              </p>
            </div>

            {/* Progress + action */}
            <div className="lg:col-span-5 flex flex-col justify-end">
              <div
                role="progressbar"
                aria-label="Year-end match giving"
                aria-valuemin={0}
                aria-valuemax={goal}
                aria-valuenow={Math.min(raised, goal)}
                aria-valuetext={label}
                className="h-3 w-full bg-fc-cream/10 overflow-hidden"
              >
                <div className="h-full bg-fc-gold" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-3 font-display uppercase tracking-widest2 text-xs text-fc-cream/70 leading-relaxed">
                {label}
              </p>

              <div className="mt-8">
                <a href={GIVE_URL} target="_blank" rel="noopener" className="btn-primary w-full sm:w-auto text-center">
                  Give to the Year-End Match
                </a>
              </div>
              <p className="mt-4 text-sm text-fc-cream/60 leading-relaxed">
                Giving by check? Drop it in the offering or mail it to the church office with
                “Year-End Match” in the memo.
              </p>
            </div>
          </div>

          {/* Stat tiles */}
          <div className="mt-12 grid sm:grid-cols-3 gap-0 border-t border-l border-fc-cream/10">
            {stats.map((s, i) => (
              <div key={s.label} className="relative p-6 md:p-8 border-r border-b border-fc-cream/10">
                <span className="font-display text-fc-cream/50 text-xs tracking-widest2 absolute top-4 right-5">
                  0{i + 1}
                </span>
                <div className="font-display font-black uppercase text-4xl md:text-5xl leading-none text-fc-cream">
                  {s.value}
                </div>
                <div className="mt-2 font-display uppercase tracking-widest2 text-xs text-fc-cream/70">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Why it matters */}
          <div className="mt-10">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={listId}
              onClick={() => setOpen((o) => !o)}
              className="group inline-flex items-center gap-2 font-display uppercase tracking-widest2 text-xs text-fc-teal hover:text-fc-gold transition-colors"
            >
              Why finishing fully funded matters
              <span
                aria-hidden="true"
                className={`transition-transform ${open ? 'rotate-90' : 'group-hover:translate-x-1'}`}
              >
                →
              </span>
            </button>
            <ul id={listId} hidden={!open} className="mt-6 space-y-3 max-w-2xl">
              {reasons.map((r) => (
                <li key={r} className="flex gap-4 text-fc-cream/80 leading-relaxed">
                  <span className="text-fc-gold font-display font-bold" aria-hidden="true">+</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
