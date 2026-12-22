# Simulator Teori Himpunan — Pra UAS Matematika Diskrit

## Menjalankan aplikasi
Buka `index.html` langsung di browser modern. Tidak memerlukan instalasi atau internet.

## Penggunaan
1. Masukkan anggota U, A, dan B, dipisahkan koma.
2. Anggota A dan B idealnya termasuk dalam U. Peringatan muncul jika tidak.
3. Pilih operasi himpunan; hasil, kardinalitas, penjelasan, dan Diagram Venn diperbarui.
4. Tekan **Mulai Quiz** untuk mengerjakan lima soal. Jawaban dan pembahasan muncul langsung.
5. Nilai tersimpan lokal di browser, maksimal 10 nilai terakhir. Data tidak dikirim ke server.

## Struktur
- `index.html`: struktur antarmuka.
- `css/style.css`: tampilan, animasi, responsif, dan gaya cetak.
- `js/app.js`: validasi, operasi himpunan, dan Diagram Venn.
- `js/quiz.js`: quiz dan penyimpanan riwayat nilai.
- `locales/`: berkas teks terjemahan.
- `assets/`: aset tambahan.

## Catatan
Input anggota diperlakukan sebagai teks (contoh angka atau huruf sederhana). Duplikasi dihapus otomatis. Komplemen dihitung relatif terhadap U.
