// Free dog tools: one list for the tools hub and the homepage. Add each new tool here.
export interface Tool { href: string; name: string; icon: string; blurb: string }

export const TOOLS: Tool[] = [
  {
    href: '/tools/dog-calorie-calculator/',
    name: 'Dog Calorie & Feeding Calculator',
    icon: '🥣',
    blurb: 'Daily calories, cups per day and per meal from weight, life stage and the kcal per cup on your bag.',
  },
  {
    href: '/tools/can-my-dog-eat/',
    name: 'Can My Dog Eat…? Food Checker',
    icon: '🍇',
    blurb: 'Search human foods: safe, careful or toxic for dogs, why, how to serve it, and the vet source for each.',
  },
  {
    href: '/tools/dog-age-calculator/',
    name: 'Dog Age Calculator',
    icon: '🎂',
    blurb: 'Your dog’s age in human years by two published methods, life stage, senior onset by size, and your Lap Day.',
  },
  {
    href: '/tools/dog-exercise-calculator/',
    name: 'Dog Exercise Calculator',
    icon: '🦮',
    blurb: 'How much exercise your dog needs a day, split into walks: 37 breeds, puppies, seniors and dogs with arthritis.',
  },
  {
    href: '/tools/dog-ramp-calculator/',
    name: 'Dog Ramp Calculator',
    icon: '📐',
    blurb: 'How long a ramp must be for your bed, sofa or car at a safe angle for your dog’s mobility.',
  },
  {
    href: '/tools/dog-chocolate-toxicity-calculator/',
    name: 'Dog Chocolate Toxicity Calculator',
    icon: '🍫',
    blurb: 'Dog ate chocolate? Estimate the risk from type, amount and weight (Merck Veterinary Manual figures), then call your vet.',
  },
];
