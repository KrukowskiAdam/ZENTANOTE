import { useGuitarStore } from '../store/useGuitarStore';
import { SCALE_FORMULAS, type ScaleType } from '../data/musicTheory';
import { useShallow } from 'zustand/react/shallow';

const SCALE_TYPES: ScaleType[] = [
  'pentatonic_minor',
  'pentatonic_major',
  'blues_minor',
  'blues_major',
  'lydian',
  'major',
  'mixolydian',
  'dorian',
  'natural_minor',
  'phrygian',
  'locrian',
  'harmonic_minor',
  'melodic_minor',
  'bebop_dominant',
];

export function ScaleSelector() {
  const { scaleType, setScaleType } = useGuitarStore(
    useShallow((s) => ({ scaleType: s.scaleType, setScaleType: s.setScaleType })),
  );

  const formula = scaleType ? SCALE_FORMULAS[scaleType] : null;
  const degreesStr = formula ? formula.degrees.join(' – ') : '';

  return (
    <div id="mode" className="selector selector--scale">
      <div className="selector__header">
        <h2 className="selector__chord-name">Mode</h2>
      </div>
      <div className="selector__controls">
        <div className="selector__group">
          <select
            className="selector__type-select"
            value={scaleType ?? ''}
            onChange={(e) => setScaleType(e.target.value ? e.target.value as ScaleType : null)}
            aria-label="Scale type"
          >
            <option value="">— Scale: None —</option>
            {SCALE_TYPES.map((st) => (
              <option key={st} value={st}>
                {SCALE_FORMULAS[st].label}
              </option>
            ))}
          </select>
        </div>
        <span className="selector__formula">{degreesStr}</span>
      </div>
    </div>
  );
}
