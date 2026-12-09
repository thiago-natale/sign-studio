/**
 * SplitText com máscara (script §8): títulos por linha, `y: 100%` → 0, revertido no fim para as
 * quebras voltarem a ser responsivas. Acessibilidade: em títulos, aria-label com o texto inteiro.
 */
import { SplitText } from 'gsap/SplitText';
import { DUR, LINE_STAGGER } from './config';
import { EASE } from './eases';

const LABELABLE = /^(H[1-6]|A|BUTTON|LI|LABEL|SUMMARY)$/;

export function splitLines(el: Element): SplitText {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'motion-line',
    aria: LABELABLE.test(el.tagName) ? 'auto' : 'none',
  });
}

export function splitWords(el: Element): SplitText {
  return SplitText.create(el, { type: 'words', wordsClass: 'motion-word', aria: LABELABLE.test(el.tagName) ? 'auto' : 'none' });
}

/** Adiciona à timeline a subida por linha de cada título e reverte o split no fim. */
export function linesIn(tl: gsap.core.Timeline, els: Element[], position: gsap.Position = 0, factor = 1): SplitText[] {
  const splits = els.map(splitLines);
  splits.forEach((s, i) => {
    tl.from(
      s.lines,
      // 130%: a máscara tem 0,18em de folga em cima e embaixo (global.css), então a linha parte um pouco mais
      // baixo para não aparecer antes de subir
      { yPercent: 130, duration: DUR.reveal * factor, stagger: LINE_STAGGER, ease: EASE.outExpo },
      i === 0 ? position : '<0.1',
    );
  });
  return splits;
}

/** Reverte os splits quando a timeline termina (chamar por último). */
export function finish(tl: gsap.core.Timeline, splits: SplitText[]): gsap.core.Timeline {
  if (splits.length) tl.call(() => splits.forEach((s) => s.revert()));
  return tl;
}
