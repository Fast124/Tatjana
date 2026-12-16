import {useMemo, useState} from 'react';
import {BIOMECHANICS_CUES, TRAINING_SPLIT} from '../data/ebookData';

type ChapterKey = 'split' | 'macros' | 'biomechanics' | 'lifestyle';
type GoalType = 'sculpt' | 'recomp' | 'strength';

interface ChapterExplorerProps {
  onOpenCheckout: () => void;
}

export function ChapterExplorer({onOpenCheckout}: ChapterExplorerProps) {
  const [activeChapter, setActiveChapter] = useState<ChapterKey>('split');
  const [activePhase, setActivePhase] = useState<'phase-1' | 'phase-2'>('phase-1');
  const [activeDayId, setActiveDayId] = useState<string>(TRAINING_SPLIT[0].id);

  // Interactive macro estimator state (Chapter 02)
  const [weightKg, setWeightKg] = useState<number>(62);
  const [trainingDays, setTrainingDays] = useState<number>(5);
  const [goal, setGoal] = useState<GoalType>('sculpt');

  const activeDay = useMemo(
    () => TRAINING_SPLIT.find((d) => d.id === activeDayId) ?? TRAINING_SPLIT[0],
    [activeDayId],
  );

  const macroPlan = useMemo(() => {
    const safeWeight = Math.min(140, Math.max(40, weightKg || 60));
    const activityFactor = 1.38 + (trainingDays - 3) * 0.06;
    const maintenance = Math.round(safeWeight * 22 * activityFactor);

    let calories = maintenance;
    let proteinPerKg = 2.0;
    if (goal === 'sculpt') {
      calories = maintenance - 250;
      proteinPerKg = 2.1;
    } else if (goal === 'strength') {
      calories = maintenance + 220;
      proteinPerKg = 1.9;
    }

    const proteinG = Math.round(safeWeight * proteinPerKg);
    const fatsG = Math.round(safeWeight * 0.85);
    const remainingCalories = Math.max(300, calories - proteinG * 4 - fatsG * 9);
    const carbsG = Math.round(remainingCalories / 4);
    const waterLiters = (safeWeight * 0.04).toFixed(1);

    return {calories, proteinG, carbsG, fatsG, waterLiters};
  }, [weightKg, trainingDays, goal]);

  const chapters: {key: ChapterKey; label: string; summary: string}[] = [
    {
      key: 'split',
      label: '01. 8-Week Two-Phase Plan',
      summary: 'Two 4-week phases built for glute shape, shoulder cap, and core strength.',
    },
    {
      key: 'macros',
      label: '02. Macro Estimator',
      summary: 'High-protein nutrition math without restrictive dieting or complicated meal prep.',
    },
    {
      key: 'biomechanics',
      label: '03. Form & Tempo Cues',
      summary: 'Exact setup adjustments to fix lower-back takeover and maximize glute tension.',
    },
    {
      key: 'lifestyle',
      label: '04. Wellness & Recovery',
      summary: 'Sleep, hydration, skincare, and daily consistency habits that support training.',
    },
  ];

  const currentChapterMeta = chapters.find((c) => c.key === activeChapter) ?? chapters[0];

  return (
    <section id="chapters" className="border-t border-[#141413]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#141413]/60 mb-2">
              Inside the 21-Page Guide
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413] text-balance">
              Built for the gym floor, not a bookshelf.
            </h2>
          </div>
          <p className="text-sm text-[#141413]/70 max-w-sm">
            Preview four core chapters directly below before downloading the complete edition on Whop.
          </p>
        </div>

        {/* Chapter Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Ebook chapters"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 rounded-xl border border-[#141413]/10 bg-white p-1.5 mb-8"
        >
          {chapters.map((chapter) => {
            const isSelected = activeChapter === chapter.key;
            return (
              <button
                key={chapter.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveChapter(chapter.key)}
                className={`rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B] ${
                  isSelected
                    ? 'bg-[#141413] text-white'
                    : 'text-[#141413]/70 hover:bg-[#F7F6F3] hover:text-[#141413]'
                }`}
              >
                {chapter.label}
              </button>
            );
          })}
        </div>

        {/* Chapter Content Surface */}
        <div className="rounded-xl border border-[#141413]/12 bg-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#141413]/10 pb-6 mb-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141413]">
                {currentChapterMeta.label}
              </h3>
              <p className="text-sm text-[#141413]/70 mt-1">
                {currentChapterMeta.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCheckout}
              className="rounded-lg border border-[#141413]/20 px-4 py-2 text-xs font-semibold text-[#141413] hover:border-[#141413] hover:bg-[#F7F6F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B]"
            >
              Unlock Full 8-Week Log
            </button>
          </div>

          {activeChapter === 'split' && (
            <div>
              <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg bg-[#F7F6F3] p-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActivePhase('phase-1')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activePhase === 'phase-1'
                        ? 'bg-[#141413] text-white'
                        : 'text-[#141413]/70 hover:text-[#141413]'
                    }`}
                  >
                    Phase 01 · Weeks 1–4
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePhase('phase-2')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activePhase === 'phase-2'
                        ? 'bg-[#141413] text-white'
                        : 'text-[#141413]/70 hover:text-[#141413]'
                    }`}
                  >
                    Phase 02 · Weeks 5–8
                  </button>
                </div>
                <p className="text-xs text-[#141413]/75">
                  {activePhase === 'phase-1'
                    ? 'Foundation & Tempo Control · 3-1-1 eccentrics, form mastery (RPE 7–8)'
                    : 'Strength & Sculpt Peak · Heavier top sets, pause finishers (RPE 8.5–9)'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-6">
                {TRAINING_SPLIT.map((day) => {
                  const selected = day.id === activeDay.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => setActiveDayId(day.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B] ${
                        selected
                          ? 'bg-[#C8381B] text-white'
                          : 'bg-[#F7F6F3] text-[#141413]/75 hover:text-[#141413]'
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
                <span className="ml-auto text-xs font-mono text-[#141413]/65 tabular-nums">
                  {activeDay.focus} · {activeDay.duration}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#141413]/10 text-xs font-mono text-[#141413]/60">
                      <th className="py-3 pr-4 font-medium">Exercise</th>
                      <th className="py-3 px-4 font-medium">Sets</th>
                      <th className="py-3 px-4 font-medium">Reps</th>
                      <th className="py-3 px-4 font-medium">Rest</th>
                      <th className="py-3 pl-4 font-medium">Execution Cue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/8 text-sm">
                    {activeDay.exercises.map((row) => (
                      <tr key={row.exercise}>
                        <td className="py-3.5 pr-4 font-semibold text-[#141413] whitespace-nowrap">
                          {row.exercise}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-[#141413]/85">
                          {row.sets}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-[#141413]/85 whitespace-nowrap">
                          {row.reps}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-[#141413]/65">
                          {row.rest}
                        </td>
                        <td className="py-3.5 pl-4 text-[#141413]/75 min-w-[260px]">
                          {row.cue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeChapter === 'macros' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label
                    htmlFor="macro-weight"
                    className="flex items-center justify-between text-xs font-semibold text-[#141413] mb-2"
                  >
                    <span>Current Bodyweight (kg)</span>
                    <span className="font-mono tabular-nums text-[#C8381B]">{weightKg} kg</span>
                  </label>
                  <input
                    id="macro-weight"
                    type="range"
                    min={45}
                    max={110}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-[#C8381B] cursor-pointer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="macro-days"
                    className="flex items-center justify-between text-xs font-semibold text-[#141413] mb-2"
                  >
                    <span>Weekly Gym Sessions</span>
                    <span className="font-mono tabular-nums text-[#C8381B]">{trainingDays} days / wk</span>
                  </label>
                  <input
                    id="macro-days"
                    type="range"
                    min={3}
                    max={6}
                    value={trainingDays}
                    onChange={(e) => setTrainingDays(Number(e.target.value))}
                    className="w-full accent-[#C8381B] cursor-pointer"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#141413] mb-2">
                    Primary 8-Week Objective
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        {id: 'sculpt', label: 'Lean Sculpt'},
                        {id: 'recomp', label: 'Recomp'},
                        {id: 'strength', label: 'Glute Build'},
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGoal(opt.id)}
                        className={`rounded-lg py-2.5 px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8381B] ${
                          goal === opt.id
                            ? 'bg-[#141413] text-white'
                            : 'bg-[#F7F6F3] text-[#141413]/75 hover:text-[#141413]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-lg bg-[#F7F6F3] p-4">
                  <p className="text-xs text-[#141413]/60">Daily Energy</p>
                  <p className="mt-2 font-mono text-2xl font-medium text-[#141413] tabular-nums">
                    {macroPlan.calories}
                  </p>
                  <p className="text-xs text-[#141413]/60 mt-1">kcal target</p>
                </div>
                <div className="rounded-lg bg-[#F7F6F3] p-4">
                  <p className="text-xs text-[#141413]/60">Protein</p>
                  <p className="mt-2 font-mono text-2xl font-medium text-[#C8381B] tabular-nums">
                    {macroPlan.proteinG}g
                  </p>
                  <p className="text-xs text-[#141413]/60 mt-1">lean tissue anchor</p>
                </div>
                <div className="rounded-lg bg-[#F7F6F3] p-4">
                  <p className="text-xs text-[#141413]/60">Carbohydrates</p>
                  <p className="mt-2 font-mono text-2xl font-medium text-[#141413] tabular-nums">
                    {macroPlan.carbsG}g
                  </p>
                  <p className="text-xs text-[#141413]/60 mt-1">training fuel</p>
                </div>
                <div className="rounded-lg bg-[#F7F6F3] p-4">
                  <p className="text-xs text-[#141413]/60">Healthy Fats</p>
                  <p className="mt-2 font-mono text-2xl font-medium text-[#141413] tabular-nums">
                    {macroPlan.fatsG}g
                  </p>
                  <p className="text-xs text-[#141413]/60 mt-1">hormone support</p>
                </div>

                <div className="col-span-2 sm:col-span-4 border-t border-[#141413]/10 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#141413]/75">
                  <span>
                    Recommended Daily Hydration:{' '}
                    <strong className="font-mono text-[#141413] tabular-nums">
                      {macroPlan.waterLiters} L
                    </strong>{' '}
                    with morning electrolytes
                  </span>
                  <span>Full 21-recipe Balkan &amp; Mediterranean meal plan included in Chapter 02</span>
                </div>
              </div>
            </div>
          )}

          {activeChapter === 'biomechanics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BIOMECHANICS_CUES.map((item) => (
                <div
                  key={item.movement}
                  className="rounded-lg border border-[#141413]/10 bg-[#F7F6F3]/60 p-5 space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-xl font-bold text-[#141413]">
                      {item.movement}
                    </h4>
                    <span className="text-xs font-mono text-[#C8381B]">{item.target}</span>
                  </div>
                  <div className="text-sm text-[#141413]/70">
                    <span className="font-semibold text-[#141413]">Common mistake: </span>
                    {item.commonMistake}
                  </div>
                  <div className="text-sm text-[#141413]/85 border-t border-[#141413]/10 pt-3">
                    <span className="font-semibold text-[#141413]">Tatjana’s adjustment: </span>
                    {item.tatjanaFix}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeChapter === 'lifestyle' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 border-t border-[#141413]/12 pt-4">
                <p className="font-mono text-xs text-[#C8381B]">04.A — MORNING PROTOCOL</p>
                <h4 className="font-display text-xl font-bold text-[#141413]">
                  Hydration &amp; Fasted Mobility
                </h4>
                <p className="text-sm leading-relaxed text-[#141413]/75">
                  500 ml mineralized water before coffee, 8 minutes of hip capsule openers, and 8,000+ daily steps timed outside gym hours so recovery stays effortless.
                </p>
              </div>
              <div className="space-y-2 border-t border-[#141413]/12 pt-4">
                <p className="font-mono text-xs text-[#C8381B]">04.B — BEAUTY &amp; SKIN BARRIER</p>
                <h4 className="font-display text-xl font-bold text-[#141413]">
                  Post-Gym Reset Without Breakouts
                </h4>
                <p className="text-sm leading-relaxed text-[#141413]/75">
                  Exact 3-step gym-bag skincare reset, hair-friendly protective styles for heavy lifting days, and collagen-supporting protein targets.
                </p>
              </div>
              <div className="space-y-2 border-t border-[#141413]/12 pt-4">
                <p className="font-mono text-xs text-[#C8381B]">04.C — RECOVERY CADENCE</p>
                <h4 className="font-display text-xl font-bold text-[#141413]">
                  Sleep &amp; Cycle-Aware Deloads
                </h4>
                <p className="text-sm leading-relaxed text-[#141413]/75">
                  How to adjust volume between Phase 01 and Phase 02 without losing momentum, keeping 8-week adherence realistic alongside work and daily life.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
