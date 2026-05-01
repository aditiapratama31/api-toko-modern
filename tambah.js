// ============================================================
// tambah.js — Logika Gabungan Form & List
// ============================================================

const form = document.getElementById('form-tambah');
const pesanElement = document.getElementById('pesan');
const btnSubmit = document.getElementById('btn-submit');
const tabelBarang = document.getElementById('tabel-barang');
const loadingIndicator = document.getElementById('loading');

// Format angka ke Rupiah
function formatRupiah(angka) {
    if (isNaN(angka)) return 'Rp 0';
    return 'Rp ' + Number(angka).toLocaleString('id-ID');
}

// -------------------------------------------------------
// FUNGSI 1: Ambil data dari API dan tampilkan di tabel
// -------------------------------------------------------
async function ambilData() {
    loadingIndicator.classList.remove('hidden');
    
    try {
        const response = await fetch('../api-toko/get_barang.php');
        const hasil = await response.json();

        if (hasil.status === 'success') {
            const data = hasil.data;
            
            // Render Tabel
            let html = '';
            let totalHarga = 0;

            data.forEach((item, index) => {
                totalHarga += parseInt(item.harga);
                html += `
                    <tr class="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                        <td class="py-5 text-slate-300 font-bold text-[10px] tracking-tighter">${String(index + 1).padStart(2, '0')}</td>
                        <td class="py-5">
                            <div class="flex items-center gap-3">
                                <div class="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-[#0e86a8] transition-colors"></div>
                                <span class="font-bold text-slate-700 tracking-tight">${item.nama_barang}</span>
                            </div>
                        </td>
                        <td class="py-5 text-right font-extrabold text-[#0e86a8] tracking-tight">${formatRupiah(item.harga)}</td>
                    </tr>
                `;
            });

            tabelBarang.innerHTML = html;
            
            // Update Stats
            document.getElementById('stat-total').textContent = data.length;
            
            const rataRata = data.length > 0 ? totalHarga / data.length : 0;
            document.getElementById('stat-rata').textContent = formatRupiah(rataRata);

        } else {
            console.error('API Error:', hasil.message);
        }
    } catch (error) {
        console.error('Fetch Error:', error);
    } finally {
        loadingIndicator.classList.add('hidden');
    }
}

// -------------------------------------------------------
// FUNGSI 2: Handle submit form tambah barang
// -------------------------------------------------------
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = {
        nama_barang: formData.get('nama_barang'),
        harga: formData.get('harga')
    };

    // UI Feedback
    btnSubmit.disabled = true;
    const originalText = btnSubmit.innerHTML;
    btnSubmit.innerHTML = 'Menyimpan...';

    try {
        const response = await fetch('../api-toko/tambah_barang.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const hasil = await response.json();

        pesanElement.classList.remove('hidden', 'text-red-500', 'text-green-500');
        if (hasil.status === 'success') {
            pesanElement.textContent = '✓ ' + hasil.pesan;
            pesanElement.classList.add('text-green-500');
            form.reset();
            
            // Refresh data tabel otomatis!
            ambilData();
        } else {
            pesanElement.textContent = '⚠ ' + hasil.pesan;
            pesanElement.classList.add('text-red-500');
        }

    } catch (error) {
        pesanElement.classList.remove('hidden');
        pesanElement.classList.add('text-red-500');
        pesanElement.textContent = '⚠ Gagal terhubung ke server.';
    } finally {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalText;
        
        // Sembunyikan pesan setelah 3 detik
        setTimeout(() => {
            pesanElement.classList.add('hidden');
        }, 3000);
    }
});

// Jalankan ambilData saat halaman dibuka
ambilData();
