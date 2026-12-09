# Project memory

## Product intent & audience

- Site, kullanıcıların WhatsApp kanalına erişim sağlamasına aracılık eden bir tanıtım/erişim portalı.
- Kullanıcılar video yükleyebiliyor; yüklenen videolar admin panelinde onaylanmak üzere kuyruğa düşüyor; ziyaretçiler yalnızca onaylı videoları görebiliyor.
- Proje orijinalde Lovable ile yapılmış; mevcut ortamda geliştirilmeye devam ediliyor (Vite + React + Supabase).

## Brand personality & voice

- "Türkiyenin Stickeri" markası altında Türkçe içerik; samimi, yönlendirici bir ton.
- Admin iletişimi de Türkçe yürütülüyor.

## Visual design & UX direction

- Admin panelinde sekmeli yapı: Bekleyen / Onaylanan / Reddedilen kuyrukları.
- Admin panel yetenekleri: video izleme, başlık ve gönderen adı düzenleme, onaylama, reddetme, silme.
- Tek giriş sayfası deseni tercih ediliyor: `/auth` üzerinden tek görünüm; çoklu OAuth butonları (Google/Lovable) kaldırıldı — çalışmadığı için e-posta + şifre girişine geçildi.
- Sıfırdan sayfa yazmak yerine mevcut görünümü koruyup giriş mantığını değiştirmek tercih edildi.

## Decisions, constraints & rationale

- Yayınlanan sitede Google/Lovable OAuth girişlerinin çalışmama nedeni: proje Supabase veritabanı tamamen boştu (tablolar, storage, kullanıcılar yok) ve Lovable'ın kendi OAuth sistemi bu ortamda çalışmıyor.
- Veritabanı sıfırdan kuruldu: video gönderme tabloları, beğeni sistemi, video dosyaları için storage bucket, admin rol/yetki sistemi (RLS ile ziyaretçiler sadece onaylı videoları görebilir).
- Lovable/Google OAuth kaldırılıp e-posta + şifre kimlik doğrulamasına geçildi (Supabase Auth).
- Yönetici hesabı oluşturuldu: `admin@turkiyeninstickeri.com` / `Sticker2026!` — giriş `/auth` üzerinden. Kullanıcıya şifreyi değiştirmesi önerildi.
- npm peer-deps çakışmaları `--legacy-peer-deps` benzeri bayrakla aşıldı; tekrar gerekebilir.
- Derleme ve testler sorunsuz geçti.

## Open questions & assumptions

- Kullanıcı şifreyi değiştirdi mi / değiştirmek ister mi?
- Yeniden yayınlandıktan sonra admin girişi ve video onay akışının canlıda çalıştığı doğrulanmadı — kullanıcı geri bildirimi bekleniyor.
- Google OAuth ileride tekrar istenirse Supabase tarafında provider yapılandırması gerekir.