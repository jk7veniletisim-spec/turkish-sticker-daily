import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SiteShell } from "@/components/site-shell";

const TITLE = "Gizlilik Politikası ve KVKK Aydınlatma Metni - Türkiye'nin Stickerı";
const DESCRIPTION =
  "Siteyi ziyaret ettiğinde, video yüklediğinde veya bizimle iletişime geçtiğinde kişisel verilerinin nasıl işlendiğini anlatan gizlilik ve KVKK aydınlatma metni.";

export const Route = createFileRoute("/gizlilik")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

const dataRows = [
  {
    type: "Yüklenen Videolar ve Bilgileri",
    detail:
      "video dosyası, isteğe bağlı başlık/not, takma ad, yükleme sırasındaki şehir, cihaz türü ve dil",
    purpose:
      "Videoyu incelemek, sitede ve WhatsApp kanalında yayınlamak, arama ve otomatik yazı dökümü oluşturmak.",
    retention:
      "Reddedilen veya spam videolar en geç 30 gün içinde silinir. Yayınlanan videolar gerekli olduğu sürece veya sen silene kadar tutulur.",
  },
  {
    type: "Hesapsız Profil ve Tercihler",
    detail:
      "rastgele profil kimliği, takma ad, sosyal medya kullanıcı adları, beğeniler, yüklenen videoların listesi",
    purpose: "Yüklediğin videoları takip edip silebilmen, takma adının sticker’ında görünmesi.",
    retention:
      "Profilini silene kadar. 12 ay işlem yapılmayan (yayında sticker’ı olmayan) profiller silinir.",
  },
  {
    type: "Google Hesabı Bağlantısı",
    detail: "isteğe bağlı",
    purpose:
      "Farklı cihazlarda profiline erişebilmen (yalnızca hesap kimliğinin geri döndürülemez özeti alınır; adın, e-postan veya fotoğrafın alınmaz).",
    retention: "Bağlantıyı kaldırana veya profili silene kadar.",
  },
  {
    type: "İletişim ve Şikâyet Kayıtları",
    detail: "“Bize yaz” formu, e-posta, telif/kaldırma bildirimleri",
    purpose: "Soru, öneri ve kaldırma taleplerine yanıt vermek.",
    retention: "En fazla 12 ay (spam iletiler 30 gün içinde silinir).",
  },
  {
    type: "Kullanım İstatistikleri ve Güvenlik",
    detail:
      "yaklaşık konum, cihaz/tarayıcı bilgisi, sayfa görüntülemeleri, günlük anonim IP özeti",
    purpose: "Siteyi iyileştirmek, hataları gidermek ve aşırı istek/saldırıları önlemek.",
    retention: "İstatistikler en fazla 12 ay; güvenlik kayıtları en fazla 7 gün.",
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-base font-bold text-foreground">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Term({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground/90">{children}</strong>;
}

function PrivacyPage() {
  return (
    <SiteShell>
      <article className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground">
        <h1 className="text-2xl leading-tight font-extrabold tracking-tight text-foreground">
          Gizlilik Politikası ve KVKK Aydınlatma Metni
        </h1>
        <p className="mt-2 text-xs text-muted-foreground/70">Son güncelleme: 10 Aralık 2026</p>
        <p className="mt-5">
          Bu site, Sesli Sticker yönetimi tarafından işletilmektedir. Sitemizi ziyaret ettiğinde,
          video yüklediğinde veya bizimle iletişime geçtiğinde kişisel verilerinin nasıl işlendiğini
          aşağıda bulabilirsin.
        </p>

        <Section title="1. Özetle Neler Oluyor?">
          <p>
            <Term>Videolar ve Yayın:</Term> Yüklediğin videolar incelenir; uygun görülürse sitedeki
            “Sticker’lar” bölümünde herkese açık yayınlanır ve WhatsApp kanalımızda sesli sticker
            olarak paylaşılır.
          </p>
          <p>
            <Term>Üyelik Zorunluluğu Yok:</Term> Hesap açmadan video yükleyebilir ve sticker
            beğenebilirsin. Yüklediklerini yönetebilmen için cihazında geçici bir profil kaydı
            tutulur. İstersen profilini Google hesabına bağlayabilirsin.
          </p>
          <p>
            <Term>Konum ve IP:</Term> IP adresin kaydedilmez; yalnızca ülkeni/şehrini anlamak ve
            kötüye kullanımı önlemek için anlık kullanılır.
          </p>
          <p>
            <Term>Reklam ve İstatistik:</Term> Kendi tanıtımlarımız için izleme çerezi kullanmayız.
            Yandex reklamları ise açık rızan ("Kabul et" seçimin) olmadan yüklenmez.
          </p>
        </Section>

        <Section title="2. Hangi Verileri, Neden İşliyoruz?">
          <ul className="space-y-3">
            {dataRows.map((row) => (
              <li
                key={row.type}
                className="rounded-2xl border border-border bg-foreground/[0.03] p-4"
              >
                <h3 className="font-semibold text-foreground/90">{row.type}</h3>
                <p className="mt-1 text-xs text-muted-foreground/80">({row.detail})</p>
                <dl className="mt-3 space-y-2">
                  <div>
                    <dt className="text-xs font-semibold text-foreground/70">İşleme Amacı</dt>
                    <dd>{row.purpose}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-foreground/70">Saklama Süresi</dt>
                    <dd>{row.retention}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <p>
            <Term>Tarayıcı İçi Araçlar:</Term> Sitedeki yardımcı araçlar (WhatsApp mesajı oluşturma,
            karekod, fotoğraf küçültme vb.) doğrudan senin tarayıcında çalışır. Girdiğin metin,
            numara veya fotoğraflar sunucularımıza gönderilmez.
          </p>
          <p>
            <Term>Otomatik Yazı ve Kapak:</Term> Yalnızca yayınlanmasına karar verilen videolar için
            otomatik konuşma dökümü, kısa açıklama ve kapak görseli üretilir. İncelenmeyi bekleyen
            veya reddedilen videolar bu işlemlere sokulmaz.
          </p>
        </Section>

        <Section title="3. Çerezler ve Reklamlar">
          <p>
            Sitemizde temel işleyiş için yalnızca dil seçimi, izin tercihi, profil kimliği ve
            kaydırma akışında izlediğin sticker’ları tekrar göstermemek adına tarayıcı hafızasında
            tutulan teknik kayıtlar kullanılır.
          </p>
          <p>
            <Term>Site İçi Tanıtımlar:</Term> Kendi uygulamalarımızın ve kanallarımızın tanıtımları
            için cihazına reklam çerezi bırakılmaz ve kimliğin reklam verenlerle paylaşılmaz.
          </p>
          <p>
            <Term>Yandex Reklam Ağı:</Term> Ziyaretçilerin bir kısmına Yandex reklamları
            gösterilebilir. Türkiye, Avrupa Birliği, AEA, Birleşik Krallık ve İsviçre üzerinden
            bağlanan ziyaretçilerde bu reklamlar yalnızca çerez izin kutusunda “Kabul et” seçeneğine
            tıkladığında yüklenir. Diğer ülkelerden bağlananlarda ise “Reddet” denmedikçe
            gösterilebilir.
          </p>
          <p>
            <Term>Tercih Değişikliği:</Term> Sayfanın en altındaki “Çerez tercihi” bağlantısından
            onayını istediğin zaman geri çekebilirsin.
          </p>
        </Section>

        <Section title="4. Verilerin Aktarımı ve Paylaşımı">
          <p>
            Kişisel verilerin hiçbir koşulda satılmaz. Veriler yalnızca aşağıdaki kapsamda
            paylaşılır:
          </p>
          <p>
            <Term>Herkese Açık Yayın:</Term> Onaylanan videolar ve eklediğin takma ad, sitedeki
            arşivde ve WhatsApp kanalımızda herkese açık olarak paylaşılır; arama motorlarında
            görünebilir.
          </p>
          <p>
            <Term>Altyapı Sağlayıcısı (Cloudflare):</Term> Sitemiz, veritabanımız ve video depolama
            altyapımız Cloudflare üzerinde çalışmaktadır. Bu nedenle veriler yurt dışındaki
            sunucularda barındırılabilir ve işlenebilir. Silinen kayıtlar yedeklerden en geç 30 gün
            içinde tamamen kalkar.
          </p>
          <p>
            <Term>Yandex (Yalnızca Onay Verenler İçin):</Term> Yandex reklamlarının yüklendiği
            sayfalarda Yandex; IP adresini, tarayıcı/cihaz bilgilerini ve görüntülenen sayfayı kendi
            gizlilik kuralları kapsamında işleyebilir.
          </p>
          <p>
            <Term>Yönetici Bildirimleri:</Term> Yeni video veya mesaj geldiğinde yöneticilere
            yalnızca teknik özet bilgisi (dosya boyutu, süre, şehir, konu gibi) iletilir; video
            dosyası veya kişisel mesaj içeriği dış mesajlaşma uygulamalarına aktarılmaz.
          </p>
        </Section>

        <Section title="5. İçerik Sorumluluğu ve Kaldırma Talepleri">
          <p>
            Gönderdiğin videolardan hukuken sen sorumlusun. Spam, reklam, müstehcenlik, şiddet,
            nefret söylemi içeren veya bir başkasının telefon numarası, adresi gibi özel bilgilerini
            izinsiz ifşa eden içerikler kabul edilmez.
          </p>
          <p>
            Bir videoda görüntüsünün veya sesinin izinsiz kullanıldığını düşünen ya da telif hakkı
            ihlali bildirmek isteyen herkes, ilgili sticker sayfasındaki “Bildir” bağlantısını veya
            ana sayfadaki “Bize yaz” formunu kullanarak içeriğin kaldırılmasını isteyebilir.
          </p>
          <p>Bu site 13 yaşından küçükler için tasarlanmamıştır.</p>
        </Section>

        <Section title="6. KVKK Kapsamındaki Hakların">
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi uyarınca; kişisel
            verilerinin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya
            silinmesini isteme ve işlemeye itiraz etme haklarına sahipsin.
          </p>
          <p>
            <Term>Kendi Kendine Silme:</Term> Videonu yüklediğin tarayıcıdaki “Yüklediğin videolar”
            alanından veya “Profilim” sayfasından videolarını ve profilini doğrudan silebilirsin.
            Kanalda paylaşılmış içeriklerin kaldırılması için ekibimize otomatik bildirim iletilir.
          </p>
          <p>
            <Term>Başvuru:</Term> Diğer tüm taleplerin için ana sayfadaki “Bize yaz” formundan bize
            ulaşabilirsin. Taleplerin en geç 30 gün içinde sonuçlandırılır.
          </p>
        </Section>

        <Section title="7. Değişiklikler">
          <p>
            Bu metinde değişiklik yapıldığında sayfanın en üstündeki güncelleme tarihi yenilenir.
            Önemli değişiklikler ana sayfada duyurulur.
          </p>
        </Section>
      </article>
    </SiteShell>
  );
}
