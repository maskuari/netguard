(() => {
    'use strict';

    const panel = document.querySelector('[data-dialogue-equipment]');
    const gallery = panel?.querySelector('[data-equipment-gallery]');
    if (!gallery) return;

    const fallback = panel.querySelector('[data-dialogue-equipment-image]');
    const image = gallery.querySelector('[data-photo-image]');
    const stage = gallery.querySelector('[data-photo-stage]');
    const counter = gallery.querySelector('[data-photo-count]');
    const error = gallery.querySelector('[data-photo-error]');
    const views = [...gallery.querySelectorAll('[data-photo-view]')];
    let position = 0;
    let gesture = null;

    const show = (index) => {
        position = (index + views.length) % views.length;
        const view = views[position];
        error.hidden = true;
        image.src = view.dataset.photoSrc;
        image.alt = `MikroTik hAP lite - tampak ${view.dataset.photoLabel.toLowerCase()}`;
        counter.textContent = `${position + 1} / ${views.length}`;
        views.forEach((button, i) => button.setAttribute('aria-pressed', String(i === position)));
    };

    panel.addEventListener('equipment:change', (event) => {
        gesture = null;
        const isHap = event.detail?.device === 'hap';
        gallery.hidden = !isHap;
        fallback.hidden = isHap;
        panel.classList.toggle('is-gallery', isHap);
        if (isHap) show(0);
    });
    gallery.addEventListener('click', (event) => event.stopPropagation());
    gallery.addEventListener('keydown', (event) => {
        event.stopPropagation();
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home') {
            event.preventDefault();
            show(event.key === 'Home' ? 0 : position + (event.key === 'ArrowLeft' ? -1 : 1));
        }
    });
    views.forEach((button, index) => button.addEventListener('click', () => show(index)));
    gallery.querySelector('[data-photo-previous]').addEventListener('click', () => show(position - 1));
    gallery.querySelector('[data-photo-next]').addEventListener('click', () => show(position + 1));
    image.addEventListener('error', () => { error.hidden = false; });
    image.addEventListener('load', () => { error.hidden = true; });
    stage.addEventListener('pointerdown', (event) => {
        if (gesture || (event.pointerType === 'mouse' && event.button !== 0) || event.target.closest('button')) return;
        gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
        stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointerup', (event) => {
        if (!gesture || event.pointerId !== gesture.id) return;
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        gesture = null;
        if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(position + (dx < 0 ? 1 : -1));
    });
    const cancelGesture = () => { gesture = null; };
    stage.addEventListener('pointercancel', cancelGesture);
    stage.addEventListener('lostpointercapture', cancelGesture);
})();
