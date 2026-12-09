[https://muhammedalperenturan-frontend.vercel.app](https://muhammedalperenturan-frontend.vercel.app)

# Kampüs Etkinlikleri — Full-Stack Monorepo (Sprint 1 – 11)

Bu proje deposu içerisinde React + TypeScript ön yüz (`frontend/`) ve Node.js + Express + MongoDB + JWT sunucu (`backend/`) katmanları yan yana konumlandırılmış olup HTTP/JSON üzerinden haberleşir.

## Öğrenci Bilgileri

- **Öğrenci Adı:** Muhammed Alperen Turan
- **Öğrenci No:** `2011012045`
- **Hesaplanan Ton:** `205` (`mod(2011012045, 360) = 205`)
- **Hesaplanan Font (Son hane 5):** `"Times New Roman", Times, serif`

---

## 🚀 Temiz Klonda Kurulum ve Çalıştırma

### 1. Backend (Express + MongoDB + JWT REST API)
```bash
cd backend
npm install
# .env.example dosyasını .env olarak kopyalayıp MONGODB_URI ve JWT_SECRET değerlerini girin
npm run seed
npm run dev
```
Sunucu `http://localhost:3000` adresinde çalışır ve `CORS_ORIGIN=http://localhost:5173` adresine izin verir.

### 2. Frontend (React + TypeScript + Vite + Axios)
Ayrı bir terminalde:
```bash
cd frontend
npm install
# .env.example dosyasını .env olarak kopyalayın (VITE_API_BASE_URL=http://localhost:3000)
npm run dev
```
Ön yüz `http://localhost:5173` adresinde açılır.

---

## 📁 Proje Klasör Yapısı

```
kampus-etkinlik/
├── frontend/                     # React + TypeScript + Vite + Axios (Sprint 4-6, 11)
│   ├── src/
│   │   ├── api/                  # client.ts, event-service.ts, auth-service.ts
│   │   ├── components/           # layout (ProtectedRoute dahil), events, forms
│   │   ├── context/              # AuthContext.tsx, EventsContext.tsx
│   │   ├── pages/                # 10 sayfa (yükleniyor, hata, boş durum ve yetki destekli)
│   │   ├── types/                # campus-event.ts (_id, owner, User)
│   │   └── utils/                # format-date.ts (GG-AA-YYYY <-> YYYY-AA-GG), validate-event.ts
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── backend/                      # Node.js + Express + Mongoose + JWT (Sprint 7-11)
│   ├── src/
│   │   ├── config/               # database.js
│   │   ├── controllers/          # auth-controller.js, event-controller.js
│   │   ├── data/                 # seed-events.js (GG-AA-YYYY tarihli, geçmiş + gelecek 6 etkinlik)
│   │   ├── middleware/           # auth.js (Bearer JWT doğrulama)
│   │   ├── models/               # user-model.js, event-model.js (+ owner)
│   │   ├── routes/               # auth-routes.js, event-routes.js
│   │   ├── utils/                # date.js (parseDate, formatDate, todayStart)
│   │   ├── app.js                # Express app, CORS_ORIGIN ve hata yakalayıcılar
│   │   ├── seed.js               # Seed kullanıcısı ve etkinlikleri yükleyici
│   │   └── server.js             # JWT_SECRET kontrolü ve sunucu başlatıcı
│   ├── requests/                 # kampus-api.json & run-results.json
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

---

## 📡 Backend REST API Sözleşmesi (Sprint 9 – 11)

| Method | Endpoint | Yetki | Amaç | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Açık | Sunucu sağlık kontrolü (`student: "2011012045"`) | `200` | — |
| **POST** | `/auth/register` | Açık | Kullanıcı kaydı (`bcrypt` hash, `passwordHash` gizli) | `201` | `400, 409` |
| **POST** | `/auth/login` | Açık | Kullanıcı girişi (`{ token, user }`) | `200` | `400, 401` |
| **GET** | `/auth/me` | Bearer JWT | Mevcut oturum kullanıcısı | `200` | `401` |
| **GET** | `/events` | Açık | Etkinlik listesi (`?search=` ve `?category=`) | `200` | — |
| **GET** | `/events/upcoming` | Açık | Yaklaşan etkinlikler (`date >= today`) | `200` | — |
| **GET** | `/events/:id` | Açık | Tekil etkinlik detayı | `200` | `404` |
| **POST** | `/events` | Bearer JWT | Yeni etkinlik oluşturma (`owner` token'dan) | `201` | `400, 401` |
| **PATCH** | `/events/:id` | Sahip JWT | Etkinlik güncelleme (sadece sahibi) | `200` | `400, 401, 403, 404` |
| **DELETE** | `/events/:id` | Sahip JWT | Etkinlik silme (sadece sahibi, `204` boş gövde) | `204` | `401, 403, 404` |
