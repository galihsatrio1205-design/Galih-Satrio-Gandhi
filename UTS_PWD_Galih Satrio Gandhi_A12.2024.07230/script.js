/*
  script.js
  Menambahkan interaktivitas dasar dengan JavaScript
  Fitur: Tombol menampilkan pesan dan mengubah warna latar
*/

document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("pesanBtn");

  btn.addEventListener("click", function () {
    alert("Halo, Galih Satrio Gandhi! Selamat mengerjakan UTS.");
    // Ganti warna latar acak setiap tombol ditekan
    const warna = ["#E3F2FD", "#BBDEFB", "#90CAF9", "#64B5F6"];
    document.body.style.backgroundColor = warna[Math.floor(Math.random() * warna.length)];
  });
});
