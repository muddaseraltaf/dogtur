/**
 * The 7 macro-semantic sections of the dogtur.com topical map.
 * Central entity: the dog (every life stage; senior care stays a flagship strength).
 * Central search intent: "help me care for my dog" (know → decide → buy).
 * 12 Nov 2026: widened from senior-only. URL slugs keep their old
 * "senior-dog-*" names on purpose (no second URL migration); only names change.
 */
export interface Section {
  id: 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7';
  /** URL segment, e.g. /senior-dog-health/ */
  slug: string;
  name: string;
  /** core = monetization/commercial signal consolidation; outer = trust/history feeding the core */
  role: 'core' | 'outer';
  /** Pillar (hub) article slug for this section */
  pillar: string;
  blurb: string;
  /** Hub page extras (2 Dec 2026). Intro paragraphs may contain simple <a> links. */
  intro?: string[];
  /** "Start here" cards: the 3–4 pages a newcomer should open first */
  startHere?: HubLink[];
  /** Tool hrefs from src/data/tools.ts that fit this section */
  tools?: string[];
  /** Topic groups that can pull in guides from other sections */
  groups?: { title: string; text: string; links: HubLink[] }[];
}

export interface HubLink { href: string; label: string; why?: string }

export const SECTIONS: Section[] = [
  {
    id: 's1',
    slug: 'senior-dog-health',
    name: 'Dog Health & Vet Care',
    role: 'core',
    pillar: 'senior-dog-health-guide',
    blurb:
      'Common conditions, warning signs, vet visits, bloodwork, dental care and what care really costs, for puppies to seniors. Always framed as "signs to discuss with your vet."',
    startHere: [
      { href: '/senior-dog-health/senior-dog-health-guide/', label: 'Senior dog health guide', why: 'Normal aging vs illness, vet visit rhythm, bloodwork and home checks.' },
      { href: '/senior-dog-health/what-age-is-a-senior-dog/', label: 'What age is a senior dog?', why: 'Senior onset by size, with the AAHA life-stage chart.' },
      { href: '/senior-dog-mobility/how-to-tell-senior-dog-in-pain/', label: 'How to tell if your dog is in pain', why: 'The quiet signs dogs show, and when to call the vet.' },
    ],
    tools: ['/tools/dog-age-calculator/', '/tools/can-my-dog-eat/', '/tools/dog-chocolate-toxicity-calculator/'],
  },
  {
    id: 's2',
    slug: 'senior-dog-nutrition',
    name: 'Dog Food & Nutrition',
    role: 'core',
    pillar: 'senior-dog-nutrition-guide',
    blurb:
      'What to feed your dog: breed-by-breed food guides, digestion and stool problems, allergies, special diets and senior feeding, built on label analysis and veterinary research.',
    startHere: [
      { href: '/senior-dog-nutrition/senior-dog-nutrition-guide/', label: 'Dog nutrition guide', why: 'Calories, protein, fiber and how to read a food label.' },
      { href: '/senior-dog-nutrition/best-dog-food-for-less-poop/', label: 'Best dog food for less poop', why: 'Our most-read food guide: digestibility and firmer stool.' },
      { href: '/senior-dog-nutrition/best-dog-food-senior-dogs/', label: 'Best dog food for senior dogs', why: 'What changes in the bowl as a dog ages.' },
    ],
    tools: ['/tools/dog-calorie-calculator/', '/tools/can-my-dog-eat/', '/tools/dog-chocolate-toxicity-calculator/'],
  },
  {
    id: 's3',
    slug: 'senior-dog-mobility',
    name: 'Joints, Mobility & Pain',
    role: 'core',
    pillar: 'senior-dog-mobility-guide',
    blurb:
      'Arthritis, hip and joint problems, pain signs, joint supplements and mobility aids, with strict safety rules (no dosages, no human painkillers).',
    startHere: [
      { href: '/senior-dog-mobility/senior-dog-mobility-guide/', label: 'Dog mobility guide', why: 'Arthritis, weak back legs, home changes and mobility aids.' },
      { href: '/senior-dog-mobility/best-joint-supplements-senior-dogs/', label: 'Best joint supplements', why: 'What the evidence says about each ingredient.' },
      { href: '/senior-dog-mobility/how-to-tell-senior-dog-in-pain/', label: 'Signs your dog is in pain', why: 'Spot pain early and bring notes to your vet.' },
    ],
    tools: ['/tools/dog-ramp-calculator/', '/tools/dog-exercise-calculator/'],
  },
  {
    id: 's4',
    slug: 'senior-dog-behavior',
    name: 'Behavior & Cognition',
    role: 'core',
    pillar: 'senior-dog-behavior-changes-guide',
    blurb:
      'What behavior changes mean, anxiety, enrichment, and dog dementia: normal behavior vs warning signs.',
    startHere: [
      { href: '/senior-dog-behavior/senior-dog-behavior-changes-guide/', label: 'Behavior changes guide', why: 'What a new behavior can mean, and when it is a vet question.' },
      { href: '/senior-dog-behavior/dog-dementia-signs-canine-cognitive-dysfunction/', label: 'Dog dementia signs', why: 'Canine cognitive dysfunction: signs, stages and help.' },
      { href: '/senior-dog-behavior/senior-dog-mental-stimulation-enrichment/', label: 'Mental stimulation ideas', why: 'Low-impact games that keep a dog’s brain busy.' },
    ],
    tools: ['/tools/dog-exercise-calculator/', '/tools/dog-age-calculator/'],
  },
  {
    id: 's5',
    slug: 'senior-dog-grooming',
    name: 'Grooming & Daily Care',
    role: 'outer',
    pillar: 'senior-dog-grooming-daily-care-guide',
    blurb:
      'Brushes by coat type, bathing, nails, skin and coat care, and daily routines that keep any dog comfortable.',
    startHere: [
      { href: '/senior-dog-grooming/senior-dog-grooming-daily-care-guide/', label: 'Grooming & daily care guide', why: 'Brushing, bathing, nails, ears and teeth in one routine.' },
      { href: '/senior-dog-grooming/best-dog-brush-for-short-hair/', label: 'Best brush for short hair', why: 'Which brush type suits a short coat.' },
      { href: '/senior-dog-grooming/best-puppy-shampoo/', label: 'Best puppy shampoo', why: 'Gentle shampoos and how often to bathe a puppy.' },
    ],
  },
  {
    id: 's6',
    slug: 'senior-dog-gear',
    name: 'Dog Gear & Products',
    role: 'core',
    pillar: 'essential-products-senior-dogs',
    blurb:
      'Honest, research-based guides to collars, beds, ramps, trash cans, rain gear and the products dogs actually need, plus what is not worth buying.',
    startHere: [
      { href: '/senior-dog-gear/essential-products-senior-dogs/', label: 'Essential products guide', why: 'What a dog actually needs, and what to skip.' },
      { href: '/senior-dog-gear/best-dog-ramps-senior-dogs/', label: 'Best dog ramps', why: 'Ramp length, angle and grip, with our ramp calculator.' },
      { href: '/senior-dog-gear/best-orthopedic-dog-beds-senior-dogs/', label: 'Best orthopedic dog beds', why: 'Foam types and support for sore joints.' },
    ],
    tools: ['/tools/dog-ramp-calculator/'],
  },
  {
    id: 's7',
    slug: 'senior-dog-lifestyle',
    name: 'Lifestyle & Senior Life',
    role: 'outer',
    pillar: 'living-with-senior-dog-guide',
    blurb:
      'Everyday life with your dog: life stages and when a dog becomes senior, exercise and walks, keeping the mind busy, getting out together, and safe treats.',
    intro: [
      'Day-to-day life with a dog comes down to a few questions: what life stage is my dog in, how much exercise does it need, how do I keep its mind busy, and what helps it keep coming along when its legs slow down? This hub collects Dogtur’s guides and free tools for that everyday life, from young adult dogs to seniors.',
      'Start with life stage, because it changes everything else. Vets call a dog senior in the last 25% of its expected lifespan (AAHA): roughly 6–7 years for giant breeds and 8–11 years for small ones. Exercise, food portions and how often your dog should see the vet all shift at that point. Our <a href="/tools/dog-age-calculator/">dog age calculator</a> shows where your dog is, and <a href="/senior-dog-health/what-age-is-a-senior-dog/">what age is a senior dog?</a> explains the size chart behind it.',
    ],
    startHere: [
      { href: '/tools/dog-age-calculator/', label: 'Dog age calculator', why: 'Age in human years by two published methods, life stage and senior onset by size.' },
      { href: '/senior-dog-health/what-age-is-a-senior-dog/', label: 'What age is a senior dog?', why: 'The breed-size chart and the AAHA life stages, explained.' },
      { href: '/tools/dog-exercise-calculator/', label: 'Dog exercise calculator', why: 'Minutes per day for 37 breeds, puppies, seniors and dogs with arthritis.' },
      { href: '/senior-dog-behavior/senior-dog-mental-stimulation-enrichment/', label: 'Mental stimulation ideas', why: 'Low-impact games for dogs that can’t walk far any more.' },
    ],
    tools: ['/tools/dog-age-calculator/', '/tools/dog-exercise-calculator/', '/tools/dog-ramp-calculator/', '/tools/can-my-dog-eat/'],
    groups: [
      {
        title: 'Age, life stage and the senior years',
        text: 'Senior is a life stage, not a birthday. These pages explain when it starts for your dog’s size, what normal aging looks like, and which changes are a reason to call the vet.',
        links: [
          { href: '/senior-dog-health/what-age-is-a-senior-dog/', label: 'What age is a senior dog? (breed-size chart)' },
          { href: '/senior-dog-health/senior-dog-health-guide/', label: 'Senior dog health: the complete care guide' },
          { href: '/senior-dog-mobility/how-to-tell-senior-dog-in-pain/', label: 'How to tell if your senior dog is in pain' },
          { href: '/senior-dog-behavior/senior-dog-behavior-changes-guide/', label: 'Senior dog behavior changes: what they mean' },
        ],
      },
      {
        title: 'Exercise, walks and getting out',
        text: 'Most dogs need daily exercise for life; the amount and the type change with breed, age and joints. When walks get shorter, a stroller, a ramp into the car and the right rain gear keep your dog part of family outings.',
        links: [
          { href: '/tools/dog-exercise-calculator/', label: 'Dog exercise calculator (minutes per day by breed and age)' },
          { href: '/senior-dog-mobility/senior-dog-mobility-guide/', label: 'Dog mobility guide: arthritis, weak legs and aids' },
          { href: '/senior-dog-gear/best-dog-strollers-senior-dogs/', label: 'Best dog strollers for senior and small dogs' },
          { href: '/tools/dog-ramp-calculator/', label: 'Dog ramp calculator for the car, bed or sofa' },
          { href: '/senior-dog-gear/best-dog-umbrella/', label: 'Best dog umbrellas for rainy walks' },
          { href: '/senior-dog-gear/best-waterproof-dog-collars/', label: 'Best waterproof dog collars' },
        ],
      },
      {
        title: 'Keeping the mind busy',
        text: 'A tired brain matters as much as tired legs, especially for older dogs. Sniffing games, puzzle feeders and short training sessions are low impact and keep an older dog engaged when long walks are no longer possible.',
        links: [
          { href: '/senior-dog-behavior/senior-dog-mental-stimulation-enrichment/', label: 'Senior dog mental stimulation and enrichment' },
          { href: '/senior-dog-behavior/best-puzzle-toys-senior-dogs/', label: 'Best puzzle toys for senior dogs' },
          { href: '/senior-dog-behavior/dog-dementia-signs-canine-cognitive-dysfunction/', label: 'Dog dementia signs (canine cognitive dysfunction)' },
        ],
      },
      {
        title: 'Treats, home cooking and food safety',
        text: 'Treats are part of daily life, so they should be safe and counted in the day’s calories. Check a food before you share it, and keep treats to about 10% of daily calories.',
        links: [
          { href: '/tools/can-my-dog-eat/', label: '“Can my dog eat…?” checker (139 foods, with vet sources)' },
          { href: '/senior-dog-nutrition/homemade-dog-treat-recipes/', label: 'Homemade dog treat recipes' },
          { href: '/senior-dog-nutrition/best-soft-treats-senior-dogs/', label: 'Best soft treats for senior dogs' },
          { href: '/senior-dog-nutrition/how-to-cook-beef-liver-for-dogs/', label: 'How to cook beef liver for dogs' },
          { href: '/tools/dog-calorie-calculator/', label: 'Dog calorie and feeding calculator' },
        ],
      },
    ],
  },
];

export const sectionById = (id: Section['id']): Section =>
  SECTIONS.find((s) => s.id === id)!;

export const sectionBySlug = (slug: string): Section | undefined =>
  SECTIONS.find((s) => s.slug === slug);
