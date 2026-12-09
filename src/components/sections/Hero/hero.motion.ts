/**
 * Hero (design system §07): título sobe linha por linha. Começa no fim do preloader (reveal.ts).
 *
 * Com vídeo (desktop 16:9 e celular 9:16, 07/12/2026; orquestração em prompts-imagens.md, V1): o vídeo de ~5s é a entrada
 * (a névoa entra pela esquerda, atravessa o quadro e forma a bailarina) e o texto segue os tempos dele.
 * Desde 09/12/2026 o vídeo toca SOZINHO por 1,2s; depois título, parágrafo, botões, base e a header entram
 * juntos (a header ouve EVENTS.heroContentIn, disparado no início do título).
 * Sem vídeo (falha, economia de dados): a imagem revela por máscara da esquerda (ideia) para a
 * direita (forma), como antes.
 * O loop da lista de serviços saiu com a lista (07/12/2026).
 */
import gsap from 'gsap';
import type { MotionConditions } from '@/scripts/motion/config';
import { DUR, EVENTS, speed } from '@/scripts/motion/config';
import { EASE } from '@/scripts/motion/eases';
import { markHeroIntroDone, whenRevealed } from '@/scripts/motion/reveal';
import { finish, linesIn } from '@/scripts/motion/split';
import { gentleFade, q1, revealImage } from '@/scripts/motion/utils';

/** Tempos do texto com vídeo (segundos desde o play) */
const VIDEO_T = { title: 1.2, rest: 1.3, stagger: 0.1 };
/** Se o vídeo não começar a tocar em até 2,5s, a entrada segue com a imagem */
const VIDEO_START_TIMEOUT = 2500;

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  if (c.reduceMotion) {
    gentleFade(root, order);
    return;
  }
  const f = speed(c);
  const media = q1(root, 'media');
  const title = q1(root, 'title');
  const rest = ['eyebrow', 'lead', 'ctas', 'base'].map((n) => q1(root, n)).filter((el): el is HTMLElement => !!el);
  const video = root.querySelector<HTMLVideoElement>('[data-hero-video]');
  const withVideo = !!video && root.hasAttribute('data-video');

  const tl = gsap.timeline({ paused: true, onComplete: markHeroIntroDone });
  gsap.set(title, { opacity: 0 });
  gsap.set(rest, { opacity: 0, y: 16 });

  const tTitle = withVideo ? VIDEO_T.title : 0.15;
  const tRest = withVideo ? VIDEO_T.rest : 0.45;
  if (!withVideo) revealImage(tl, media, 0, DUR.scene * f);
  tl.set(title, { opacity: 1 }, tTitle);
  tl.call(() => document.dispatchEvent(new CustomEvent(EVENTS.heroContentIn)), undefined, tTitle);
  const splits = title ? linesIn(tl, [title], tTitle, f) : [];
  tl.to(
    rest,
    { opacity: 1, y: 0, duration: DUR.reveal * f, stagger: withVideo ? VIDEO_T.stagger : 0.12, ease: EASE.outQuart, clearProps: 'transform' },
    tRest,
  );
  finish(tl, splits);

  if (!withVideo || !video) {
    whenRevealed().then(() => tl.play());
    return;
  }

  // O vídeo manda no relógio: o texto começa quando o vídeo começa a tocar de fato
  let started = false;
  let fellBack = false;
  const start = (): void => {
    if (started) return;
    started = true;
    tl.play();
  };
  const toImage = (): void => {
    fellBack = true;
    root.removeAttribute('data-video');
    video.pause();
    start();
  };
  // A timeline lê o tempo do vídeo a cada quadro: travadas no carregamento não descolam texto e névoa
  const sync = (): void => {
    tl.time(Math.min(video.currentTime, tl.duration()));
    if (video.ended || video.currentTime >= tl.duration()) gsap.ticker.remove(sync);
  };
  whenRevealed().then(() => {
    const timer = window.setTimeout(toImage, VIDEO_START_TIMEOUT);
    video
      .play()
      .then(() => {
        window.clearTimeout(timer);
        // Começou tarde demais: a entrada já seguiu com a imagem, então o vídeo não volta
        if (fellBack) {
          video.pause();
          return;
        }
        root.setAttribute('data-video', 'playing');
        started = true;
        gsap.ticker.add(sync);
      })
      .catch(() => {
        window.clearTimeout(timer);
        toImage();
      });
  });

  return () => {
    gsap.ticker.remove(sync);
    video.pause();
  };
}
