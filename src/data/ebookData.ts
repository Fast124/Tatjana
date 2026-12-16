export type TierId = 'core-ebook' | 'vip-club';

export interface WhopTier {
  id: TierId;
  code: string;
  name: string;
  subtitle: string;
  originalPrice: number;
  price: number;
  billing: string;
  whopProductSlug: string;
  deliverables: string[];
  ctaLabel: string;
  featured?: boolean;
}

export const EBOOK_AUTHORS = 'Tatjana X Zyvflo';
export const ONGOING_DISCOUNT_RATE = 0.2;

export interface ExerciseRow {
  exercise: string;
  sets: string;
  reps: string;
  rest: string;
  cue: string;
}

export interface TrainingDay {
  id: string;
  label: string;
  focus: string;
  duration: string;
  exercises: ExerciseRow[];
}

export interface FormCueItem {
  movement: string;
  target: string;
  commonMistake: string;
  tatjanaFix: string;
}

export interface Testimonial {
  name: string;
  location: string;
  program: string;
  quote: string;
  outcome: string;
}

export const CREATOR_PROFILE = {
  handle: '@tanjica.tatjana',
  displayName: 'Tatjana',
  location: 'Bor, Serbia',
  gymHandle: '@ghetto_gym_bor',
  prEmail: 'Ghettotanjica@gmail.com',
  followers: '24.4K',
  posts: '268',
  following: '676',
  categories: [
    'Fitness & Wellness',
    'Beauty & Fashion',
    'Lifestyle & Daily Moments',
    'UGC & Brand Collaborations',
  ],
  screenshotPath:
    '/assets/aistudio/Screenshot_20261216_105127_com.instagram.android_b501e670.jpg',
};

export const WHOP_TIERS: WhopTier[] = [
  {
    id: 'core-ebook',
    code: '01',
    name: 'Sculpt & Strength Ebook',
    subtitle: '21-page digital guide by Tatjana X Zyvflo (PDF + EPUB)',
    originalPrice: 18.74,
    price: 14.99,
    billing: '20% ongoing discount applied · No code needed · Instant Whop delivery',
    whopProductSlug: 'whop.com/tatjana/sculpt-strength-ebook',
    deliverables: [
      '21-page focused training & nutrition blueprint by Tatjana X Zyvflo',
      '8-week, two-phase training structure for glute shape & posture',
      'Macro & high-protein Mediterranean-inspired meal framework',
      'Exercise tempo, progressive overload log & rest timers',
      'Daily wellness, hydration & beauty recovery checklist',
    ],
    ctaLabel: 'Get Ebook on Whop — $14.99',
  },
  {
    id: 'vip-club',
    code: '02',
    name: 'Ebook + Whop Training Club',
    subtitle: '21-page guide plus private community & video cues',
    originalPrice: 37.49,
    price: 29.99,
    billing: '20% ongoing discount applied · No code needed · Full Whop Hub',
    whopProductSlug: 'whop.com/tatjana/vip-training-club',
    deliverables: [
      'Everything inside the 21-page Tatjana X Zyvflo Ebook',
      'Private Whop member feed with @ghetto_gym_bor form clips',
      'Direct weekly Q&A threads with Tatjana on form & macros',
      'Downloadable spreadsheet tracker for 8-week PR logging',
      'Priority early access to seasonal wardrobe & fitness drops',
    ],
    ctaLabel: 'Join Whop Club — $29.99',
    featured: true,
  },
];

export const TRAINING_SPLIT: TrainingDay[] = [
  {
    id: 'day-1',
    label: 'Day 01',
    focus: 'Glutes & Posterior Chain',
    duration: '55 min',
    exercises: [
      {
        exercise: 'Barbell Hip Thrust (Pause Top)',
        sets: '4',
        reps: '8–10',
        rest: '120s',
        cue: '2-second isometric squeeze, chin tucked, ribs stacked over pelvis.',
      },
      {
        exercise: 'Dumbbell Romanian Deadlift',
        sets: '4',
        reps: '10–12',
        rest: '90s',
        cue: 'Soft knee bend, push hips back until hamstrings reach full tension.',
      },
      {
        exercise: '45° Back Extension (Glute Bias)',
        sets: '3',
        reps: '12–15',
        rest: '75s',
        cue: 'Round upper spine slightly, drive heels into pad to isolate glute max.',
      },
      {
        exercise: 'Seated Hip Abduction (Lean Forward)',
        sets: '3',
        reps: '15–20',
        rest: '60s',
        cue: 'Controlled 3-second eccentric return; avoid bouncing off the stack.',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 02',
    focus: 'Back, Shoulders & Waistline Taper',
    duration: '50 min',
    exercises: [
      {
        exercise: 'Wide-Grip Lat Pulldown',
        sets: '4',
        reps: '10–12',
        rest: '90s',
        cue: 'Lead with elbows toward hips, keep chest tall without swinging.',
      },
      {
        exercise: 'Single-Arm Dumbbell Row',
        sets: '3',
        reps: '10 / side',
        rest: '75s',
        cue: 'Pull back toward hip pocket for full lower-lat engagement.',
      },
      {
        exercise: 'Cable Lateral Raise (Behind Back)',
        sets: '4',
        reps: '12–15',
        rest: '60s',
        cue: 'Sweep hands outward toward the walls to cap the medial delt.',
      },
      {
        exercise: 'Face Pulls with Rope',
        sets: '3',
        reps: '15',
        rest: '60s',
        cue: 'External rotation at forehead height for clean upper-back posture.',
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 03',
    focus: 'Active Recovery, Core & Steps',
    duration: '35 min',
    exercises: [
      {
        exercise: 'Incline Treadmill Walk (10–12% Grade)',
        sets: '1',
        reps: '25 min',
        rest: '—',
        cue: 'Keep heart rate in Zone 2 (125–138 bpm) without holding handrails.',
      },
      {
        exercise: 'Hanging Knee Raise (Controlled)',
        sets: '3',
        reps: '12',
        rest: '60s',
        cue: 'Curl pelvis upward to engage lower abs rather than swinging legs.',
      },
      {
        exercise: 'Dead Bug Breathing Drill',
        sets: '3',
        reps: '10 / side',
        rest: '45s',
        cue: 'Exhale fully to pin lower back flat against the mat.',
      },
    ],
  },
  {
    id: 'day-4',
    label: 'Day 04',
    focus: 'Quads, Glutes & Unilateral Power',
    duration: '55 min',
    exercises: [
      {
        exercise: 'Bulgarian Split Squat (Glute Stride)',
        sets: '4',
        reps: '8–10 / side',
        rest: '90s',
        cue: 'Slight forward torso lean, track knee straight over second toe.',
      },
      {
        exercise: 'Leg Press (High & Shoulder-Width)',
        sets: '4',
        reps: '12',
        rest: '90s',
        cue: 'Full depth without lower back lifting off the pad.',
      },
      {
        exercise: 'Cable Glute Kickback (Cuff)',
        sets: '3',
        reps: '15 / side',
        rest: '60s',
        cue: '30-degree angle backward; keep pelvis square to the cable stack.',
      },
      {
        exercise: 'Standing Calf Raise (Slow Tempo)',
        sets: '3',
        reps: '15',
        rest: '60s',
        cue: '2-second pause at bottom stretch to prevent Achilles bounce.',
      },
    ],
  },
  {
    id: 'day-5',
    label: 'Day 05',
    focus: 'Upper Sculpt & Conditioning',
    duration: '45 min',
    exercises: [
      {
        exercise: 'Incline Dumbbell Chest Press',
        sets: '3',
        reps: '10–12',
        rest: '90s',
        cue: '45-degree elbow angle; lower dumbbells to upper chest with control.',
      },
      {
        exercise: 'Seated Cable Row (Neutral Grip)',
        sets: '3',
        reps: '12',
        rest: '75s',
        cue: 'Pause 1 second at sternum, let shoulder blades protract smoothly.',
      },
      {
        exercise: 'Overhead Rope Triceps Extension',
        sets: '3',
        reps: '12–15',
        rest: '60s',
        cue: 'Keep upper arms pinned beside ears for full long-head stretch.',
      },
      {
        exercise: 'Hammer Curls + Stairmaster Finisher',
        sets: '3 + 1',
        reps: '12 + 12 min',
        rest: '60s',
        cue: 'Steady rhythm without hip swing, followed by 12 min moderate climb.',
      },
    ],
  },
];

export const BIOMECHANICS_CUES: FormCueItem[] = [
  {
    movement: 'Barbell Hip Thrust',
    target: 'Upper & Mid Glute Max',
    commonMistake: 'Flaring ribs at lockout and arching the lumbar spine for extra height.',
    tatjanaFix: 'Look straight ahead at a fixed point, tuck ribs down, and stop when hips reach full horizontal line.',
  },
  {
    movement: 'Romanian Deadlift (RDL)',
    target: 'Hamstrings & Glute-Ham Tie-In',
    commonMistake: 'Squatting the knees forward or letting dumbbells drift away from the shins.',
    tatjanaFix: 'Keep weights grazing your thighs and stop the descent the instant your hips stop moving backward.',
  },
  {
    movement: 'Bulgarian Split Squat',
    target: 'Glute Medius & Quad Stability',
    commonMistake: 'Placing the back foot too high or standing too upright when targeting glutes.',
    tatjanaFix: 'Use a lower roller (shin height), hinge 15 degrees at the hip, and drive through the whole front foot.',
  },
  {
    movement: 'Cable Lat Pulldown',
    target: 'Lat Width & Upper Posture',
    commonMistake: 'Pulling with biceps and leaning back 45 degrees to force heavy weight down.',
    tatjanaFix: 'Drop the load 15%, depress shoulders before bending elbows, and pull bar cleanly to upper chest.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Milica Petrović',
    location: 'Belgrade, Serbia',
    program: 'Sculpt & Strength Ebook · Week 7',
    quote:
      'Before this guide I was jumping between random machine circuits every week with no structure. Following Tatjana’s two-phase plan and tempo notes added 25 kg to my hip thrust while my waist leaned out.',
    outcome: '+25 kg Hip Thrust in 7 Weeks',
  },
  {
    name: 'Elena Kovačević',
    location: 'Novi Sad, Serbia',
    program: 'Ebook + Whop Training Club · Week 8',
    quote:
      'The macro framework finally made protein effortless without cutting out normal family meals. Having the Whop form clips right on my phone between sets kept my RDL form locked in.',
    outcome: '8 Weeks Consistent · -4.5 cm Waist',
  },
  {
    name: 'Sofija Nikolić',
    location: 'Bor, Serbia',
    program: 'Sculpt & Strength Ebook · Week 8',
    quote:
      'I used to avoid free weights at the gym because I felt unsure about setup. Chapter 03 broke down every bench height and foot stance clearly so I walk in with a plan every morning.',
    outcome: '5 Days/Week Adherence · +15 kg Split Squat',
  },
];
