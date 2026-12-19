import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { SCALE_FORMULAS, type ScaleType } from '../data/musicTheory';
import { SCALE_GUIDE, type ScaleGroup } from '../data/scaleGuide';

interface ScaleGuideProps {
  groups: ScaleGroup[];
  current: ScaleType | null;
  onSelect: (scale: ScaleType) => void;
  onClose: () => void;
}

export function ScaleGuide({ groups, current, onSelect, onClose }: ScaleGuideProps) {
  const currentRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    currentRef.current?.scrollIntoView({ block: 'start' });
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="scale-guide__backdrop" onClick={onClose}>
      <div
        className="scale-guide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="scale-guide-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="scale-guide__header">
          <h2 id="scale-guide-title" className="scale-guide__title">Scale guide</h2>
          <button ref={closeRef} className="scale-guide__close" onClick={onClose} aria-label="Close scale guide">
            ✕
          </button>
        </header>
        <div className="scale-guide__columns">
          {groups.map((group) => (
            <section key={group.family} className={`scale-guide__column scale-guide__column--${group.family}`}>
              <header className="scale-guide__column-head">
                <h3 className="scale-guide__column-title">{group.label}</h3>
                <span className="scale-guide__column-chords">{group.chords}</span>
              </header>
              <div className="scale-guide__list">
                {group.scales.map((st) => {
                  const formula = SCALE_FORMULAS[st];
                  const guide = SCALE_GUIDE[st];
                  const isCurrent = st === current;
                  return (
                    <article
                      key={st}
                      ref={isCurrent ? currentRef : undefined}
                      className={`scale-guide__card${isCurrent ? ' scale-guide__card--current' : ''}`}
                    >
                      <div className="scale-guide__card-head">
                        <h4 className="scale-guide__name">{formula.label}</h4>
                        <button
                          className="selector__btn"
                          onClick={() => {
                            onSelect(st);
                            onClose();
                          }}
                          disabled={isCurrent}
                        >
                          {isCurrent ? 'Selected' : 'Show'}
                        </button>
                      </div>
                      <div className="scale-guide__degrees">{formula.degrees.join(' – ')}</div>
                      <dl className="scale-guide__facts">
                        <dt>Sound</dt>
                        <dd>{guide.sound}</dd>
                        <dt>Use over</dt>
                        <dd>{guide.use}</dd>
                        <dt>Styles</dt>
                        <dd>{guide.styles}</dd>
                        <dt>Tip</dt>
                        <dd>{guide.tip}</dd>
                      </dl>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
