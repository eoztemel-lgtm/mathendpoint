function testVarLet() {
    var x = 1; // scope dışında tanımlandı
    if (true) {
        var x = 2; // aynı değişkeni yeniden tanımlar
        console.log(x); // 2
    }
    console.log(x); // 2

    let y = 1; // scope dışında tanımlandı
    if (true) {
        let y = 2; // farklı bir değişken oluşturur
        console.log(y); // 2
    }
    console.log(y); // 1

    //scope içinde tanımlama
    if (true) {
        var a = 3;
        console.log(a); // 3
    }
    console.log(a); // 3
    if (true) {
        let b = 4;
        console.log(b); // 4
    }
    console.log(b); // b tanımlanmadı hatası verir

}
testVarLet();