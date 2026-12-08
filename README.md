# Asisten Lamaran Kerja

Asisten Lamaran Kerja adalah ekstensi browser Chrome/Edge Manifest V3 yang membantu pencari kerja mengisi atau menyalin data lamaran dengan lebih cepat.

Saat ini proyek masih dalam tahap pengembangan terbuka dan dapat diperbarui untuk mendukung pengisian formulir dengan lebih akurat di berbagai situs lowongan kerja.

## Fitur Saat Ini

- Menyimpan data lamaran pribadi dalam variabel `myData`
- Menampilkan data di popup ekstensi
- Menyalin setiap data dengan satu klik
- Menambahkan menu klik kanan **Isi Formulir Lamaran Kerja**
- Mencoba mengisi input dan textarea berdasarkan ID, nama, placeholder, atau label ARIA

## Konfigurasi Data Pribadi

> [!WARNING]
> Jangan pernah memasukkan data asli lalu membagikan atau mengunggah file proyek yang sudah berisi data tersebut.

Sebelum menggunakan proyek, isi variabel `myData` dengan data Anda:

1. Buka `popup.js` dan isi objek `myData`.
2. Buka `background.js` dan isi objek `myData` yang sama.

Contoh:

```javascript
const myData = {
  nama: "Nama Lengkap",
  firstName: "Nama",
  lastName: "Belakang",
  email: "nama@email.com",
  telepon: "081234567890",
  alamat: "Alamat Anda",
  domisili: "Kota Anda",
  province: "Provinsi Anda",
  linkedin: "https://linkedin.com/in/username",
  github: "https://github.com/username",
  nik: "Nomor identitas Anda",
  University: "Nama universitas",
  major: "Program studi",
  GPA: "3.50",
  judulSkripsi: "Judul skripsi"
};
```

Kosongkan field yang tidak digunakan. Jangan lanjutkan konfigurasi atau berkontribusi ke repositori publik sampai Anda yakin bahwa `popup.js` dan `background.js` tidak berisi data pribadi Anda.

## Instalasi untuk Pengembangan

1. Clone atau unduh repositori ini.
2. Isi `myData` di `popup.js` dan `background.js`.
3. Buka Chrome atau Microsoft Edge.
4. Buka halaman ekstensi:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
5. Aktifkan **Developer mode**.
6. Klik **Load unpacked**.
7. Pilih folder proyek ini.

## Cara Menggunakan

### Menyalin Data dari Popup

1. Klik ikon ekstensi di toolbar browser.
2. Pilih tombol **Salin** pada data yang ingin digunakan.

### Mengisi Form dengan Menu Klik Kanan

1. Buka halaman formulir lamaran kerja.
2. Klik kanan pada halaman atau kolom input.
3. Pilih **Isi Formulir Lamaran Kerja**.

Fungsi ini menggunakan pencocokan berdasarkan nama field umum. Situs dengan struktur formulir yang khusus mungkin memerlukan pembaruan pemetaan atau dukungan tambahan.

## Keamanan dan Privasi

- Data pribadi disimpan langsung di kode sumber dan tidak dikirim ke server oleh fitur saat ini.
- Jangan membagikan salinan kode, tangkapan layar, backup, atau pull request yang berisi nilai `myData`.
- Hapus atau kosongkan data pribadi sebelum mencantumkannya sebagai contoh dalam issue atau dokumentasi.
- Periksa kembali setiap situs dan formulir sebelum mengirim lamaran.
- Ekstensi hanya mencoba mengisi field yang dikenali; pengguna tetap bertanggung jawab memeriksa seluruh formulir sebelum submit.

## Rencana Pengembangan

Beberapa peningkatan yang direncanakan:

- Penyimpanan data yang lebih aman menggunakan opsi browser
- Dukungan pemetaan field yang lebih akurat
- Konfigurasi profil untuk beberapa CV atau data lamaran
- Dukungan situs lowongan yang lebih banyak
- Deteksi field yang lebih baik dan tidak mengubah input yang tidak dikenali
- Pengaturan yang dapat digunakan melalui halaman ekstensi
- Mode khusus agar data tidak tersimpan langsung di source code

## Kontribusi

Kontribusi terbuka untuk pengembangan:

1. Gunakan data contoh atau data palsu saat menguji fitur.
2. Jangan sertakan alamat, NIK, nomor telepon, email, atau informasi pribadi lain dalam perubahan atau log.
3. Buat pull request yang fokus pada satu perbaikan atau fitur.
4. Jelaskan cara menguji perubahan dan situs yang digunakan untuk pengujian.

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file [LICENSE](./LICENSE) untuk ketentuan penggunaan, modifikasi, dan distribusi.
