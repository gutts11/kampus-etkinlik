# Kampüs Etkinlikleri — Backend REST API (Sprint 10: Kayıt, Giriş ve JWT)

Express.js, Mongoose (MongoDB), `bcryptjs` ve `jsonwebtoken` (JWT) ile geliştirilmiş tam CRUD, kimlik doğrulama ve sahiplik (ownership) mimarisine sahip REST API sunucusu.

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
```bash
cd backend
npm install
```

2. Ortam değişkenlerini ayarlayın (`.env.example` dosyasını `.env` olarak kopyalayıp değerleri girin):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/kampus
JWT_SECRET=change_this_to_a_long_random_secret_string
JWT_EXPIRES_IN=1h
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

| Method | Endpoint | Yetki | Amaç | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Açık | Sunucu sağlık kontrolü ve öğrenci no (`2011012045`) | `200` | — |
| **POST** | `/auth/register` | Açık | Yeni kullanıcı kaydı (`passwordHash` gizlenir) | `201` | `400, 409` |
| **POST** | `/auth/login` | Açık | Giriş ve JWT üretimi (`{ token, user }`) | `200` | `400, 401` |
| **GET** | `/auth/me` | Bearer JWT | Token sahibinin kullanıcı bilgisini döndürür | `200` | `401` |
| **GET** | `/events` | Açık | Etkinlik listesi (`?search=` ve `?category=` destekli) | `200` | — |
| **GET** | `/events/upcoming` | Açık | Bugün ve sonrası yaklaşan etkinlikler | `200` | — |
| **GET** | `/events/:id` | Açık | Tekil etkinlik detayı | `200` | `404` |
| **POST** | `/events` | Bearer JWT | Yeni etkinlik oluşturur (`owner` token'dan alınır) | `201` | `400, 401` |
| **PATCH** | `/events/:id` | Sahip JWT | Etkinliği günceller (yalnızca sahibi) | `200` | `400, 401, 403, 404` |
| **DELETE** | `/events/:id` | Sahip JWT | Etkinliği siler (yalnızca sahibi, gövde yok) | `204` | `401, 403, 404` |
