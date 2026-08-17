// Spread Operator
// Memecah iterables menjadi single element

// Contoh
// const mhs = ['satria', 'duta', 'mahendraloka'];
// console.log(...mhs);

// Menggabungkan 2 array
// Jika menggunakan spread bisa menyisipkan elemen pada array
// const mhs = ['satria', 'duta', 'mahendraloka'];
// const dosen = ['jamal', 'udin', 'musiala'];
// const orang = [...mhs, ...dosen];

// Menyisipkan elemen
// const orang = [...mhs, 'owi', ...dosen];
// Bisa juga menggunakan concat tetapi tidak bisa menyisipkan element
// const orang1 = mhs.concat(dosen);
// console.log(orang1);

// Meng-copy array
const mhs = ['satria', 'duta', 'mahendraloka'];
const mhs1 = [...mhs];
mhs1[0] = 'jamal';
console.log(mhs1);