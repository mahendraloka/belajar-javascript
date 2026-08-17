// Cara membuat object dengan javascript

// 1. Object Literal
let mahasiswa = {
    nama : "Duta",
    lulus : true,
    IPSemester : [2.90, 3.10, 3.25, 2.88, 3.04],
    IPKumulatif : function(){
        let total = 0;
        let ips = this.IPKumulatif;
        for(let i = 0; i < ips.length; i++){
            total += ips[i];
        }
        return total/ips.length;
    }
}

mahasiswa.IPKumulatif();

//contoh object
let mhs = {
    nama : "Duta",
    umur : 22,
    ips : [3.40, 4.00, 3.66, 3.72],
    alamat : {
        jalan : "Jln. klklk no. 123",
        kota : "Solo",
        provinsi : "Jateng"
    }
};
