import { useEffect, useId, useState } from 'react';
import { NumberControl, format } from './GeometryLabPrimitives';
import { roundPixel } from '../lib/geometry-labs';
import type { Locale } from '../lib/i18n';
import '../styles/geometry-labs.css';

export default function PixelRoundingLab({
  kind,
  locale,
}: {
  kind: 'visibility' | 'precision';
  locale: Locale;
}) {
  const fr = locale === 'fr';
  const visibility = kind === 'visibility';
  const headingId = useId();
  const [value, setValue] = useState(visibility ? 8.2 : 55);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const rounded = roundPixel(value);
  const pixelVisible = rounded >= 0 && rounded < 9;
  const maxError = visibility
    ? ''
    : new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US', {
        maximumFractionDigits: 6,
      }).format(1 / (2 * value));

  const title = visibility
    ? fr
      ? 'La frontière de l’écran'
      : 'The edge of the screen'
    : fr
      ? 'Échelle et précision'
      : 'Scale and precision';

  return (
    <section
      className="geo-lab"
      data-geometry-lab={kind}
      aria-labelledby={headingId}
    >
      <h4 id={headingId}>{title}</h4>
      <p>
        {visibility
          ? fr
            ? 'La ligne v = 4 est fixe. Essayez u = 8,4 puis u = 8,6. À gauche, comparez −0,3 et −0,8.'
            : 'Row v = 4 stays fixed. Try u = 8.4 and then u = 8.6. At the left edge, compare −0.3 and −0.8.'
          : fr
            ? 'Faites varier l’échelle commune s = sₓ = sᵧ. Que devient l’erreur maximale si vous doublez l’échelle de 55 à 110 ?'
            : 'Change the common scale s = sₓ = sᵧ. What happens to the maximum error if you double the scale from 55 to 110?'}
      </p>
      <fieldset className="pixel-lab-controls" disabled={!ready}>
        <NumberControl
          label={
            visibility
              ? fr
                ? 'Position continue u'
                : 'Continuous position u'
              : fr
                ? 'Échelle (pixels/unité)'
                : 'Scale (pixels/unit)'
          }
          value={value}
          onChange={setValue}
          min={visibility ? -1 : 1}
          max={visibility ? 10 : 200}
          step={visibility ? 0.1 : 1}
          fr={fr}
        />
      </fieldset>
      <div className="geo-results">
        {visibility ? (
          <p>
            <output>
              <strong className="geo-title">
                {format(value, fr)} → {rounded}
              </strong>
              <br />
              {pixelVisible
                ? fr
                  ? 'Pixel valide'
                  : 'Valid pixel'
                : fr
                  ? 'Pixel hors écran'
                  : 'Pixel outside the screen'}
            </output>
          </p>
        ) : (
          <p>
            {fr
              ? 'Erreur maximale par coordonnée en unités mathématiques'
              : 'Maximum error per coordinate in mathematical units'}
            <br />
            <output>
              1 / (2 × {value}) ≈{' '}
              <strong className="geo-title">{maxError}</strong>
            </output>
          </p>
        )}
      </div>
    </section>
  );
}
