document.addEventListener('DOMContentLoaded', function() {

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Tutup menu jika link di-klik
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });


    // Demo Pendaftaran: Tampilkan pesan saat tombol "Daftar" diklik
    const daftarButtons = document.querySelectorAll('.btn-daftar');
    daftarButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 
            alert('Ini adalah tombol demo. Halaman pendaftaran sesungguhnya akan dihubungkan di sini.');
        });
    });

    // KODE BARU: Animasi saat scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1 // Elemen dianggap terlihat jika 10% darinya masuk layar
    });

    const elementsToAnimate = document.querySelectorAll('.fade-in-element');
    elementsToAnimate.forEach((el) => observer.observe(el));

});