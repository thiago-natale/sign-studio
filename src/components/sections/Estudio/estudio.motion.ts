/**
 * Estúdio (design system §07): título por linha e texto em sequência. Movimento reduzido: estático, só fade.
 *
 * Sem vídeo: "SIGN STUDIO" sobe 15% por trás da figura com a rolagem (scrub leve, desktop e celular); a figura
 * fica parada na frente (efeito de profundidade).
 * Com vídeo (V2, 09/12/2026): o vídeo carrega quando a seção está a uma tela de distância e toca uma vez quando
 * ela chega a 60% da tela (a névoa forma o busto). No fim ele some sobre a imagem idêntica e a palavra sobe da
 * base do palco. Se o vídeo falhar ou não começar em 3s, fica a imagem e a palavra sobe do mesmo jeito.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionConditions } from '@/scripts/motion/config';
import { DUR, START, speed } from '@/scripts/motion/config';
import { EASE } from '@/scripts/motion/eases';
import { finish, linesIn } from '@/scripts/motion/split';
import { gentleFade, onceInView, q, q1, riseIn } from '@/scripts/motion/utils';

const VIDEO_START_TIMEOUT = 3000;

export function initMotion(root: HTMLElement, c: MotionConditions, order: number): (() => void) | void {
  if (c.reduceMotion) {
    gentleFade(root, order);
    return;
  }
  const title = q1(root, 'title');
  const tl = onceInView(root, {}, START.heading, order);
  const splits = title ? linesIn(tl, [title], 0, speed(c)) : [];
  const text = q1(root, 'text');
  if (text) riseIn(tl, [text], 0.3, 0.1);
  finish(tl, splits);

  const words = q(root, 'word');
  const stage = root.querySelector<HTMLElement>('.estudio__stage');
  const video = root.querySelector<HTMLVideoElement>('[data-estudio-video]');
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

  if (!video || !stage || conn?.saveData) {
    // Desktop e celular (caminho B, 30/11/2026); o movimento reduzido já saiu no início
    if (words.length) {
      gsap.fromTo(
        words,
        { yPercent: 15 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom bottom', scrub: 0.5, refreshPriority: order },
        },
      );
    }
    return;
  }

  // Com vídeo: a palavra espera abaixo da base do palco (o palco corta o que passa dele)
  gsap.set(words, { yPercent: 110 });
  root.dataset.video = 'pending';
  video.poster = video.dataset.poster ?? '';
  let wordsShown = false;
  const showWords = (): void => {
    if (wordsShown) return;
    wordsShown = true;
    gsap.to(words, { yPercent: 0, duration: DUR.scene * speed(c), ease: EASE.outExpo });
  };
  const toImage = (): void => {
    root.dataset.video = 'done';
    video.pause();
    showWords();
  };
  const onEnded = (): void => {
    root.dataset.video = 'done';
    showWords();
  };
  video.addEventListener('ended', onEnded);

  let loaded = false;
  const load = (): void => {
    if (loaded) return;
    loaded = true;
    for (const [ext, type] of [
      ['webm', 'video/webm'],
      ['mp4', 'video/mp4'],
    ]) {
      const s = document.createElement('source');
      s.src = `${video.dataset.src}.${ext}`;
      s.type = type;
      video.appendChild(s);
    }
    // Erro só quando a ÚLTIMA fonte falha (antes disso o navegador tenta a próxima)
    video.lastElementChild?.addEventListener('error', toImage);
    video.preload = 'auto';
    video.load();
  };
  let timer = 0;
  const play = (): void => {
    load();
    timer = window.setTimeout(toImage, VIDEO_START_TIMEOUT);
    video
      .play()
      .then(() => {
        window.clearTimeout(timer);
        if (root.dataset.video === 'done') {
          video.pause();
          return;
        }
        root.dataset.video = 'playing';
      })
      .catch(() => {
        window.clearTimeout(timer);
        toImage();
      });
  };

  const preload = ScrollTrigger.create({ trigger: stage, start: 'top bottom+=100%', once: true, onEnter: load });
  const start = ScrollTrigger.create({ trigger: stage, start: 'top 60%', once: true, onEnter: play, refreshPriority: order });

  return () => {
    preload.kill();
    start.kill();
    window.clearTimeout(timer);
    video.removeEventListener('ended', onEnded);
    video.lastElementChild?.removeEventListener('error', toImage);
    video.pause();
    delete root.dataset.video;
    gsap.set(words, { clearProps: 'all' });
  };
}
