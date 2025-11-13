// script.js
const translations = {
    en: {
        title: "Crypset: Crypto Asset Counter Dashboard",
        logo: "Crypset",
        "nav-why": "Why Crypset",
        "nav-features": "Features",
        "nav-go-to-site": "Go to Site",
        "hero-title": "Crypset: Your Modern Crypto Asset Dashboard",
        "hero-desc": "Track your crypto assets effortlessly with real-time data from CoinGecko. Built with Next.js and Tailwind CSS for a sleek, responsive experience.",
        "hero-btn": "Get Started Now",
        "why-title": "Why Crypset?",
        "why-desc": "Many people have to log into multiple crypto wallets, entering PINs just to check their asset values, or switch between platforms to calculate total holdings. With Crypset, simply input the coins you've bought from anywhere, add your purchase prices, and aggregate everything in one list. Instantly view all your crypto assets without switching platforms or entering PINs. It's based on local storage for authentication—as long as you don't clear your browser cache, your data stays safe and secure. Plus, it uses minimal browser storage space.",
        "features-title": "Key Features",
        "feature-asset-title": "Asset Tracking",
        "feature-asset-desc": "Add regular coins (e.g., Bitcoin via CoinGecko API) faster and quicker.",
        "feature-realtime-title": "Real-Time Data",
        "feature-realtime-desc": "Fetches current prices and 24h percentage changes from CoinGecko (no API key required).",
        "feature-total-title": "Total Value Calculation",
        "feature-total-desc": "Computes combined asset value and overall percentage change.",
        "feature-chart-title": "Chart Visualization",
        "feature-chart-desc": "Simple line chart showing financial development (simulated history; expandable to real data).",
        footer: "&copy; 2025 Crypset. All rights reserved."
    },
    id: {
        title: "Crypset: Dashboard Penghitung Aset Crypto",
        logo: "Crypset",
        "nav-why": "Mengapa Crypset",
        "nav-features": "Fitur",
        "nav-go-to-site": "Kunjungi Situs",
        "hero-title": "Crypset: Dashboard Aset Crypto Modern Anda",
        "hero-desc": "Lacak aset crypto Anda dengan mudah menggunakan data real-time dari CoinGecko. Dibangun dengan Next.js dan Tailwind CSS untuk pengalaman responsif yang sleek.",
        "hero-btn": "Mulai Sekarang",
        "why-title": "Mengapa Crypset?",
        "why-desc": "Banyak orang harus masuk ke berbagai wallet crypto, memasukkan PIN hanya untuk memeriksa nilai aset mereka, atau berpindah-pindah platform untuk menghitung total kepemilikan. Dengan Crypset, cukup masukkan koin yang Anda beli dari mana saja, tambahkan harga beli, dan kumpulkan semuanya dalam satu daftar. Lihat semua aset crypto Anda secara instan tanpa berpindah platform atau memasukkan PIN. Ini berbasis local storage untuk autentikasi—selama Anda tidak menghapus cache browser, data Anda tetap aman. Selain itu, ini menggunakan ruang penyimpanan browser minimal.",
        "features-title": "Fitur Utama",
        "feature-asset-title": "Pelacakan Aset",
        "feature-asset-desc": "Tambahkan koin reguler (misalnya, Bitcoin via API CoinGecko) lebih cepat dan mudah.",
        "feature-realtime-title": "Data Real-Time",
        "feature-realtime-desc": "Mengambil harga saat ini dan perubahan persentase 24 jam dari CoinGecko (tidak diperlukan kunci API).",
        "feature-total-title": "Perhitungan Nilai Total",
        "feature-total-desc": "Menghitung nilai aset gabungan dan perubahan persentase keseluruhan.",
        "feature-chart-title": "Visualisasi Grafik",
        "feature-chart-desc": "Grafik garis sederhana yang menunjukkan perkembangan finansial (riwayat simulasi; dapat diperluas ke data nyata).",
        footer: "&copy; 2025 Crypset. Hak cipta dilindungi."
    }
};

function setLanguage(lang) {
    if (!translations[lang]) return;

    document.title = translations[lang].title;
    document.getElementById('logo').textContent = translations[lang].logo;
    document.getElementById('nav-why').textContent = translations[lang]['nav-why'];
    document.getElementById('nav-features').textContent = translations[lang]['nav-features'];
    document.getElementById('nav-go-to-site').textContent = translations[lang]['nav-go-to-site'];
    document.getElementById('hero-title').textContent = translations[lang]['hero-title'];
    document.getElementById('hero-desc').textContent = translations[lang]['hero-desc'];
    document.getElementById('hero-btn').textContent = translations[lang]['hero-btn'];
    document.getElementById('why-title').textContent = translations[lang]['why-title'];
    document.getElementById('why-desc').textContent = translations[lang]['why-desc'];
    document.getElementById('features-title').textContent = translations[lang]['features-title'];
    document.getElementById('feature-asset-title').textContent = translations[lang]['feature-asset-title'];
    document.getElementById('feature-asset-desc').textContent = translations[lang]['feature-asset-desc'];
    document.getElementById('feature-realtime-title').textContent = translations[lang]['feature-realtime-title'];
    document.getElementById('feature-realtime-desc').textContent = translations[lang]['feature-realtime-desc'];
    document.getElementById('feature-total-title').textContent = translations[lang]['feature-total-title'];
    document.getElementById('feature-total-desc').textContent = translations[lang]['feature-total-desc'];
    document.getElementById('feature-chart-title').textContent = translations[lang]['feature-chart-title'];
    document.getElementById('feature-chart-desc').textContent = translations[lang]['feature-chart-desc'];
    document.getElementById('footer-text').innerHTML = translations[lang].footer;

    localStorage.setItem('language', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Language switcher
    let lang = localStorage.getItem('language');
    if (!lang) {
        const browserLang = navigator.language || navigator.userLanguage;
        lang = browserLang.startsWith('id') ? 'id' : 'en';
    }
    setLanguage(lang);
    document.getElementById('language-switcher').value = lang;

    document.getElementById('language-switcher').addEventListener('change', (e) => {
        setLanguage(e.target.value);
    });

    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});
