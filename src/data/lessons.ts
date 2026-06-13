import type { Lesson } from '../types';

const atomicHabitsLessons: Lesson[] = [
  {
    id: 'ah-1',
    bookId: 'atomic-habits',
    number: 1,
    title: 'The 1% Rule: Small Gains Compound',
    description:
      'Improving just 1% each day leads to being 37 times better over a year. Tiny changes seem trivial in the moment but accumulate into remarkable results over time.',
    keyTakeaway: 'Focus on getting 1% better every day — the gains compound invisibly.',
    difficulty: 'Beginner',
    tags: ['growth', 'mindset', 'compounding'],
    estimatedReadTime: 8,
  },
  {
    id: 'ah-2',
    bookId: 'atomic-habits',
    number: 2,
    title: 'Identity-Based Habits',
    description:
      'True behavior change is identity change. Instead of setting goals, focus on who you wish to become. Every action is a vote cast for the type of person you are.',
    keyTakeaway: 'Decide the type of person you want to be, then prove it with small wins.',
    difficulty: 'Intermediate',
    tags: ['identity', 'mindset', 'habits'],
    estimatedReadTime: 10,
  },
  {
    id: 'ah-3',
    bookId: 'atomic-habits',
    number: 3,
    title: 'The Habit Loop: Cue, Craving, Response, Reward',
    description:
      'Every habit follows a four-step loop. Understanding this loop gives you the power to create good habits and break bad ones by manipulating each stage.',
    keyTakeaway: 'Design your environment to make good cues obvious and bad cues invisible.',
    difficulty: 'Beginner',
    tags: ['habits', 'psychology', 'systems'],
    estimatedReadTime: 12,
  },
  {
    id: 'ah-4',
    bookId: 'atomic-habits',
    number: 4,
    title: 'Environment Design Over Willpower',
    description:
      'Willpower is unreliable. The most disciplined people are those who structure their environments to require the least discipline. Make good habits easy and bad habits hard.',
    keyTakeaway: 'Engineer your surroundings: reduce friction for good habits, increase it for bad ones.',
    difficulty: 'Beginner',
    tags: ['environment', 'systems', 'discipline'],
    estimatedReadTime: 9,
  },
  {
    id: 'ah-5',
    bookId: 'atomic-habits',
    number: 5,
    title: 'Habit Stacking',
    description:
      'Link a new habit to an existing one using the formula: "After I [current habit], I will [new habit]." This anchors new behaviors to established neural pathways.',
    keyTakeaway: 'Attach new habits to existing ones — your brain already has the groove.',
    difficulty: 'Beginner',
    tags: ['habits', 'routine', 'productivity'],
    estimatedReadTime: 7,
  },
  {
    id: 'ah-6',
    bookId: 'atomic-habits',
    number: 6,
    title: 'The Goldilocks Rule: Stay in the Zone',
    description:
      'Humans experience peak motivation when working on tasks at the edge of their ability — not too easy, not too hard. This sweet spot maintains engagement and prevents boredom.',
    keyTakeaway: 'Keep habits challenging enough to stay interesting but achievable enough to succeed.',
    difficulty: 'Intermediate',
    tags: ['motivation', 'flow', 'mastery'],
    estimatedReadTime: 11,
  },
  {
    id: 'ah-7',
    bookId: 'atomic-habits',
    number: 7,
    title: 'Never Miss Twice',
    description:
      'Missing a habit once is an accident; missing twice is the start of a new (bad) habit. The key to maintaining habits long-term is resilience, not perfection.',
    keyTakeaway: 'When you slip, immediately get back on track. Missing once is okay; never miss twice.',
    difficulty: 'Beginner',
    tags: ['resilience', 'consistency', 'habits'],
    estimatedReadTime: 6,
  },
];

const deepWorkLessons: Lesson[] = [
  {
    id: 'dw-1',
    bookId: 'deep-work',
    number: 1,
    title: 'Deep Work Is Rare and Valuable',
    description:
      'In an economy driven by distraction and shallow work, the ability to focus intensely on cognitively demanding tasks is becoming both increasingly rare and increasingly valuable.',
    keyTakeaway: 'Cultivate deep work as a competitive skill — most people won\'t bother.',
    difficulty: 'Beginner',
    tags: ['focus', 'productivity', 'economy'],
    estimatedReadTime: 8,
  },
  {
    id: 'dw-2',
    bookId: 'deep-work',
    number: 2,
    title: 'Schedule Deep Work Like Meetings',
    description:
      'Deep work doesn\'t happen by accident. You must schedule distraction-free blocks of time and protect them as if they were important client meetings — because they are.',
    keyTakeaway: 'Block 2–4 hour deep work sessions in your calendar and treat them as non-negotiable.',
    difficulty: 'Beginner',
    tags: ['scheduling', 'focus', 'time-management'],
    estimatedReadTime: 9,
  },
  {
    id: 'dw-3',
    bookId: 'deep-work',
    number: 3,
    title: 'Embrace Boredom to Strengthen Focus',
    description:
      'If you seek distraction whenever bored, your brain trains itself to crave stimulation. Regularly practicing boredom — resisting the urge to check your phone — builds focus capacity.',
    keyTakeaway: 'Resist filling every idle moment with your phone. Let your mind wander to build attention muscle.',
    difficulty: 'Intermediate',
    tags: ['focus', 'mindfulness', 'discipline'],
    estimatedReadTime: 10,
  },
  {
    id: 'dw-4',
    bookId: 'deep-work',
    number: 4,
    title: 'Quit Social Media (or Be Intentional)',
    description:
      'Apply a craftsman approach to tools: only use a social media platform if its benefits substantially outweigh its harms. Most tools fragment attention without meaningful benefit.',
    keyTakeaway: 'Audit your digital tools. Keep only what serves your core professional and personal goals.',
    difficulty: 'Intermediate',
    tags: ['digital-minimalism', 'social-media', 'focus'],
    estimatedReadTime: 12,
  },
  {
    id: 'dw-5',
    bookId: 'deep-work',
    number: 5,
    title: 'Drain the Shallows',
    description:
      'Ruthlessly minimize shallow work (email, meetings, admin). Plan every minute of your workday, batch shallow tasks, and set a fixed shutdown ritual to end work each day.',
    keyTakeaway: 'Budget your shallow work time — it should be minimal, batched, and firmly bounded.',
    difficulty: 'Advanced',
    tags: ['productivity', 'time-management', 'systems'],
    estimatedReadTime: 11,
  },
  {
    id: 'dw-6',
    bookId: 'deep-work',
    number: 6,
    title: 'Productive Meditation',
    description:
      'Use otherwise idle time (walking, commuting) to focus your mind on a specific professional challenge. This trains concentration and produces real cognitive work from wasted time.',
    keyTakeaway: 'During your next commute or walk, pick one hard problem and think through it with full attention.',
    difficulty: 'Intermediate',
    tags: ['meditation', 'focus', 'walking'],
    estimatedReadTime: 7,
  },
  {
    id: 'dw-7',
    bookId: 'deep-work',
    number: 7,
    title: 'Shutdown Ritual & Cognitive Recovery',
    description:
      'A strict end-of-day shutdown routine (review tasks, close loops, say "shutdown complete") signals to your brain that work is done, allowing genuine rest and recovery.',
    keyTakeaway: 'End each workday with a deliberate shutdown ritual so your evenings are truly restorative.',
    difficulty: 'Beginner',
    tags: ['recovery', 'routine', 'balance'],
    estimatedReadTime: 6,
  },
];

const leanStartupLessons: Lesson[] = [
  {
    id: 'ls-1',
    bookId: 'lean-startup',
    number: 1,
    title: 'Build–Measure–Learn Feedback Loop',
    description:
      'The core loop of the Lean Startup: build a minimal product, measure how customers respond, learn whether to pivot or persevere. Speed through this loop is the ultimate competitive advantage.',
    keyTakeaway: 'Shorten your Build-Measure-Learn cycle as aggressively as possible.',
    difficulty: 'Beginner',
    tags: ['lean', 'product', 'iteration'],
    estimatedReadTime: 9,
  },
  {
    id: 'ls-2',
    bookId: 'lean-startup',
    number: 2,
    title: 'Validated Learning Over Assumptions',
    description:
      'Every startup activity should be oriented toward reducing uncertainty. Use experiments and real customer data rather than opinions or business plans to validate assumptions.',
    keyTakeaway: 'Treat every feature or business decision as a hypothesis to be tested, not an answer.',
    difficulty: 'Intermediate',
    tags: ['validation', 'experimentation', 'lean'],
    estimatedReadTime: 10,
  },
  {
    id: 'ls-3',
    bookId: 'lean-startup',
    number: 3,
    title: 'Minimum Viable Product (MVP)',
    description:
      'An MVP is the minimum version of a product that enables a full Build-Measure-Learn loop. It is not a stripped-down product — it is a learning vehicle that minimizes wasted effort.',
    keyTakeaway: 'Launch the simplest thing that lets you learn — not the simplest thing you can build.',
    difficulty: 'Beginner',
    tags: ['mvp', 'product', 'lean'],
    estimatedReadTime: 11,
  },
  {
    id: 'ls-4',
    bookId: 'lean-startup',
    number: 4,
    title: 'Pivot or Persevere',
    description:
      'A pivot is a structured course correction designed to test a new fundamental hypothesis about the product or strategy. Knowing when to pivot — and when to stay the course — is crucial.',
    keyTakeaway: 'Set a pivot trigger date at launch: review metrics, then deliberately choose to pivot or persevere.',
    difficulty: 'Advanced',
    tags: ['pivot', 'strategy', 'decision-making'],
    estimatedReadTime: 13,
  },
  {
    id: 'ls-5',
    bookId: 'lean-startup',
    number: 5,
    title: 'Innovation Accounting',
    description:
      'Replace vanity metrics (total users, page views) with actionable metrics that directly measure progress toward validated learning and business growth.',
    keyTakeaway: 'Define your 3 key metrics before launch. If they don\'t improve, something must change.',
    difficulty: 'Advanced',
    tags: ['metrics', 'accounting', 'data'],
    estimatedReadTime: 12,
  },
  {
    id: 'ls-6',
    bookId: 'lean-startup',
    number: 6,
    title: 'Continuous Deployment & Small Batches',
    description:
      'Working in small batches — releasing frequently — reduces risk, speeds up feedback, and makes individual errors easier to detect and fix before they snowball.',
    keyTakeaway: 'Deploy and release in the smallest increments that are meaningful. Avoid big-bang releases.',
    difficulty: 'Intermediate',
    tags: ['deployment', 'agile', 'engineering'],
    estimatedReadTime: 9,
  },
  {
    id: 'ls-7',
    bookId: 'lean-startup',
    number: 7,
    title: 'The Five Whys for Root Cause Analysis',
    description:
      'When a problem occurs, ask "why?" five times to trace the root cause. Most surface-level problems are symptoms of deeper systemic issues that must be fixed at the root.',
    keyTakeaway: 'Never fix just the symptom. Apply Five Whys to every significant failure.',
    difficulty: 'Intermediate',
    tags: ['root-cause', 'problem-solving', 'systems'],
    estimatedReadTime: 8,
  },
];

const thinkGrowRichLessons: Lesson[] = [
  {
    id: 'tgr-1',
    bookId: 'think-grow-rich',
    number: 1,
    title: 'Definiteness of Purpose',
    description:
      'Every achievement begins with a definite, burning desire — a clear goal with a specific plan and a deadline. Vague wishes produce vague results; burning desire produces action.',
    keyTakeaway: 'Write down your chief definite aim with a specific number, plan, and deadline. Read it twice daily.',
    difficulty: 'Beginner',
    tags: ['goals', 'purpose', 'desire'],
    estimatedReadTime: 8,
  },
  {
    id: 'tgr-2',
    bookId: 'think-grow-rich',
    number: 2,
    title: 'Faith: Visualize and Believe',
    description:
      'Faith is a state of mind induced by affirmation and visualization. Repeatedly affirming your goals convinces your subconscious that success is already achieved, driving aligned behavior.',
    keyTakeaway: 'Practice daily visualization of your achieved goal — engage all five senses for 5 minutes.',
    difficulty: 'Intermediate',
    tags: ['faith', 'visualization', 'mindset'],
    estimatedReadTime: 9,
  },
  {
    id: 'tgr-3',
    bookId: 'think-grow-rich',
    number: 3,
    title: 'Specialized Knowledge',
    description:
      'General education is less valuable than specialized, organized knowledge applied toward a definite purpose. The world pays for the application of knowledge, not knowledge itself.',
    keyTakeaway: 'Identify the specific expertise you need for your goal and create a deliberate learning plan for it.',
    difficulty: 'Intermediate',
    tags: ['knowledge', 'mastery', 'expertise'],
    estimatedReadTime: 10,
  },
  {
    id: 'tgr-4',
    bookId: 'think-grow-rich',
    number: 4,
    title: 'The Mastermind Alliance',
    description:
      'A Mastermind is two or more people working in harmony toward a definite purpose. This alliance creates a third, invisible mind — greater than the sum of its parts — that generates power and ideas.',
    keyTakeaway: 'Assemble a mastermind group of 3–5 trusted people and meet regularly to exchange ideas and accountability.',
    difficulty: 'Beginner',
    tags: ['networking', 'collaboration', 'mastermind'],
    estimatedReadTime: 7,
  },
  {
    id: 'tgr-5',
    bookId: 'think-grow-rich',
    number: 5,
    title: 'Organized Planning',
    description:
      'Transform desire into action through a clear, written plan with deadlines. A plan with action beats no plan. Intelligent persistence through failures refines the plan until it works.',
    keyTakeaway: 'Write a 90-day plan for your main goal with weekly milestones and daily actions.',
    difficulty: 'Beginner',
    tags: ['planning', 'execution', 'goals'],
    estimatedReadTime: 11,
  },
  {
    id: 'tgr-6',
    bookId: 'think-grow-rich',
    number: 6,
    title: 'Decision: The Mastery of Procrastination',
    description:
      'Successful people make decisions promptly and change them slowly. Unsuccessful people make decisions slowly and change them quickly. Procrastination is the enemy of success.',
    keyTakeaway: 'Practice making one decision per day that you\'ve been avoiding. Bias toward action over analysis.',
    difficulty: 'Intermediate',
    tags: ['decision-making', 'procrastination', 'leadership'],
    estimatedReadTime: 9,
  },
  {
    id: 'tgr-7',
    bookId: 'think-grow-rich',
    number: 7,
    title: 'Persistence: The Sustained Effort',
    description:
      'Persistence is the direct result of habit, fueled by definiteness of purpose. Most people give up at the first sign of opposition. Persistence separates those who succeed from those who fail.',
    keyTakeaway: 'When you face your next obstacle, deliberately choose to persist for one more week before reassessing.',
    difficulty: 'Intermediate',
    tags: ['persistence', 'resilience', 'mindset'],
    estimatedReadTime: 8,
  },
];

const mansSearchLessons: Lesson[] = [
  {
    id: 'msm-1',
    bookId: 'mans-search-for-meaning',
    number: 1,
    title: 'Meaning as the Primary Human Drive',
    description:
      'Frankl argues that the primary human motivation is not pleasure (Freud) nor power (Adler), but the search for meaning. People can endure almost any "how" if they have a "why."',
    keyTakeaway: 'Identify the "why" behind your most important work and relationship — write it down explicitly.',
    difficulty: 'Intermediate',
    tags: ['meaning', 'purpose', 'philosophy'],
    estimatedReadTime: 11,
  },
  {
    id: 'msm-2',
    bookId: 'mans-search-for-meaning',
    number: 2,
    title: 'The Last Human Freedom: Choosing Your Response',
    description:
      'Between stimulus and response there is a space. In that space lies our freedom and our power to choose our response. No external force can take this inner freedom away.',
    keyTakeaway: 'In your next difficult moment, pause before reacting. Consciously choose your response.',
    difficulty: 'Advanced',
    tags: ['freedom', 'stoicism', 'response'],
    estimatedReadTime: 9,
  },
  {
    id: 'msm-3',
    bookId: 'mans-search-for-meaning',
    number: 3,
    title: 'Finding Meaning Through Suffering',
    description:
      'Suffering is unavoidable, but meaning can be found even in it. The attitude we take toward unavoidable suffering — turning personal tragedy into triumph — is itself a source of meaning.',
    keyTakeaway: 'Reframe a current hardship: what does it require you to become? What does it uniquely enable?',
    difficulty: 'Advanced',
    tags: ['suffering', 'resilience', 'meaning'],
    estimatedReadTime: 12,
  },
  {
    id: 'msm-4',
    bookId: 'mans-search-for-meaning',
    number: 4,
    title: 'Three Paths to Meaning',
    description:
      'Frankl identifies three ways to find meaning: (1) creating work or doing a deed, (2) experiencing something or encountering someone (love), (3) the attitude we take toward unavoidable suffering.',
    keyTakeaway: 'Which of the three paths currently gives you the most meaning? Double down on it intentionally.',
    difficulty: 'Intermediate',
    tags: ['meaning', 'love', 'work'],
    estimatedReadTime: 10,
  },
  {
    id: 'msm-5',
    bookId: 'mans-search-for-meaning',
    number: 5,
    title: 'Logotherapy: Living Toward a Future Goal',
    description:
      'Logotherapy holds that mental health requires a tension between who we are and what we are striving to become. A vision of the future — even a hypothetical one — sustains life.',
    keyTakeaway: 'Write a vivid, specific vision of your life 5 years from now. Return to it when motivation fades.',
    difficulty: 'Intermediate',
    tags: ['therapy', 'future', 'vision'],
    estimatedReadTime: 10,
  },
  {
    id: 'msm-6',
    bookId: 'mans-search-for-meaning',
    number: 6,
    title: 'The Danger of Existential Vacuum',
    description:
      'An existential vacuum — a sense of inner emptiness — often manifests as boredom and is a widespread phenomenon. It is filled not by seeking pleasure but by pursuing meaning.',
    keyTakeaway: 'When you feel empty or bored, ask "what is most needed of me right now?" and act on the answer.',
    difficulty: 'Intermediate',
    tags: ['existentialism', 'boredom', 'purpose'],
    estimatedReadTime: 9,
  },
  {
    id: 'msm-7',
    bookId: 'mans-search-for-meaning',
    number: 7,
    title: 'Responsibility as the Flip Side of Freedom',
    description:
      'Frankl saw the Statue of Liberty on the east coast and imagined a Statue of Responsibility on the west coast. True freedom is inseparable from taking full responsibility for our choices.',
    keyTakeaway: 'For each freedom you exercise today, articulate the responsibility it carries. Own both fully.',
    difficulty: 'Advanced',
    tags: ['responsibility', 'freedom', 'ethics'],
    estimatedReadTime: 8,
  },
];

export const genericLessons: Lesson[] = [
  {
    id: 'gen-1',
    bookId: 'unknown',
    number: 1,
    title: 'Start With Clear Intention',
    description:
      'Every great achievement begins with a clearly defined intention. Before taking action, invest time in understanding exactly what you want and why you want it.',
    keyTakeaway: 'Write your single most important goal for this book in one sentence before you begin reading.',
    difficulty: 'Beginner',
    tags: ['goals', 'intention', 'clarity'],
    estimatedReadTime: 7,
  },
  {
    id: 'gen-2',
    bookId: 'unknown',
    number: 2,
    title: 'Apply the 20% That Drives 80% of Results',
    description:
      'The Pareto Principle applies to knowledge: roughly 20% of a book\'s ideas drive 80% of its value. Identify those high-leverage concepts and focus your energy on applying them first.',
    keyTakeaway: 'From this book, select the one insight that could change 80% of your relevant situation.',
    difficulty: 'Intermediate',
    tags: ['pareto', 'leverage', 'efficiency'],
    estimatedReadTime: 8,
  },
  {
    id: 'gen-3',
    bookId: 'unknown',
    number: 3,
    title: 'Teach to Learn Deeply',
    description:
      'The Feynman Technique states that you truly understand something only when you can explain it simply to a child. Teaching forces you to confront gaps in your understanding.',
    keyTakeaway: 'Explain the core idea of this book to someone unfamiliar with it — notice where you stumble.',
    difficulty: 'Intermediate',
    tags: ['learning', 'teaching', 'feynman'],
    estimatedReadTime: 9,
  },
  {
    id: 'gen-4',
    bookId: 'unknown',
    number: 4,
    title: 'Create an Action Plan Within 48 Hours',
    description:
      'Insight without action is entertainment. The most successful readers create a specific implementation plan within 48 hours of finishing — assigning a date, time, and place to each action.',
    keyTakeaway: 'Schedule your first implementation step for this book in your calendar before today ends.',
    difficulty: 'Beginner',
    tags: ['action', 'implementation', 'planning'],
    estimatedReadTime: 6,
  },
  {
    id: 'gen-5',
    bookId: 'unknown',
    number: 5,
    title: 'Revisit and Spaced Repetition',
    description:
      'Memory decays without reinforcement. The most effective learners schedule spaced repetition reviews: re-read key highlights at 1 day, 1 week, 1 month, and 3 months after reading.',
    keyTakeaway: 'Create a spaced repetition schedule for this book\'s top 7 highlights right now.',
    difficulty: 'Intermediate',
    tags: ['memory', 'spaced-repetition', 'learning'],
    estimatedReadTime: 10,
  },
  {
    id: 'gen-6',
    bookId: 'unknown',
    number: 6,
    title: 'Connect to Your Existing Knowledge',
    description:
      'Learning is enhanced when new information is linked to what you already know. Look for analogies and bridges between this book\'s ideas and concepts you already hold deeply.',
    keyTakeaway: 'Identify one concept from this book that connects to something you already know well. Write the link.',
    difficulty: 'Advanced',
    tags: ['learning', 'connection', 'mental-models'],
    estimatedReadTime: 11,
  },
  {
    id: 'gen-7',
    bookId: 'unknown',
    number: 7,
    title: 'Build a Personal Board of Advisors',
    description:
      'Books are a way to consult the greatest minds in history at virtually no cost. Treat each book as a mentor and ask "what would [author] advise me about my current challenge?"',
    keyTakeaway: 'Pick your top 5 book mentors and write what each would say about your biggest current problem.',
    difficulty: 'Intermediate',
    tags: ['mentorship', 'wisdom', 'application'],
    estimatedReadTime: 8,
  },
];

export const allLessons: Lesson[] = [
  ...atomicHabitsLessons,
  ...deepWorkLessons,
  ...leanStartupLessons,
  ...thinkGrowRichLessons,
  ...mansSearchLessons,
];
