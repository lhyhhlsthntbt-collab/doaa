let currentFontSize = 16;
const root = document.documentElement;
const body = document.body;

function showPage(pageId) {
    // إخفاء الكل
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));

    // إظهار المطلوب
    document.getElementById(pageId).classList.add('active-page');
    document.getElementById('link-' + pageId).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function changeFontSize(change) {
    const minSize = 12;
    const maxSize = 24;
    currentFontSize += change;

    if (currentFontSize >= minSize && currentFontSize <= maxSize) {
        root.style.setProperty('--base-font-size', currentFontSize + 'px');
    } else {
        currentFontSize -= change;
    }
}

function toggleContrast() {
    body.classList.toggle('high-contrast');
}