<?php
include "koneksi.php";

// Buat tabel jika belum ada
$sql_create = "CREATE TABLE IF NOT EXISTS barang (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    nama_barang VARCHAR(100) NOT NULL,
    harga INT(11) NOT NULL
)";
mysqli_query($koneksi, $sql_create);

// Cek apakah tabel kosong sebelum insert agar tidak double
$cek = mysqli_query($koneksi, "SELECT * FROM barang");
if (mysqli_num_rows($cek) == 0) {
    // Masukkan data sesuai praktikum
    $sql_insert = "INSERT INTO barang (nama_barang, harga) VALUES ('Laptop Asus', 15000000)";
    mysqli_query($koneksi, $sql_insert);
    echo "Data berhasil ditambahkan otomatis!";
} else {
    echo "Data sudah ada!";
}
?>
