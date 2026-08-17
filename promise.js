// // Promise
// // Object yang merepresentasikan kegagalan / keberhasilan sebuah event yang asynchronous di masa yang akan datang
// // janji (terpenuhi / ingkar)
// // janji di Promise disebut states (fulfilled / rejected / pending)
// // callback (resolve / reject / finally)
// //aksi (then / catch)

// // Contoh
// // let ditepati = true;
// // const janji1 = new Promise((resolve, reject) => {
// //     if(ditepati){
// //         resolve('Janji telah ditepati');
// //     }else {
// //         reject("Ingkar janji");
// //     }
// // });

// // janji1
// //     .then(response => console.log("Ok : " + response))
// //     .catch(response => console.log("Not Ok : " + response));

// // Contoh 2
// let ditepati = true;
// const janji2 = new Promise((resolve, reject) => {
//     if(ditepati){
//         setTimeout(() => {
//             resolve('Janji telah ditepati setelah beberapa waktu');
//         }, 2000);
//     }else {
//         setTimeout(()=>{
//             reject("Ingkar janji setelah beberapa waktu");
//         }, 2000);
//     }
// });

// console.log('mulai');
// // console.log(janji2.then(() => console.log(janji2)));
// janji2
//     .finally(() => console.log("selesai menunggu"))
//     .then(response => console.log("Ok : " + response))
//     .catch(response => console.log("Not Ok : " + response));
// console.log('selesai');



// // Promise.all()
// const film = new Promise(resolve => {
//     setTimeout(() => {
//         resolve([{
//             judul: 'The Notebook',
//             sutradara: 'idk',
//             pemeran: 'Ryam Gosling, Duta'
//         }]);
//     }, 1000);
// })

// const cuaca = new Promise(resolve => {
//     setTimeout(() => {
//         resolve([{
//             kota: 'Solo',
//             temp: 31,
//             pemeran: 'Cerah Berawan'
//         }]);
//     }, 500);
// })

// // film.then(response => console.log(response));
// // cuaca.then(response => console.log(response));

// Promise.all([film, cuaca])
//     // .then(response => console.log(response));
//     .then(response => {
//         const [film, cuaca] = response;
//         console.log(film);
//         console.log(cuaca);
//     });

// Contoh penerapan pembuatan promise dan penggunaan promise
// ==========================================
// 1. BAGIAN PEMBUATAN PROMISE (MENGGUNAKAN RESOLVE & REJECT)
// ==========================================
const ambilDataDariDatabase = new Promise((resolve, reject) => {
    // Kita simulasikan ada variabel status koneksi ke database
    let databaseTerhubung = true; 

    console.log("Mulai mengambil data... (Status: PENDING)");

    // Menggunakan setTimeout untuk mensimulasikan jeda waktu loading server (2 detik)
    setTimeout(() => {
        if (databaseTerhubung) {
            // Jika sukses, kita panggil resolve dan masukkan datanya ke dalam
            const dataUser = [
                { id: 1, nama: "Aris", role: "Frontend" },
                { id: 2, nama: "Dian", role: "Backend" }
            ];
            resolve(dataUser); // Status berubah menjadi FULFILLED
        } else {
            // Jika gagal, kita panggil reject dan masukkan pesan error-nya
            reject("Error: Gagal terhubung ke database server!"); // Status berubah menjadi REJECTED
        }
    }, 2000);
});


// ==========================================
// 2. BAGIAN PENGGUNAAN PROMISE (MENGGUNAKAN THEN & CATCH)
// ==========================================
ambilDataDariDatabase
    .then((hasilData) => {
        // Blok ini HANYA berjalan jika RESOLVE() di atas dipanggil
        console.log("Proses Berhasil! (Status: FULFILLED)");
        console.log("Data yang diterima:", hasilData);
        
        // Di sini kamu bisa melakukan looping untuk merender ke HTML
        hasilData.forEach(user => {
            console.log(`User: ${user.nama} bertugas sebagai ${user.role}`);
        });
    })
    .catch((pesanError) => {
        // Blok ini HANYA berjalan jika REJECT() di atas dipanggil
        console.log("Proses Gagal! (Status: REJECTED)");
        console.error(pesanError); 
    })
    .finally(() => {
        // Blok ini AKAN SELALU berjalan di paling akhir, sukses maupun gagal
        console.log("Selesai: Koneksi ke database ditutup.");
    });
