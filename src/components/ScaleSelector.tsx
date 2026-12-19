import { useGuitarStore } from '../store/useGuitarStore';
import { SCALE_FORMULAS, type ScaleType } from '../data/musicTheory';
import { useShallow } from 'zustand/react/shallow';
import { useState } from 'react';
import { ScaleGuide } from './ScaleGuide';

const SCALE_TYPES: ScaleType[] = [
  'pentatonic_minor',
  'pentatonic_major',
  'pentatonic_kumoi',
  'blues_minor',
  'blues_major',
  'lydian',
  'lydian_sharp2',
  'major',
  'mixolydian',
  'dorian',
  'natural_minor',
  'phrygian',
  'locrian',
  'harmonic_minor',
  'melodic_minor',
  'lydian_dominant',
  'altered',
  'half_whole_diminished',
  'whole_tone',
  'phrygian_dominant',
  'augmented',
  'bebop_dominant',
];

export function ScaleSelector() {
  const { scaleType, setScaleType } = useGuitarStore(
    useShallow((s) => ({ scaleType: s.scaleType, setScaleType: s.setScaleType })),
  );

  const [guideOpen, setGuideOpen] = useState(false);
  const formula = scaleType ? SCALE_FORMULAS[scaleType] : null;
  const degreesStr = formula ? formula.degrees.join(' – ') : '';

  return (
    <div id="mode" className="selector selector--scale">
      <div className="selector__header">
        <h2 className="selector__chord-name">Mode</h2>
        <button className="selector__btn selector__guide-btn" onClick={() => setGuideOpen(true)}>
          Scale guide
        </button>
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
        {formula?.usage && <p className="selector__usage">{formula.usage}</p>}
      </div>
      {guideOpen && (
        <ScaleGuide
          scales={SCALE_TYPES}
          current={scaleType}
          onSelect={setScaleType}
          onClose={() => setGuideOpen(false)}
        />
      )}
    </div>
  );
}
