// Callback
// Synchronous Callback
// Fungsi utama yang menerima callback
function sapaPengguna(nama, callback) {
    const teksSapaan = `Halo, ${nama}!`;
    // Eksekusi callback secara synchronous
    callback(teksSapaan); 
  }
  
  // Fungsi callback-nya
  function cetakLog(pesan) {
    console.log(`[LOG]: ${pesan}`);
  }
  
  // Eksekusi
  sapaPengguna("Budi", cetakLog);
  // Output: [LOG]: Halo, Budi!


// Asynchronous Callback
// Simulasi mengambil data dari server (butuh waktu 2 detik)
function ambilDataUser(id, callback) {
    console.log("Sedang mengambil data dari server...");
    
    setTimeout(() => {
      // Data berhasil diambil setelah 2 detik
      const user = { id: id, nama: "Andi", role: "Developer" };
      // Eksekusi callback untuk memproses data
      callback(user);
    }, 2000);
  }
  
  // Fungsi callback untuk memproses data user
  function tampilkanProfil(data) {
    console.log(`Data Diterima! Nama: ${data.nama}, Pekerjaan: ${data.role}`);
  }
  
  // Eksekusi
  ambilDataUser(101, tampilkanProfil);
  console.log("Mengecek aktivitas lain..."); // Baris ini jalan duluan!
  
  /* Output:
  Sedang mengambil data dari server...
  Mengecek aktivitas lain...
  (Menunggu 2 detik)
  Data Diterima! Nama: Andi, Pekerjaan: Developer
  */