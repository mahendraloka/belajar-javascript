let penumpang = ["Satria","Duta","Mahendraloka","Madrid"];
const hapusPenumpang = function(namaPenumpang, penumpang){
    if(penumpang.length == 0){
        console.log("Tidak ada penumpang di dalam");
    }
    else{
        for(let i = 0; i < penumpang.lenght; i++){
            if(penumpang[i] == namaPenumpang){
                penumpang[i] = undefined;
                return penumpang;
            }
            else if(penumpang[i] == namaPenumpang){
                console.log("Tidak ada penumpang bernama: " + namaPenumpang);
                return penumpang;
            }
        }
    }
}
