import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';
import pool from './config/database.js';
console.log("-----------------------------------------");
console.log("HAFIZADAKİ HOST:", process.env.DB_HOST);
console.log("HAFIZADAKİ PORT:", process.env.DB_PORT);
console.log("HAFIZADAKİ USER:", process.env.DB_USER);
console.log("HAFIZADAKİ NAME:", process.env.DB_NAME);
console.log("-----------------------------------------");
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`📡 Sunucu http://localhost:${PORT} adresinde yayında!`);
});
//===============================================================================================
app.get("/", (req, res) => {
  res.send(`MathEndPoint'e hoş geldiniz! <br> <br> 
    Query parametreleri değiştirerek hesaplama yapmak için lütfen şu adresi kullanın: <br> <br> 
    ==================================================== <br> <br> 
    http://localhost:3000/calculate?a=2&b=2&operator=add <br> <br>
    ==================================================== <br> <br> 
    Örnek olarak a=2, b=2 ve operator=add verilmiştir, yerine istediğiniz sayıları ve işlemi yazabilirsiniz. <br> <br> 
    İşlemler: add, subtract, multiply, divide <br> <br>
    ########################################################### <br> <br>
    İşleminizi terminalde görmek için math.js dosyasını terminalde şu şekilde çalıştırabilirsiniz: <br> <br>
    ==================================================== <br> <br>
    node math.js a b operator <br> <br>
    ==================================================== <br> <br>
    Örnek: node math.js 10 2 add <br> <br>
    Bu komut, 10 ile 2'yi toplayarak sonucu verecektir. <br> <br>
    Eğer hiçbir değer girmezseniz, varsayılan olarak a=2, b=2 ve operator=add kabul edilir ve sonucu 4 olarak görürsünüz! <br> <br>
    İyi kodlamalar!!!
    `);

});
// ========================================================
// Dört İşlem Endpoint'i Oluşturma
// ========================================================
// Burası internetten birisi "/calculate" adresine geldiğinde ne yapacağımızı söyler.
// "req" (request): Gelen istek ve içindeki verilerdir.
// "res" (response): Bizim karşı tarafa vereceğimiz cevaptır.
app.get('/calculate', (req, res) => {

  // QUERY PARAMETRELERİNİ OKUMA:
  // URL'in sonundaki "?a=10&b=2&operator=add" kısmını bilgisayar otomatik olarak "req.query" içine koyar.
  // Biz de oradaki "a" ve "b" string değerlerini alıp Number() fonksiyonu ile gerçek sayıya dönüştürüyoruz.
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  const operator = req.query.operator; // Gelen işlem adını (add, multiply vb.) okuyoruz.

  // HESAPLAMA BÖLÜMÜ:
  // "sonuc" adında boş bir kutu açıyoruz. İçini aşağıda gelen işleme göre dolduracağız.
  let sonuc;

  if (operator === 'add') sonuc = a + b;
  if (operator === 'subtract') sonuc = a - b;
  if (operator === 'multiply') sonuc = a * b;
  if (operator === 'divide') sonuc = a / b;

  // CEVAP VERME BÖLÜMÜ:
  // res.json() komutuyla karşı tarafa süslü parantezler içinde temiz bir veri paketi yolluyoruz.
  // Hem yaptığımız işlemi yazı olarak gösteriyoruz hem de bulduğumuz sonucu teslim ediyoruz.
  res.json({
    islem: `${a} ${operator} ${b}`,
    sonuc: sonuc
  });
});