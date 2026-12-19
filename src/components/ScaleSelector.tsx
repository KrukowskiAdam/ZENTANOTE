import { useGuitarStore } from '../store/useGuitarStore';
import { SCALE_FORMULAS, type ScaleType } from '../data/musicTheory';
import { useShallow } from 'zustand/react/shallow';
import { useState } from 'react';
import { ScaleGuide } from './ScaleGuide';
import { SCALE_GROUPS } from '../data/scaleGuide';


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
            {SCALE_GROUPS.map((g) => (
              <optgroup key={g.family} label={`${g.label} (${g.chords})`}>
                {g.scales.map((st) => (
                  <option key={st} value={st}>
                    {SCALE_FORMULAS[st].label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <span className="selector__formula">{degreesStr}</span>
        {formula?.usage && <p className="selector__usage">{formula.usage}</p>}
      </div>
      {guideOpen && (
        <ScaleGuide
          groups={SCALE_GROUPS}
          current={scaleType}
          onSelect={setScaleType}
          onClose={() => setGuideOpen(false)}
        />
      )}
    </div>
  );
}
