(() => {
    'use strict';

    const root = document.querySelector('[data-profile-root]');
    if (!root) return;

    document.querySelectorAll('[data-profile-chapter]').forEach((card) => {
        let percentage = card.dataset.completed === 'true' ? 100 : 0;
        let currentMission = 0;
        const totalMissions = Number(card.dataset.missionCount) || 1;

        if (percentage < 100) {
            try {
                const history = JSON.parse(window.localStorage.getItem(card.dataset.historyKey) || 'null');
                if (history?.completed) {
                    percentage = 100;
                } else if (Number.isInteger(history?.highest) && history.highest >= 0) {
                    currentMission = Math.min(history.highest + 1, totalMissions);
                    percentage = Math.round(currentMission / totalMissions * 100);
                }
            } catch {
                // Account completion remains available when browser storage is disabled.
            }
        }

        card.querySelector('[data-progress-bar]').value = percentage;
        card.querySelector('[data-progress-percent]').textContent = `${percentage}%`;
        card.querySelector('[data-progress-status]').textContent = card.dataset.completed === 'true'
            ? 'Selesai'
            : percentage === 0
                ? 'Belum dimulai'
                : `Misi ${currentMission || totalMissions} dari ${totalMissions}`;
        card.classList.toggle('is-complete', card.dataset.completed === 'true');
        card.classList.toggle('is-active', percentage > 0 && card.dataset.completed !== 'true');
    });

})();
