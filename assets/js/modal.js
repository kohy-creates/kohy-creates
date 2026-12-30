const closeButton = document.createElement('button');
closeButton.className = 'modal-close-button';
closeButton.onclick = closeModal;
fetch(`assets/template/modal_close_button.html`)
    .then(response => response.text())
    .then(html => {
        closeButton.innerHTML = html;
    });

function showModal(modalId) {
    const modal = document.getElementById('modal');

    fetch(`assets/template/modal/${modalId}.html`)
        .then(response => response.text())
        .then(html => {
            modal.innerHTML = html;
            replaceLogos(modal);
            modal.classList.remove('modal-exit');
            modal.classList.add('modal-enter');
            const title = document.querySelector('.modal-title');
            title.after(closeButton);
            setOverlayVisible(true);
        })
        .catch(e => {
            console.error(`Error loading modal content from assets/template/modal/${modalId}.html:`, e);
        });
};

function setOverlayVisible(show) {
    const overlay = document.getElementById('overlay');
    if (show) {
        overlay.classList.add('visible');
        overlay.style.visibility = 'visible';
    } else {
        overlay.classList.remove('visible');
        overlay.style.visibility = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('modal-enter');
    modal.classList.add('modal-exit');
    setOverlayVisible(false);
}

(function () {
    const modal = document.createElement('div');
    modal.id = 'modal';
    modal.classList.add('modal', 'modal-exit');

    document.body.append(modal);

    const overlay = document.createElement('div');
    overlay.id = 'overlay';
    overlay.addEventListener('click', closeModal);
    overlay.style.visibility = 'hidden';
    document.body.append(overlay);
})();
