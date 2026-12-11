(() => {
    'use strict';

    const dialog = document.querySelector('[data-settings-dialog]');
    if (!dialog) return;

    const openers = document.querySelectorAll('[data-open-settings]');
    const closeButton = dialog.querySelector('[data-close-settings]');

    openers.forEach((button) => {
        button.addEventListener('click', () => {
            if (!dialog.open) dialog.showModal();
        });
    });

    closeButton?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });

    document.querySelectorAll('[data-staff-progress]').forEach((form) => {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const button = form.querySelector('[type="submit"]');
            const errorBox = form.querySelector('[data-staff-progress-error]');
            if (button.disabled || !form.reportValidity()) return;
            const label = button.textContent;
            button.disabled = true;
            button.textContent = 'Menyimpan progres...';
            errorBox.hidden = true;
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' },
                    credentials: 'same-origin',
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.message || 'Progres belum dapat diubah.');
                try {
                    const keys = Array.from({ length: window.localStorage.length }, (_, index) => window.localStorage.key(index))
                        .filter((key) => key?.startsWith('netguard.chapter-') || key?.startsWith('netguard.practice.'));
                    keys.forEach((key) => window.localStorage.removeItem(key));
                } catch {
                    // Progress is already saved on the server.
                }
                window.location.assign(result.redirect);
            } catch (error) {
                button.disabled = false;
                button.textContent = label;
                errorBox.textContent = error.message || 'Periksa koneksi lalu coba lagi.';
                errorBox.hidden = false;
            }
        });
    });

    const resetForm = dialog.querySelector('[data-reset-progress]');
    const confirmDialog = document.querySelector('[data-reset-confirm]');
    const acceptReset = confirmDialog?.querySelector('[data-reset-accept]');
    const cancelReset = confirmDialog?.querySelector('[data-reset-cancel]');
    const resetError = confirmDialog?.querySelector('[data-reset-error]');

    resetForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!confirmDialog || confirmDialog.open) return;
        resetError.hidden = true;
        resetError.textContent = '';
        confirmDialog.showModal();
    });
    cancelReset?.addEventListener('click', () => confirmDialog.close());
    confirmDialog?.addEventListener('click', (event) => {
        if (event.target === confirmDialog && !acceptReset.disabled) confirmDialog.close();
    });

    acceptReset?.addEventListener('click', async () => {
        if (acceptReset.disabled) return;
        const originalText = acceptReset.textContent;
        acceptReset.disabled = true;
        cancelReset.disabled = true;
        acceptReset.textContent = 'Mereset progres…';
        resetError.hidden = true;

        try {
            const response = await fetch(resetForm.action, {
                method: 'POST',
                body: new FormData(resetForm),
                headers: { Accept: 'application/json' },
                credentials: 'same-origin',
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || 'Reset progres gagal.');

            try {
                const keys = Array.from({ length: window.localStorage.length }, (_, index) => window.localStorage.key(index))
                    .filter((key) => key?.startsWith('netguard.chapter-') || key?.startsWith('netguard.practice.'));
                keys.forEach((key) => window.localStorage.removeItem(key));
            } catch {
                // Server-side progress reset remains valid if browser storage is unavailable.
            }

            window.location.assign(result.redirect);
        } catch (error) {
            acceptReset.disabled = false;
            cancelReset.disabled = false;
            acceptReset.textContent = originalText;
            resetError.textContent = error.message || 'Progres belum dapat direset. Periksa koneksi lalu coba lagi.';
            resetError.hidden = false;
        }
    });
})();
