const btnNav = document.querySelector('.btn-card.btn-outline'); 

if (btnNav) {
    btnNav.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Selamat datang di TaskFlow!');
    });
}

const heading = document.querySelector('.hero h1');

if (heading) {
    heading.innerText = 'TaskFlow – Solusi Tim Modern';
}

const cards = document.querySelectorAll('.feature-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
    total++;
}

console.log('Jumlah fitur: ' + total);

const freeTrialBtn = document.querySelector('.btn-card:not(.btn-outline)');

if (freeTrialBtn) {
freeTrialBtn.addEventListener('click', function() {
    const originalText = this.innerText;
    const originalBg = this.style.backgroundColor;

    this.innerText = 'Mendaftar...';
    this.style.backgroundColor = '#94a3b8';

    setTimeout(() => {
    this.innerText = originalText;
    this.style.backgroundColor = originalBg;
    }, 2000);
});
}

const reviewInput = document.getElementById('review-input');
const reviewBtn = document.getElementById('review-btn');
const reviewMsg = document.getElementById('review-msg');

if (reviewBtn) {
reviewBtn.addEventListener('click', () => {
    const val = reviewInput.value.trim();

    if (val === '') {
        reviewMsg.innerText = 'Ulasan tidak boleh kosong.';
        reviewMsg.style.color = '#ef4444';
    } 
    else if (val.length < 10) {
        reviewMsg.innerText = 'Ulasan terlalu singkat. Minimal 10 karakter.';
        reviewMsg.style.color = '#f97316';
    } 
    else {
        reviewMsg.innerText = 'Ulasan berhasil dikirim! Terima kasih.';
        reviewMsg.style.color = '#22c55e';
        reviewInput.value = '';
        }
});
}