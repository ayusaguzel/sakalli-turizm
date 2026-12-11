export const siteConfig = {
  name: "Sakallı Turizm",
  fullName: "Sakallı Turizm & Taşımacılık",
  description:
    "Personel servisi, fabrika servisi ve turizm taşımacılığında güvenilir çözüm ortağınız.",
  phones: [
    { display: "0553 586 83 82", href: "tel:+905535868382" },
    { display: "0538 361 20 65", href: "tel:+905383612065" },
    { display: "0532 175 38 45", href: "tel:+905321753845" },
  ],
  email: "info@sakalliturizm.com",
  address: "Acarlar Mah. Muratdağı Sk. No: 60 İç Kapı No: 1, Turgutlu / Manisa",
  googleMapsCid: "14776211119705441506",
  workingHours: "Hafta içi 08:00 - 18:00",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
};

export const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "tasimacilik",
    title: "Taşımacılık",
    shortDescription:
      "Şehir içi ve şehirler arası güvenli, konforlu grup ve personel taşımacılığı.",
    description:
      "Modern ve bakımlı araç filomuzla şehir içi, şehirler arası ve özel gün taşımacılığı hizmeti sunuyoruz. Deneyimli şoför kadromuz ve düzenli araç bakımlarımızla yolculuğunuzun güvenliğini ve konforunu ön planda tutuyoruz.",
    bullets: [
      "Şehir içi ve şehirler arası toplu taşıma",
      "Özel gün ve organizasyon taşımacılığı",
      "Kurumsal misafir ve VIP transfer hizmeti",
      "Deneyimli, SRC belgeli şoför kadrosu",
    ],
  },
  {
    slug: "servis",
    title: "Servis Taşımacılığı",
    shortDescription:
      "Kurumlara özel, düzenli ve zamanında personel/okul servis hizmeti.",
    description:
      "Firmalara ve kurumlara özel olarak planlanan servis güzergahlarıyla personelinizin işe zamanında, güvenli ve konforlu şekilde ulaşımını sağlıyoruz. Güzergah optimizasyonu ve takip sistemleriyle sürecin her adımını yönetiyoruz.",
    bullets: [
      "Kuruma özel güzergah planlama",
      "Sabit ve düzenli sefer saatleri",
      "Araç takip ve raporlama imkanı",
      "İhtiyaca göre araç/kapasite esnekliği",
    ],
  },
  {
    slug: "fabrika-servisi",
    title: "Fabrika Servisi",
    shortDescription:
      "Vardiya sistemine uygun, kesintisiz fabrika ve tesis personel servisi.",
    description:
      "Fabrika ve üretim tesislerinin vardiya düzenine uygun servis planlaması yapıyoruz. Çok vardiyalı çalışan işletmeler için kesintisiz, zamanında ve güvenli personel taşımacılığı sağlayarak üretim sürekliliğinize katkıda bulunuyoruz.",
    bullets: [
      "Çoklu vardiya servis planlaması",
      "Organize sanayi bölgeleri için toplu taşıma",
      "Yüksek kapasiteli araç seçenekleri",
      "İş sağlığı ve güvenliği standartlarına uygunluk",
    ],
  },
];
