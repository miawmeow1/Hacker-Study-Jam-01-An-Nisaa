// ============================================================
// STARTER KIT TUGAS STUDY JAM 1 - SCRIPT.JS
// Kembangkan interaksi tombol di bawah sesuai kreativitasmu!
// ============================================================

const judul   = document.getElementById("judul");
const btnSapa = document.getElementById("btnSapa");
const pesan   = document.getElementById("pesan");

let jumlahKlik = 0;

btnSapa.addEventListener("click", () => {
    jumlahKlik = jumlahKlik + 1;

    // TODO: Ubah teks sapaan atau tambahkan aksi interaktif lainnya di sini
    if (jumlahKlik === 1) {
        pesan.textContent = "Halo! Terima kasih sudah berkunjung ke profil " + judul.textContent + ".";
    } else {
        pesan.textContent = "Tombol sudah diklik sebanyak " + jumlahKlik + " kali.";
    }

    console.log("Tombol diklik:", jumlahKlik);
});
