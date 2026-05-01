// ============================================================
// app.js — Praktikum 3: Konsumsi API dengan Vanilla JS
// Arsitektur: Browser (Fetch) → PHP API → MySQL → HTML
// ============================================================

const API_URL = '../api-toko/get_barang.php';

// Format angka ke Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(angka);
}

// -------------------------------------------------------
// FUNGSI UTAMA: Ambil data dari API, render ke tabel
// -------------------------------------------------------
async function ambilDataBarang() {
    // Tampilkan skeleton loading, sembunyikan yang lain
    document.getElementById('loading-state').classList.remove('hidden');
    document.getElementById('error-state').classList.add('hidden');
    document.getElementById('table-container').classList.add('hidden');
    document.getElementById('table-footer').classList.add('hidden');
    document.getElementById('stats-bar').classList.add('hidden');
    document.getElementById('tabel-barang').innerHTML = '';

    try {
        // 1. Fetch ke endpoint PHP
        const response = await fetch(API_URL);

        // 2. Parse JSON jadi Object JS
        const hasil = await response.json();

        // Sembunyikan loading
        document.getElementById('loading-state').classList.add('hidden');

        if (hasil.status === 'success') {
            const data = hasil.data;

            // 3. Update stat total produk
            document.getElementById('stat-total').textContent = data.length + ' item';
            document.getElementById('stats-bar').classList.remove('hidden');

            // 4. Loop data → buat baris tabel
            let barisHTML = '';
            data.forEach((barang, index) => {
                barisHTML += `
                    <tr class="row-animate border-b border-slate-100 hover:bg-slate-50 transition-colors"
                        style="animation-delay: ${index * 60}ms">
                        <td class="px-5 py-3 text-slate-400 font-mono text-xs">${String(barang.id).padStart(2, '0')}</td>
                        <td class="px-5 py-3">
                            <span class="font-medium text-slate-800">${barang.nama_barang}</span>
                        </td>
                        <td class="px-5 py-3 text-right">
                            <span class="font-semibold text-slate-700">${formatRupiah(barang.harga)}</span>
                        </td>
                    </tr>
                `;
            });

            // 5. Masukkan ke <tbody id="tabel-barang"> yang kosong
            document.getElementById('tabel-barang').innerHTML = barisHTML;

            // 6. Tampilkan tabel & footer
            document.getElementById('table-container').classList.remove('hidden');
            document.getElementById('table-footer').classList.remove('hidden');
            document.getElementById('footer-count').textContent = data.length + ' data dimuat';

        } else {
            tampilkanError('API merespons dengan status: ' + hasil.status);
        }

    } catch (error) {
        document.getElementById('loading-state').classList.add('hidden');
        tampilkanError(error.message);
        console.error('Gagal mengambil data:', error);
    }
}

function tampilkanError(pesan) {
    document.getElementById('error-state').classList.remove('hidden');
    document.getElementById('error-msg').textContent = pesan;
}

// Jalankan saat halaman dimuat
ambilDataBarang();

// Cek apakah browser mendukung Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('Service Worker Berhasil Didaftarkan!', registration.scope);
            })
            .catch(err => {
                console.error('Service Worker Gagal:', err);
            });
    });
}
