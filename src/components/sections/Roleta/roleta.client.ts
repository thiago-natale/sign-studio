/** Roleta: cada chip leva ao serviço, abrindo o diálogo do card correspondente na seção 2. */
export function initRoleta(): void {
  const root = document.querySelector<HTMLElement>('[data-motion-section="roleta"]');
  if (!root) return;
  root.querySelectorAll<HTMLAnchorElement>('[data-open-service]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      const card = document.querySelector<HTMLButtonElement>(`[data-service-open="${chip.dataset.openService}"]`);
      if (!card) return;
      e.preventDefault();
      card.click();
    });
  });
}
