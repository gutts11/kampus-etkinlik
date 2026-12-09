# Kampüs Etkinlikleri — Backend REST API (Sprint 9: Tam CRUD ve Sorgular)

Express.js ve Mongoose (MongoDB) ile geliştirilmiş tam CRUD ve sorgu mimarisine sahip REST API sunucusu.

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
```bash
cd backend
npm install
```

2. Ortam değişkenlerini ayarlayın (`.env.example` dosyasını `.env` olarak kopyalayıp `MONGODB_URI` adresinizi girin):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/kampus
```

3. Örnek verileri veritabanına ekleyin (Seed):
```bash
npm run seed
```

4. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

## REST Sözleşmesi (API Endpoints)

| Method | Endpoint | Amaç | Başarılı Status | Hata Status | Durum |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Sunucu sağlık kontrolü ve öğrenci no (`2011012045`) | `200 OK` | — | çalışıyor |
| **GET** | `/events` | Etkinlik listesi (`?search=` ve `?category=` destekli) | `200 OK` | — | çalışıyor |
| **GET** | `/events/upcoming` | Bugün ve sonrası yaklaşan etkinlikler (tarihe göre sıralı) | `200 OK` | — | çalışıyor |
| **GET** | `/events/:id` | MongoDB `_id` değerine göre tekil etkinlik getirir | `200 OK` | `404 Not Found` | çalışıyor |
| **POST** | `/events` | Yeni etkinlik oluşturur (`GG-AA-YYYY` tarih biçimi) | `201 Created` | `400 Bad Request` | çalışıyor |
| **PATCH** | `/events/:id` | Etkinliğin gönderilen alanlarını günceller | `200 OK` | `400, 404` | çalışıyor |
| **DELETE** | `/events/:id` | Etkinliği siler (gövde yok) | `204 No Content` | `404 Not Found` | çalışıyor |

### Hata Yanıt Formatı
```json
{
  "error": {
    "message": "Event not found"
  }
}
```
