[https://muhammedalperenturan-frontend.vercel.app](https://muhammedalperenturan-frontend.vercel.app)

# Kampüs Etkinlikleri — Frontend (Sprint 11: Full-Stack API Entegrasyonu)

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
```bash
cd frontend
npm install
```

2. `.env.example` dosyasını `.env` olarak kopyalayın:
```env
VITE_API_BASE_URL=http://localhost:3000
```

3. Geliştirme sunucusunu başlatın (backend çalışır durumdayken):
```bash
npm run dev
```

Üretim derlemesi almak için:
```bash
npm run build
npm run preview
```

## Özellikler (Sprint 11)
- **Ortak Axios İstemcisi (`src/api/client.ts`)**: `VITE_API_BASE_URL` ve JWT request interceptor (`Authorization: Bearer <token>`).
- **Gerçek API Veri Akışı (`src/api/event-service.ts` & `auth-service.ts`)**: Tüm sahte veriler (`src/data/`) kaldırıldı; yaklaşan etkinlikler (`/events/upcoming`), arama/kategori filtreleri (`/events?search=...&category=...`), detay, ekleme, düzenleme ve silme API üzerinden çalışır.
- **Üç Durum Yönetimi**: Veri yüklenirken `"Yükleniyor..."`, liste boşken `"Henüz etkinlik yok."`, sunucu hatalarında `role="alert"` kutusu.
- **Oturum ve Yetki (`AuthContext` & `ProtectedRoute`)**: Kayıt, giriş, `localStorage` üzerinden yenilemede korunan oturum (`/auth/me`), korumalı yönetim/ekleme/düzenleme sayfaları ve yalnızca etkinlik sahibine görünen **Düzenle / Sil** düğmeleri.
