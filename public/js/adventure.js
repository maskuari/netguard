(() => {
    'use strict';

    const tabs = [...document.querySelectorAll('.chapter-card__select[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const account = document.querySelector('.adventure-account');
    const accountToggle = account.querySelector('.homepage-account__toggle');
    const accountMenu = account.querySelector('.homepage-account__menu');
    const logoutForm = account.querySelector('[data-logout]');
    const loading = document.querySelector('.adventure-loading');
    const dialog = document.querySelector('#adventure-dialog');
    const dialogTitle = document.querySelector('#adventure-dialog-title');
    const dialogText = document.querySelector('#adventure-dialog-text');
    const dialogContent = document.querySelector('#adventure-dialog-content');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let leaving = false;

    const closeAccountMenu = () => {
        accountMenu.hidden = true;
        accountToggle.setAttribute('aria-expanded', 'false');
    };

    accountToggle.addEventListener('click', () => {
        accountMenu.hidden = !accountMenu.hidden;
        accountToggle.setAttribute('aria-expanded', String(!accountMenu.hidden));
    });

    document.addEventListener('click', (event) => {
        if (!account.contains(event.target)) closeAccountMenu();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !accountMenu.hidden) {
            closeAccountMenu();
            accountToggle.focus();
        }
    });

    window.addEventListener('pageshow', (event) => {
        if (!event.persisted) return;
        closeAccountMenu();
        loading.hidden = true;
        leaving = false;
    });

    logoutForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (leaving) return;
        leaving = true;
        closeAccountMenu();
        loading.hidden = false;
        window.NetGuardMusic?.stop();
        window.setTimeout(() => HTMLFormElement.prototype.submit.call(logoutForm), reducedMotion.matches ? 100 : 450);
    });

    const openDialog = (title, message, template = null) => {
        closeAccountMenu();
        dialogTitle.textContent = title;
        dialogText.textContent = message;
        dialogContent.replaceChildren(template ? template.content.cloneNode(true) : document.createTextNode(''));
        if (!dialog.open) dialog.showModal();
    };

    document.querySelectorAll('[data-adventure-info]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const information = {
                materials: ['Materi Belajar', 'Ikuti lima chapter untuk membangun jaringan sekolah selangkah demi selangkah.', '#adventure-info-materials'],
                about: ['Tentang NetGuard Academy', 'Belajar MikroTik melalui cerita, simulasi, dan misi jaringan.', '#adventure-info-about'],
                resources: ['Tujuan Pembelajaran', 'Topik jaringan yang akan kamu temui sepanjang petualangan.', '#adventure-info-resources'],
                help: ['Bantuan', 'Pilih pulau untuk melihat ringkasan dan materi setiap chapter.', '#adventure-info-help'],
            }[trigger.dataset.adventureInfo];
            if (!information) return;
            openDialog(information[0], information[1], document.querySelector(information[2]));
        });
    });

    document.querySelectorAll('[data-start-chapter]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            openDialog(`Ringkasan Chapter ${trigger.dataset.startChapter}`, 'Chapter ini sudah terbuka. Baca materi, topik, dan target belajarnya pada panel ini. Simulasi interaktif tiap chapter akan dilanjutkan bertahap.');
        });
    });

    dialog.querySelectorAll('[data-close-dialog]').forEach((trigger) => {
        trigger.addEventListener('click', () => dialog.close());
    });
    dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });

    const learning = document.querySelector('#chapter-learning');
    const dots = [...document.querySelectorAll('[data-chapter-dot]')];
    let activeIndex = 0;

    const selectChapter = (index, focusTab = false) => {
        activeIndex = (index + tabs.length) % tabs.length;
        tabs.forEach((tab, tabIndex) => {
            const selected = tabIndex === activeIndex;
            let distance = tabIndex - activeIndex;
            if (distance > 2) distance -= tabs.length;
            if (distance < -2) distance += tabs.length;
            tab.closest('.chapter-card').dataset.position = String(distance);
            tab.closest('.chapter-card').classList.toggle('is-selected', selected);
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panels[tabIndex].hidden = !selected;
            dots[tabIndex].classList.toggle('is-selected', selected);
            dots[tabIndex].setAttribute('aria-current', String(selected));
        });
        if (focusTab) tabs[activeIndex].focus();
        syncLearningTriggers();
        window.history.replaceState(null, '', '#chapter-' + tabs[activeIndex].dataset.chapter);
    };

    document.querySelector('[data-carousel-previous]').addEventListener('click', () => selectChapter(activeIndex - 1));
    document.querySelector('[data-carousel-next]').addEventListener('click', () => selectChapter(activeIndex + 1));
    const syncLearningTriggers = () => {
        const expanded = !learning.hidden;
        document.querySelector('.chapter-section').classList.toggle('is-learning-open', expanded);
        document.querySelectorAll('[data-open-learning]').forEach((button, index) => button.setAttribute('aria-expanded', String(expanded && index === activeIndex)));
    };
    document.querySelector('[data-close-learning]').addEventListener('click', () => { learning.hidden = true; syncLearningTriggers(); });
    dots.forEach((dot, index) => dot.addEventListener('click', () => selectChapter(index)));
    document.querySelectorAll('[data-open-learning]').forEach((button, index) => {
        button.addEventListener('click', () => {
            selectChapter(index);
            learning.hidden = false;
            syncLearningTriggers();
        });
    });
    document.querySelectorAll('[data-detail-chapter]').forEach((button, index) => {
        button.addEventListener('click', () => {
            const chapter = panels[index];
            openDialog(chapter.dataset.title, chapter.dataset.story);
            dialogContent.append(chapter.querySelector('.chapter-learning__topics').cloneNode(true));
            dialogContent.append(chapter.querySelector('.chapter-learning__result').cloneNode(true));
        });
    });

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectChapter(index));
        tab.addEventListener('keydown', (event) => {
            let nextIndex;
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = index + 1;
            else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = index - 1;
            else if (event.key === 'Home') nextIndex = 0;
            else if (event.key === 'End') nextIndex = tabs.length - 1;
            else return;
            event.preventDefault();
            selectChapter(nextIndex, true);
        });
    });

    const initialIndex = tabs.findIndex((tab) => window.location.hash === '#chapter-' + tab.dataset.chapter);
    selectChapter(initialIndex > 0 ? initialIndex : 0);
})();
