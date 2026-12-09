# Kampüs Etkinlikleri — Backend REST API (Sprint 9, 10 & 11)

Express.js, Mongoose (MongoDB), `bcryptjs`, `jsonwebtoken` (JWT) ve kısıtlı `CORS_ORIGIN` ile geliştirilmiş tam CRUD, kimlik doğrulama ve sahiplik (ownership) mimarisine sahip REST API sunucusu.

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
```bash
cd backend
npm install
```

2. Ortam değişkenlerini ayarlayın (`.env.example` dosyasını `.env` olarak kopyalayıp kendi değerlerinizi girin):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/kampus
JWT_SECRET=change_this_to_a_long_random_secret_string
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
```

3. Örnek kullanıcı ve etkinlikleri veritabanına ekleyin (Seed):
```bash
npm run seed
```

4. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

## REST Sözleşmesi (API Endpoints)

| Method | Endpoint | Yetki | Amaç | Başarılı | Hata | Durum |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Açık | Sunucu sağlık kontrolü ve öğrenci no (`2011012045`) | `200` | — | çalışıyor |
| **POST** | `/auth/register` | Açık | Yeni kullanıcı kaydı (`passwordHash` gizlenir) | `201` | `400, 409` | çalışıyor |
| **POST** | `/auth/login` | Açık | Giriş ve JWT üretimi (`{ token, user }`) | `200` | `400, 401` | çalışıyor |
| **GET** | `/auth/me` | Bearer JWT | Token sahibinin kullanıcı bilgisini döndürür | `200` | `401` | çalışıyor |
| **GET** | `/events` | Açık | Etkinlik listesi (`?search=` ve `?category=` destekli) | `200` | — | çalışıyor |
| **GET** | `/events/upcoming` | Açık | Bugün ve sonrası yaklaşan etkinlikler | `200` | — | çalışıyor |
| **GET** | `/events/:id` | Açık | Tekil etkinlik detayı | `200` | `404` | çalışıyor |
| **POST** | `/events` | Bearer JWT | Yeni etkinlik oluşturur (`owner` token'dan alınır) | `201` | `400, 401` | çalışıyor |
| **PATCH** | `/events/:id` | Sahip JWT | Etkinliği günceller (yalnızca sahibi) | `200` | `400, 401, 403, 404` | çalışıyor |
| **DELETE** | `/events/:id` | Sahip JWT | Etkinliği siler (yalnızca sahibi, gövde yok) | `204` | `401, 403, 404` | çalışıyor |

### Hata Yanıt Formatı
```json
{
  "error": {
    "message": "Event not found"
  }
}
```
