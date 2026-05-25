// Menunggu seluruh DOM selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    
    // --- KODE BARU UNTUK MUSIK ---
    const bgMusic = document.getElementById('bg-music');
    
    // Coba putar otomatis (berhasil karena user sudah klik "Buka Sekarang" di halaman index.html)
    if (bgMusic) {
        bgMusic.volume = 0.6; // Mengatur volume suara (0.0 sampai 1.0), 0.6 berarti 60% agar tidak kekerasan
        
        // Memastikan musik terputar
        const playPromise = bgMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Antisipasi jika browser tipe lama masih memblokir, musik akan berputar begitu dia klik layar mana saja
                console.log("Autoplay diblokir, menunggu interaksi lanjutan.");
                document.body.addEventListener('click', function() {
                    bgMusic.play();
                }, { once: true }); // 'once: true' artinya fungsi ini cuma jalan sekali klik aja
            });
        }
    }
    // ---------------------------------

    // Inisialisasi Elemen
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const btnClose = document.getElementById('btn-close');
    const successOverlay = document.getElementById('success-overlay');
    const heartsContainer = document.getElementById('hearts-container');

    // Gimmick Tombol "Enggak" Menghindar (Kabur)
    function moveButton() {
        const padding = 50;
        // Menghitung batas maksimal koordinat agar tombol tidak keluar layar
        const maxX = window.innerWidth - btnNo.offsetWidth - padding;
        const maxY = window.innerHeight - btnNo.offsetHeight - padding;

        // Koordinat acak
        const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

        // Ubah posisi tombol menjadi fixed agar bebas berpindah tempat di layar
        btnNo.style.position = 'fixed';
        btnNo.style.left = randomX + 'px';
        btnNo.style.top = randomY + 'px';
    }

    // Trigger kabur untuk Kursor Laptop/PC
    btnNo.addEventListener('mouseenter', moveButton);
    
    // Trigger kabur untuk Layar Sentuh HP/Tablet
    btnNo.addEventListener('touchstart', function (e) {
        e.preventDefault(); // Mencegah kepencet secara tidak sengaja saat di-tap
        moveButton();
    });

    // Aksi Tombol "Mau!" (Sukses)
    btnYes.addEventListener('click', function () {
        successOverlay.style.display = 'flex';
        createHeartsEffect();
    });

    // Tutup Pop-up
    btnClose.addEventListener('click', function () {
        successOverlay.style.display = 'none';
    });

    // Efek Hujan Hati saat klik "Mau!"
    function createHeartsEffect() {
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            heart.style.opacity = Math.random();
            heart.style.transform = `scale(${Math.random()})`;
            heart.style.transition = 'all 2s ease';
            
            heartsContainer.appendChild(heart);

            // Efek animasi bergerak ke atas sedikit lalu memudar
            setTimeout(() => {
                heart.style.transform = `translateY(-50px) scale(${Math.random()})`;
                heart.style.opacity = 0;
            }, 100);

            // Bersihkan elemen dari DOM setelah animasi selesai
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }
    }
});