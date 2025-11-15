// Ambil elemen-elemen dari HTML
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const successMsg = document.getElementById('success-msg');
const buttonContainer = document.querySelector('.buttons');

// Ukuran awal tombol "MAU"
let yesButtonSize = 1;

// Apa yang terjadi saat tombol "MAU BANGET!" diklik
yesBtn.addEventListener('click', function() {
    // Sembunyikan pertanyaan dan tombol
    question.style.display = 'none';
    buttonContainer.style.display = 'none';

    // Tampilkan pesan sukses
    successMsg.classList.remove('hidden');
});

// Apa yang terjadi saat kursor menyentuh tombol "Nggak"
noBtn.addEventListener('mouseover', function() {
    // Pindahkan tombol "Nggak" ke posisi acak
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();

    let randomX = Math.random() * (containerRect.width - noBtnRect.width);
    let randomY = Math.random() * (containerRect.height - noBtnRect.height);

    // Pastikan tidak keluar dari container
    // Ini adalah cara sederhana, kita pakai 'absolute'
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // Buat tombol "MAU" jadi semakin besar dan menarik!
    yesButtonSize += 0.2; // Tambah ukuran
    yesBtn.style.transform = `scale(${yesButtonSize})`;
});

// Jika pengguna curang dan mengklik "Nggak" (misal pakai tab)
noBtn.addEventListener('click', function() {
    alert('Jangan diklik dong, coba lagi!');
});








































