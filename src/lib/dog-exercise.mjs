// How much exercise does my dog need?
// Breed bands: Royal Kennel Club breed pages, "Exercise" field (checked 30 Nov 2026).
// Cane Corso is not on the RKC site; PDSA says at least 2 hours a day.
// Puppies: RKC rule of thumb, 5 minutes of formal exercise per month of age, up
// to twice a day, until fully grown. PDSA notes there is no scientific evidence
// for this rule, so the page says so. We never let a puppy's total exceed the
// adult band for its breed.
// Seniors: PDSA "little and often" (same goal, more and shorter walks).

const RKC = 'https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/';

export const BANDS = {
  b30: { label: 'Up to 30 minutes a day', maxPerDay: 30, walks: 2, each: [10, 15], seniorWalks: 3, seniorEach: [5, 10] },
  b60: { label: 'Up to 1 hour a day', maxPerDay: 60, walks: 2, each: [20, 30], seniorWalks: 3, seniorEach: [15, 20] },
  b120: { label: 'More than 2 hours a day', maxPerDay: null, minPerDay: 120, walks: 2, each: [45, 60], seniorWalks: 3, seniorEach: [40, 45], extra: 'plus off-lead running, fetch or training games' },
};

// [label, band, source path or full URL, flat-faced]
const B = (label, band, path, flat = false) => ({ label, band, source: path.startsWith('http') ? path : RKC + path, flat });
export const BREEDS = {
  'australian-shepherd': B('Australian Shepherd', 'b120', 'pastoral/australian-shepherd/'),
  beagle: B('Beagle', 'b60', 'hound/beagle/'),
  'bernese-mountain-dog': B('Bernese Mountain Dog', 'b60', 'working/bernese-mountain-dog/'),
  'bichon-frise': B('Bichon Frise', 'b30', 'toy/bichon-frise/'),
  'border-collie': B('Border Collie', 'b120', 'pastoral/border-collie/'),
  'boston-terrier': B('Boston Terrier', 'b60', 'utility/boston-terrier/', true),
  boxer: B('Boxer', 'b120', 'working/boxer/'),
  bulldog: B('Bulldog (English)', 'b60', 'utility/bulldog/', true),
  'cane-corso': B('Cane Corso', 'b120', 'https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/large-dogs/cane-corso'),
  cavalier: B('Cavalier King Charles Spaniel', 'b60', 'toy/cavalier-king-charles-spaniel/'),
  chihuahua: B('Chihuahua', 'b30', 'toy/chihuahua-smooth-coat/'),
  'cocker-spaniel': B('Cocker Spaniel', 'b60', 'gundog/spaniel-cocker/'),
  corgi: B('Corgi (Pembroke Welsh)', 'b60', 'pastoral/welsh-corgi-pembroke/'),
  dachshund: B('Dachshund (standard or miniature)', 'b60', 'hound/dachshund-smooth-haired/'),
  doberman: B('Doberman', 'b120', 'working/dobermann/'),
  'french-bulldog': B('French Bulldog', 'b60', 'utility/french-bulldog/', true),
  'german-shepherd': B('German Shepherd', 'b120', 'pastoral/german-shepherd-dog/'),
  'golden-retriever': B('Golden Retriever', 'b120', 'gundog/retriever-golden/'),
  'great-dane': B('Great Dane', 'b120', 'working/great-dane/'),
  greyhound: B('Greyhound', 'b60', 'hound/greyhound/'),
  havanese: B('Havanese', 'b30', 'toy/havanese/'),
  husky: B('Siberian Husky', 'b120', 'working/siberian-husky/'),
  'jack-russell': B('Jack Russell Terrier', 'b60', 'terrier/jack-russell-terrier/'),
  labrador: B('Labrador Retriever', 'b120', 'gundog/retriever-labrador/'),
  maltese: B('Maltese', 'b30', 'toy/maltese/'),
  'miniature-schnauzer': B('Miniature Schnauzer', 'b60', 'utility/miniature-schnauzer/'),
  pomeranian: B('Pomeranian', 'b30', 'toy/pomeranian/'),
  poodle: B('Poodle (standard, miniature or toy)', 'b60', 'utility/poodle-standard/'),
  pug: B('Pug', 'b60', 'toy/pug/', true),
  rottweiler: B('Rottweiler', 'b120', 'working/rottweiler/'),
  'shetland-sheepdog': B('Shetland Sheepdog', 'b60', 'pastoral/shetland-sheepdog/'),
  'shih-tzu': B('Shih Tzu', 'b60', 'utility/shih-tzu/', true),
  'staffordshire-bull-terrier': B('Staffordshire Bull Terrier', 'b60', 'terrier/staffordshire-bull-terrier/'),
  vizsla: B('Vizsla', 'b120', 'gundog/hungarian-vizsla/'),
  weimaraner: B('Weimaraner', 'b120', 'gundog/weimaraner/'),
  whippet: B('Whippet', 'b60', 'hound/whippet/'),
  yorkie: B('Yorkshire Terrier', 'b30', 'toy/yorkshire-terrier/'),
};

// For mixed breeds or breeds not listed: pick the closest type.
export const TYPES = {
  toy: { label: 'Toy or small companion (Yorkie, Maltese, Chihuahua type)', band: 'b30' },
  small: { label: 'Small or medium, moderately active (terrier, Beagle, Cavalier type)', band: 'b60' },
  flat: { label: 'Flat-faced (Pug, Frenchie, Bulldog type)', band: 'b60', flat: true },
  active: { label: 'Large, working, herding or sporting (Lab, Shepherd, Collie type)', band: 'b120' },
};

export const STAGES = ['puppy', 'adult', 'senior'];

export function calculateExercise({ breed, type, stage, months, overweight = false, arthritis = false, flatFaced }) {
  let band, source = null, flat = false, breedLabel = null;
  if (breed) {
    const b = BREEDS[breed];
    if (!b) throw new RangeError('Choose a breed from the list, or pick a type.');
    ({ band, source, flat } = b);
    breedLabel = b.label;
  } else if (type) {
    const t = TYPES[type];
    if (!t) throw new RangeError('Choose the type closest to your dog.');
    band = t.band; flat = Boolean(t.flat);
  } else {
    throw new RangeError('Choose your dog’s breed or type.');
  }
  if (!STAGES.includes(stage)) throw new RangeError('Choose your dog’s life stage.');
  if (typeof flatFaced === 'boolean') flat = flatFaced;
  const B = BANDS[band];

  const result = { band, bandLabel: B.label, breedLabel, source, stage, flat, notes: [] };

  if (stage === 'puppy') {
    const m = Number(months);
    if (!Number.isInteger(m) || m < 2 || m > 24) throw new RangeError('Enter your puppy’s age in whole months (2 to 24).');
    let each = 5 * m;
    // Never more than the adult band for the breed (split over 2 sessions).
    if (B.maxPerDay && each * 2 > B.maxPerDay) each = Math.floor(B.maxPerDay / 2);
    result.walks = { count: 2, each: [each, each], upTo: true };
    result.perDay = { max: each * 2 };
    result.puppyRule = { rule: 5 * m, capped: each < 5 * m };
  } else if (stage === 'senior') {
    result.walks = { count: B.seniorWalks, each: B.seniorEach };
    result.perDay = { max: B.maxPerDay, min: B.minPerDay ?? null };
  } else {
    result.walks = { count: B.walks, each: B.each, extra: B.extra ?? null };
    result.perDay = { max: B.maxPerDay, min: B.minPerDay ?? null };
  }

  if (flat) result.notes.push('flat');
  if (overweight) result.notes.push('overweight');
  if (arthritis) result.notes.push('arthritis');
  return result;
}
