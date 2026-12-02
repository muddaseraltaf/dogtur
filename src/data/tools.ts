// Free dog tools: one list for the tools hub and the homepage. Add each new tool here.
export type ToolCategory = 'Feeding & food safety' | 'Age & life stage' | 'Exercise & mobility';
export interface Tool {
  href: string; name: string; icon: string; blurb: string;
  category: ToolCategory;
  /** The question this tool answers, phrased like a search (tools hub table) */
  question: string;
  /** Guides that pair with the tool's result */
  guides: { href: string; label: string }[];
}
export const TOOL_CATEGORIES: ToolCategory[] = ['Feeding & food safety', 'Age & life stage', 'Exercise & mobility'];

export const TOOLS: Tool[] = [
  {
    href: '/tools/dog-calorie-calculator/',
    name: 'Dog Calorie & Feeding Calculator',
    icon: '🥣',
    blurb: 'Daily calories, cups per day and per meal from weight, life stage and the kcal per cup on your bag.',
    category: 'Feeding & food safety',
    question: 'How much should I feed my dog?',
    guides: [{ href: '/senior-dog-nutrition/senior-dog-nutrition-guide/', label: 'Dog nutrition guide' }, { href: '/senior-dog-nutrition/best-dog-food-senior-dogs/', label: 'Best dog food for senior dogs' }],
  },
  {
    href: '/tools/can-my-dog-eat/',
    name: 'Can My Dog Eat…? Food Checker',
    icon: '🍇',
    blurb: 'Search human foods: safe, careful or toxic for dogs, why, how to serve it, and the vet source for each.',
    category: 'Feeding & food safety',
    question: 'Can my dog eat this food?',
    guides: [{ href: '/senior-dog-nutrition/homemade-dog-treat-recipes/', label: 'Homemade dog treat recipes' }, { href: '/senior-dog-nutrition/how-to-cook-beef-liver-for-dogs/', label: 'How to cook beef liver for dogs' }],
  },
  {
    href: '/tools/dog-age-calculator/',
    name: 'Dog Age Calculator',
    icon: '🎂',
    blurb: 'Your dog’s age in human years by two published methods, life stage, senior onset by size, and your Lap Day.',
    category: 'Age & life stage',
    question: 'How old is my dog in human years?',
    guides: [{ href: '/senior-dog-health/what-age-is-a-senior-dog/', label: 'What age is a senior dog?' }, { href: '/senior-dog-health/senior-dog-health-guide/', label: 'Senior dog health guide' }],
  },
  {
    href: '/tools/dog-exercise-calculator/',
    name: 'Dog Exercise Calculator',
    icon: '🦮',
    blurb: 'How much exercise your dog needs a day, split into walks: 37 breeds, puppies, seniors and dogs with arthritis.',
    category: 'Exercise & mobility',
    question: 'How much exercise does my dog need?',
    guides: [{ href: '/senior-dog-mobility/senior-dog-mobility-guide/', label: 'Dog mobility guide' }, { href: '/senior-dog-behavior/senior-dog-mental-stimulation-enrichment/', label: 'Mental stimulation ideas' }],
  },
  {
    href: '/tools/dog-ramp-calculator/',
    name: 'Dog Ramp Calculator',
    icon: '📐',
    blurb: 'How long a ramp must be for your bed, sofa or car at a safe angle for your dog’s mobility.',
    category: 'Exercise & mobility',
    question: 'How long a ramp does my dog need?',
    guides: [{ href: '/senior-dog-gear/best-dog-ramps-senior-dogs/', label: 'Best dog ramps' }, { href: '/senior-dog-mobility/senior-dog-mobility-guide/', label: 'Dog mobility guide' }],
  },
  {
    href: '/tools/dog-chocolate-toxicity-calculator/',
    name: 'Dog Chocolate Toxicity Calculator',
    icon: '🍫',
    blurb: 'Dog ate chocolate? Estimate the risk from type, amount and weight (Merck Veterinary Manual figures), then call your vet.',
    category: 'Feeding & food safety',
    question: 'My dog ate chocolate: is it dangerous?',
    guides: [{ href: '/tools/can-my-dog-eat/', label: '“Can my dog eat…?” food checker' }, { href: '/senior-dog-gear/dog-proof-trash-cans/', label: 'Dog-proof trash cans' }],
  },
];
