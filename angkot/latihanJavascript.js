let penumpang =[];

const tambahPenumpang = function(namaPenumpang, penumpang){
    //jika angkot kosong
    if(penumpang.length == 0){
        //menambahkan penumpang
        penumpang.push(namaPenumpang);
        //kembalikan isi array & keluar dari function
        return penumpang;
    }else{
        //telusuri kursi dari awal
        for(let i = 0; i < penumpang.length; i++){
            //jika ada kursi kosong
            if(penumpang[i] == undefined){
                penumpang[i] = namaPenumpang;
                return penumpang;
            }
            //jika sudah ada nama yang sama
            else if(penumpang[i] == namaPenumpang){
                console.log(namaPenumpang + " sudah naik ke angkot");
                return penumpang;
            }
            //jika seluruh kursi terisi
            else if(i == penumpang.length - 1){
                penumpang.push(namaPenumpang);
                return penumpang;
            }
        }
    }
}

const hapusPenumpang = function(namaPenumpang, penumpang){
    if(penumpang.length == 0 || penumpang.every(kursi => kursi === undefined)){
        console.log("Tidak ada penumpang di dalam");
        penumpang.length = 0;
        return penumpang;
    }
    else{
        for(let i = 0; i < penumpang.length; i++){
            if(penumpang[i] == namaPenumpang){
                penumpang[i] = undefined;
                return penumpang;
            }
            else if(i == penumpang.length - 1){
                console.log("Tidak ada penumpang bernama: " + namaPenumpang);
                return penumpang;
            }
        }
    }
}

