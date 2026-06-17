// Node.js'in oluşturduğu listeden index numaralarına göre verileri çekiyoruz:
// [0](node) ve [1](math.js) sistem bilgileridir. 
// O yüzden senin yazdığın değerleri [2], [3] ve [4]. koltuklardan yakalıyoruz.
const { 2: a, 3: b, 4: operator } = process.argv;

// URL'i oluşturup sunucuya istek atıyoruz.
// Eğer terminale hiçbir şey yazmazsan otomatik olarak a=2, b=2 ve operator=add kabul edilir (|| sayesinde).
const response = await fetch(`http://localhost:3000/calculate?a=${a || 2}&b=${b || 2}&operator=${operator || 'add'}`);

// Gelen cevabı JSON formatına çevirip konsola basıyoruz.
const data = await response.json();
console.log(data);