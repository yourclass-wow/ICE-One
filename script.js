document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. SISTEM NAVIGASI TAB YANG FIX & SMOOTH
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Hapus kelas aktif dari semua tombol menu
            navLinks.forEach(btn => btn.classList.remove('active'));
            // Hapus kelas aktif dari semua isi konten tab
            tabContents.forEach(content => content.classList.remove('active'));

            // Aktifkan tombol yang baru saja diklik
            link.classList.add('active');
            
            // Ambil tab target (misal: 'jadwal' atau 'struktur')
            const targetId = link.getAttribute('data-target');
            const activeTab = document.getElementById(targetId);
            
            if (activeTab) {
                activeTab.classList.add('active'); // Tampilkan tabnya
                
                // SOLUSI UTAMA: Paksa semua elemen di dalam tab ini 
                // untuk langsung memicu animasi smooth-nya agar tidak nge-bug/hilang
                const revealElements = activeTab.querySelectorAll('.reveal');
                revealElements.forEach(el => {
                    el.classList.remove('active'); // Reset dulu
                    // Beri jeda 50 milidetik agar browser sempat membaca perpindahan tab
                    setTimeout(() => {
                        el.classList.add('active'); // Nyalakan animasinya!
                    }, 50);
                });
            }
        });
    });


// 2. Fitur Toggle Dark Mode Profesional
const darkModeToggle = document.getElementById('darkModeToggle');
const icon = darkModeToggle.querySelector('i');

darkModeToggle.addEventListener('click', () => {
    // Cek tema saat ini di atribut tag HTML
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        icon.className = 'fas fa-moon'; // Ganti icon jadi bulan
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun'; // Ganti icon jadi matahari
    }
});

// Fitur Animasi Scroll Smooth (Intersection Observer)
const observerOptions = {
        root: null,
        threshold: 0.05 // Diturunkan ke 5% agar lebih sensitif di layar HP yang pendek
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Daftarkan semua elemen yang ingin diberi efek meluncur halus
    document.querySelectorAll('section h2, section p, .stats-grid, .table-container, .org-structure').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

});