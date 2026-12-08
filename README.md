# Turkish Sticker Daily

Ziyaretçileri WhatsApp kanalıma katılmaya ikna edecek, yüksek dönüşüm odaklı, modern ve premium bir tek sayfalık açılış sayfası (landing page) tasarla. Tasarım dili Apple ve Linear benzeri modern UI/UX standartlarında, sade ama derinlikli olsun.
Görsel Atmosfer ve Renk Paleti:
• Arka Plan: Derin koyu mod (#090D10) zemin üzerinde, merkeze doğru çok hafif yayılan zümrüt yeşili (#25D366 - %8 opaklık) yumuşak bir radyal ışık parlaması (ambient glow) ve çok ince bir nokta ızgara (dot-grid) dokusu kullan.
• Ana Kart (Glassmorphism): Ekranın tam ortasında max-width: 440px genişliğinde, yarı saydam koyu cam efektli (backdrop-filter: blur(16px)), 1px solid rgba(255, 255, 255, 0.08) kenarlıklı ve derin gölgeli, 24px köşe yuvarlatmalı şık bir kart tasarla.
• Tipografi: Modern ve okunaklı sans-serif font ailesi (Inter veya Plus Jakarta Sans) kullan. Başlıklar keskin, açıklamalar göz yormayan açık gri (#94A3B8) tonda olsun.
Kart İçi Yerleşim ve Bileşenler (Yukarıdan Aşağıya):
1. Canlı Durum Rozeti (Badge): Kartın en üstünde, içinde yanıp sönen yeşil nokta animasyonu (pulse) olan, "Resmi WhatsApp Kanalı" yazılı minimal bir hap rozet (pill badge) yer alsın.
2. Logo Alanı: Rozetin altında 96x96px boyutunda, etrafında ince yeşil/beyaz gradyan çerçeve ve hafif parlama bulunan dairesel bir logo alanı (logo.png) oluştur.
3. Başlık ve Alt Açıklama: Kalın, beyaz renkte ana başlık ("Türkiye'nin Stickerı") ve altında şu açıklama metni yer alsın: "En yeni, en eğlenceli ve özel tasarım WhatsApp çıkartmaları her gün burada paylaşılıyor. Sohbetlerine renk katmak için hemen kanala katıl."
4. Sosyal Kanıt / Güven Öğeleri (Mini Grid): Açıklamanın altında yan yana 3 küçük ikonlu bilgi etiketi yer alsın: "Günlük Yeni Sticker", "Tamamen Ücretsiz", "Gizli Numara".
5. Ana Eylem Butonu (CTA): Tam genişlikte, WhatsApp yeşili (#25D366) gradyan dolgulu, üzerinde hafif ışık yansıması (shimmer) geçen, üzerine gelindiğinde (hover) yukarı doğru 2px yükselen ve gölgesi belirginleşen büyük bir "Kanala Katıl" butonu. İçinde net bir WhatsApp ikonu bulunsun ve tıklandığında yeni sekmede [WHATSAPP_KANAL_LİNKİNİZ] adresine yönlendirsin.
6. Alt Bilgi (Micro-footer): Kartın en altında çok silik ve küçük puntolu, güven veren tek satırlık bir not ("WhatsApp üzerinden tek tıkla katılabilir, dilediğiniz zaman ayrılabilirsiniz.").
Teknik Gereksinimler:
• Sayfa dikeyde ve yatayda tam ortalı (100dvh) olsun, gereksiz kaydırma çubuğu (scroll) çıkmasın.
• Mobil cihazlarda ekran kenarlarından 16px boşluk bırakacak şekilde kusursuz responsive uyum sağlasın.
• HTML <head> bölümüne tarayıcı sekmesi ikonu (favicon) olarak logo.png dosyasını tanımla ve sayfa başlığını (title) "Türkiye'nin Stickerı - WhatsApp Kanalı" yap.
Siteyi oluşturup indirdikten sonra GitHub'a yükleme veya Cloudflare Pages'e kendi alan adını bağlama adımlarında yardıma ihtiyacın olursa buradan adım adım ilerleyebiliriz. Başka bir değişiklik ister misin?

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/578a5972-f25d-4be9-8b84-7358a04eaeda).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
