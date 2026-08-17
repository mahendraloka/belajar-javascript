// Latihan High Order Function
// Filter, Map, dan Reduce

// Ambil semua elemen video
const videos = Array.from(document.querySelectorAll("[data-duration]"));

// Pilih hanya yang "JAVASCRIPT LANJUTAN"
let jsLanjutan = videos.filter(video => video.textContent.includes("JAVASCRIPT LANJUTAN"))

    // Ambil durasi masing masing video
    .map(item => item.dataset.duration)

    // Ubah durasi menjadi int, ubah menit menjadi detik
    .map(waktu => {
        // 10L30 -> [10, 30] menjadi seperti ini menggunakan split
        const parts = waktu.split(":").map(part => parseFloat(part));
        return (parts[0] * 60) + parts[1];
    })

    // Jumlahkan semua detik
    .reduce((total, detik) => total + detik);

// Ubah formatnya jadi jam menit detik
const jam = Math.floor(jsLanjutan / 3600);
jsLanjutan = jsLanjutan - jam * 3600;
const menit = Math.floor(jsLanjutan / 60);
const detik = jsLanjutan - menit * 60;

// Simpan di DOM
const pDurasi = document.querySelector(".total-durasi");
pDurasi.textContent = `${jam} Jam, ${menit} Menit, ${detik} Detik.`;
const jmlVideo = videos.filter(video => video.textContent.includes("JAVASCRIPT LANJUTAN")).length;
const pJmlVideo = document.querySelector(".jumlah-video");
pJmlVideo.textContent = `${jmlVideo} Video.`;