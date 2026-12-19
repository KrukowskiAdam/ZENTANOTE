import type { ScaleType } from './musicTheory';

export interface ScaleGuideEntry {
  /** How the scale sounds / its mood. */
  sound: string;
  /** Which chords and progressions to use it over. */
  use: string;
  /** Genres and players it is associated with. */
  styles: string;
  /** One practical tip. */
  tip: string;
}

export type ChordFamily = 'minor' | 'major' | 'dominant';

export interface ScaleGroup {
  family: ChordFamily;
  /** Column heading. */
  label: string;
  /** Which chords in a ii–V–I the group covers. */
  chords: string;
  scales: ScaleType[];
}

/** Scales grouped by the chord they are played over, in ii–V–I order. */
export const SCALE_GROUPS: ScaleGroup[] = [
  {
    family: 'minor',
    label: 'Minor',
    chords: 'ii m7 · iii m7 · vi m7 · i · iiø',
    scales: [
      'dorian',
      'pentatonic_kumoi',
      'pentatonic_minor',
      'blues_minor',
      'natural_minor',
      'phrygian',
      'locrian',
      'harmonic_minor',
      'melodic_minor',
    ],
  },
  {
    family: 'dominant',
    label: 'Dominant',
    chords: 'V7 · tritone sub · blues I7 / IV7',
    scales: [
      'mixolydian',
      'bebop_dominant',
      'lydian_dominant',
      'altered',
      'half_whole_diminished',
      'whole_tone',
      'phrygian_dominant',
      'augmented',
    ],
  },
  {
    family: 'major',
    label: 'Major',
    chords: 'I maj7 · IV maj7',
    scales: ['major', 'lydian', 'lydian_sharp2', 'pentatonic_major', 'blues_major'],
  },
];

export const SCALE_GUIDE: Record<ScaleType, ScaleGuideEntry> = {
  pentatonic_minor: {
    sound: 'Raw, bluesy and instantly familiar. No half steps, so nothing ever sounds "wrong".',
    use: 'The i (m7) chord of a minor key, a whole 12-bar blues, or over V7 for a bluesy edge.',
    styles: 'Blues, rock, funk, soul, pop solos.',
    tip: 'Bend the 4 up a whole step to the 5, and the ♭3 a quarter tone toward the 3.',
  },
  pentatonic_major: {
    sound: 'Sweet, open and happy, with a country or folk flavour.',
    use: 'The I (maj7 / 6) chord, or V7 in a major key.',
    styles: 'Country, folk, pop, southern rock, gospel.',
    tip: 'Same notes as the minor pentatonic three frets lower: one shape, two sounds.',
  },
  pentatonic_kumoi: {
    sound: 'Spacious, airy and modern, with wide, crystalline leaps.',
    use: 'The ii (m7) chord, e.g. Dm7 in C, as a fresh alternative to Dorian; also m6 and m9 chords.',
    styles: 'Modern jazz, neo-soul, ambient, Japanese folk.',
    tip: 'It is Dorian without the 4 and ♭7, so play wide intervals rather than scale runs.',
  },
  blues_minor: {
    sound: 'Gritty and expressive: the minor pentatonic plus the ♭5 "blue note".',
    use: 'Minor chords and the dominant chords of a blues (I7, IV7, V7).',
    styles: 'Blues, rock, jazz blues, hard rock.',
    tip: 'Treat the ♭5 as a passing note: slide through it rather than landing on it.',
  },
  blues_major: {
    sound: 'Bright and bluesy at once, thanks to the ♭3 rubbing against the 3.',
    use: 'The I chord or the I7 of a major or country blues.',
    styles: 'Country, rockabilly, major blues, gospel.',
    tip: 'Hammer on from the ♭3 to the 3: that move is the whole sound.',
  },
  lydian: {
    sound: 'Bright, dreamy and floating, thanks to the raised ♯4.',
    use: 'The I or IV (maj7) chord, especially maj7♯11.',
    styles: 'Film scores, fusion, prog rock, modern jazz.',
    tip: 'Lean on the ♯4 over a major chord: it is the note that makes it Lydian.',
  },
  lydian_sharp2: {
    sound: 'Mysterious and cinematic: a resolution that ends with a question mark.',
    use: 'The I (maj7) chord, e.g. Cmaj7 in C, as a moodier take on Lydian. It is the 6th mode of harmonic minor.',
    styles: 'Film music, modern jazz, progressive metal.',
    tip: 'Play the ♯2 against the 3 to bring out the tension, then resolve to the 3.',
  },
  major: {
    sound: 'Stable, happy and resolved: the reference for every other scale.',
    use: 'The I (maj7) chord of a major ii–V–I, e.g. Cmaj7 in C.',
    styles: 'Pop, classical, folk, everything.',
    tip: 'Avoid holding the 4 over a maj7 chord: it clashes with the 3.',
  },
  mixolydian: {
    sound: 'Major but relaxed and bluesy, with a ♭7.',
    use: 'The V (dom7) chord of a major ii–V–I, e.g. G7 in C; vamps on one dominant chord.',
    styles: 'Rock, blues, funk, jam bands, Celtic music.',
    tip: 'Mix it with the minor pentatonic from the same root for a classic rock sound.',
  },
  dorian: {
    sound: 'Minor but warm and hopeful, thanks to the natural 6.',
    use: 'The ii (m7) chord, e.g. Dm7 in C, or a modal minor i chord.',
    styles: 'Jazz, funk, soul, fusion, Santana-style rock.',
    tip: 'Target the 6: it is the note that separates Dorian from natural minor.',
  },
  natural_minor: {
    sound: 'Sad, dark and dramatic.',
    use: 'The vi (m7) chord, e.g. Am7 in C, or the i chord of a minor key.',
    styles: 'Rock, metal, pop ballads, classical.',
    tip: 'Over a minor i–♭VI–♭VII progression it fits every chord.',
  },
  phrygian: {
    sound: 'Dark, exotic and tense, with a Spanish flavour from the ♭2.',
    use: 'The iii (m7) chord, e.g. Em7 in C, or a sus♭9 chord.',
    styles: 'Flamenco, metal, film music.',
    tip: 'Move between the ♭2 and the 1 over a pedal root for an instant Spanish sound.',
  },
  locrian: {
    sound: 'Unstable and unresolved, because of the ♭5.',
    use: 'The iiø (m7♭5) chord of a minor ii–V–i, e.g. Bm7♭5 in A minor.',
    styles: 'Jazz, metal.',
    tip: 'Use it for one chord at a time: it rarely works as a key centre.',
  },
  harmonic_minor: {
    sound: 'Exotic and dramatic, from the step and a half between ♭6 and 7.',
    use: 'The i (m-maj7) chord of a minor key; played from the i root it also fits V7♭9.',
    styles: 'Classical, neoclassical metal, Middle Eastern, gypsy jazz.',
    tip: 'Over V7 in a minor ii–V–i, play the harmonic minor of the key you resolve to.',
  },
  melodic_minor: {
    sound: 'Smooth and sophisticated minor, with a major 6 and 7.',
    use: 'The i (m6 / m-maj7) chord of a minor key.',
    styles: 'Jazz, fusion, film music.',
    tip: 'Its modes give Lydian Dominant (4th mode) and the altered scale (7th mode).',
  },
  lydian_dominant: {
    sound: 'Bright and bluesy at once: Mixolydian with a ♯4.',
    use: 'A dom7♯11 chord that does not resolve down a fifth: IV7, ♭VII7 or a tritone sub (♭II7).',
    styles: 'Jazz, fusion, Brazilian music, TV and cartoon themes.',
    tip: 'It is the 4th mode of melodic minor: G Lydian Dominant = D melodic minor.',
  },
  altered: {
    sound: 'Maximum tension: every available note is altered (♭9, ♯9, ♯11, ♭13), so it sounds instantly "outside" before resolving.',
    use: 'The V7 chord resolving to I or i, e.g. G7alt → Cmaj7. Best on a dominant that resolves down a fifth.',
    styles: 'Bebop, post-bop, modern jazz, fusion.',
    tip: 'It is the 7th mode of melodic minor: G altered = A♭ melodic minor. Shortcut: D♭ major pentatonic (D♭ E♭ F A♭ B♭) over G7 gives ♭5, ♭13, ♭7, ♭9, ♯9 in one shape. Tritone sub: D♭7 Lydian Dominant has the same notes as G altered.',
  },
  half_whole_diminished: {
    sound: 'Tense but symmetrical and slick: ♭9, ♯9, ♯11 together with a natural 5 and 13.',
    use: 'A V7♭9 or 13♭9 chord, e.g. G13♭9 resolving to C.',
    styles: 'Modern jazz, post-bop: the Michael Brecker and Herbie Hancock sound.',
    tip: 'It repeats every minor 3rd, so G, B♭, D♭ and E half-whole share the same notes: one shape moves up 3 frets.',
  },
  whole_tone: {
    sound: 'Blurred, floating and dreamlike: no half steps, so there is no pull toward a home note.',
    use: 'A V7♯5 or 9♯5 chord, e.g. G7♯5 resolving to C.',
    styles: 'Impressionism (Debussy), Thelonious Monk, Wayne Shorter.',
    tip: 'Only two whole-tone scales exist: G whole tone = A = B = D♭ = E♭ = F. Shift the shape by 2 frets and it is the same scale.',
  },
  phrygian_dominant: {
    sound: 'Dark and exotic, with a Spanish or Middle Eastern flavour from the ♭9 next to the major 3.',
    use: 'The V7♭9 chord of a minor ii–V–i, e.g. E7♭9 → Am, or G7♭9 → Cm.',
    styles: 'Minor-key jazz, flamenco, klezmer, Middle Eastern music, metal.',
    tip: 'It is the 5th mode of harmonic minor: G Phrygian Dominant = C harmonic minor. Also called Mixolydian ♭9 ♭13.',
  },
  augmented: {
    sound: 'Dreamy, floating and cinematic, with major and minor 3rds side by side.',
    use: 'Over V7, e.g. G7 in C, for ♯9 and ♭13 colour, or over maj7♯5. Over a dom7 the 7 clashes with the ♭7, so treat it as a passing note.',
    styles: 'Modern jazz, film music, Coltrane-style playing.',
    tip: 'Symmetrical: it repeats every major 3rd, so one shape moves up 4 frets.',
  },
  bebop_dominant: {
    sound: 'Swinging and fluid: Mixolydian with an added natural 7 passing note.',
    use: 'The V (dom7) chord, e.g. G7 in C.',
    styles: 'Bebop, swing, jazz blues.',
    tip: 'Start on a chord tone on the beat and run eighth notes: the extra note keeps chord tones on the beats.',
  },
};
