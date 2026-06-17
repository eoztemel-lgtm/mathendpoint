import pg from 'pg';

//BURADAN SONRASI COPY PASTE

// 2. Bir havuz (Pool) oluştur
const pool = new pg.Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// 3. Bağlantıyı test et ve konsola yazdır
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Veritabanına bağlanırken hata oluştu:', err.stack);
  } else {
    console.log('✅ PostgreSQL veritabanına başarıyla bağlanıldı! Zaman:', res.rows[0].now);
  }
});

// 4. Bu havuzu diğer dosyalarda (Controller veya Service) kullanabilmek için dışarı aktar
export default pool;