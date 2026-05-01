<?php

// 1. Mengambil kunci gudang (koneksi)
include "koneksi.php";

// Menangkap paket JSON yang dikirim melalui javascript
$json_data = file_get_contents("php://input");

$data = json_decode($json_data, true);

// cek apakah ada isinya atau tidak
if(isset($data['nama_barang']) && isset($data['harga'])) {
    $nama = mysqli_real_escape_string($koneksi, $data['nama_barang']);
    $harga = mysqli_real_escape_string($koneksi, $data['harga']);

    // simpan ke database
    $query = "INSERT INTO barang (nama_barang, harga) VALUES ('$nama', '$harga')";

    if(mysqli_query($koneksi, $query)) {
        echo json_encode(["status"  => "success", "pesan" => "Data berhasil ditambahkan"]);
    } else {
        echo json_encode(["status" => "error", "pesan" => "Data gagal ditambahkan"]);
    }
} else {
    echo json_encode(["status" => "error", "pesan" => "Data tidak lengkap"]);
}

?>