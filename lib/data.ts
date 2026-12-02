/**
 * SINGLE SOURCE OF CONTENT.
 * Edit copy, menu, prices, and image paths here — components never hard-code them.
 * To swap a placeholder image: replace the file in /public/assets with the same name and size.
 */

export type Img = { src: string; width: number; height: number; alt: string };

const img = (file: string, width: number, height: number, alt: string): Img => ({
  src: `/assets/${file}-${width}x${height}.png`,
  width,
  height,
  alt,
});

// ---- Placeholder: replace with the real number (international format, no + or spaces)
export const WHATSAPP_NUMBER = "6281234567890";

export const site = {
  name: "Warung Makan Sehat Makmur",
  shortName: "Sehat Makmur",
  tagline: "Masakan rumahan Palembang, dimasak segar tanpa MSG.",
  city: "Palembang",
  address: ["Jl. Kolonel Atmo No. 27", "Kel. 20 Ilir D. II, Kec. Ilir Timur I", "Palembang, Sumatera Selatan 30126"],
  addressShort: "Jl. Kolonel Atmo No. 27, Palembang",
  phoneLabel: "0812-3456-7890",
  email: "halo@sehatmakmur.example",
};

export const nav = [
  { label: "Menu", href: "#menu" },
  { label: "Cerita Kami", href: "#cerita" },
  { label: "Kata Pelanggan", href: "#testimoni" },
  { label: "Lokasi", href: "#lokasi" },
];

export const waMessages = {
  generic: "Halo Warung Makan Sehat Makmur, saya mau tanya-tanya dulu ya.",
  order: "Halo Warung Makan Sehat Makmur, saya mau pesan makanan. Boleh dibantu?",
  reserve: "Halo Warung Makan Sehat Makmur, saya mau pesan tempat untuk rombongan. Bisa dibantu?",
  dish: (name: string) => `Halo Warung Makan Sehat Makmur, saya mau pesan ${name}. Masih tersedia?`,
};

export const hero = {
  title: "Makan enak, badan tenang.",
  subtitle:
    "Pindang patin, pepes, dan sayur segar ala dapur Ibu. Santan secukupnya, gula seperlunya, tanpa MSG.",
  primaryCta: "Pesan lewat WhatsApp",
  secondaryCta: "Lihat menu",
  badge: "Buka setiap hari, 07.00 – 21.00",
  image: img("hero", 1100, 1100, "Sepiring nasi dengan pindang patin, sayur, dan lalapan segar di meja warung"),
  facts: [
    "Ikan dibeli pagi dari pasar",
    "Dimasak per porsi",
    "Boleh kurangi pedas & minyak",
  ],
};

export type MenuCategory = "Lauk" | "Berkuah" | "Camilan" | "Minuman";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  tag?: string;
  image: Img;
};

export const menuIntro = {
  title: "Menu hari ini",
  text: "Semua lauk bisa dipesan paket dengan nasi putih atau nasi merah dan lalapan. Harga belum termasuk ongkir.",
  note: "Menu bisa berganti sesuai hasil pasar. Tanya dulu lewat WhatsApp kalau mau yakin.",
  orderLabel: "Pesan",
};

export const menuCategories: ("Semua" | MenuCategory)[] = ["Semua", "Lauk", "Berkuah", "Camilan", "Minuman"];

export const menu: MenuItem[] = [
  {
    id: "pindang-patin",
    name: "Pindang Patin",
    category: "Berkuah",
    price: 38000,
    description: "Patin segar dalam kuah asam pedas bening dengan nanas, tomat, dan daun kemangi.",
    tag: "Andalan",
    image: img("menu-pindang-patin", 600, 600, "Semangkuk pindang patin berkuah bening dengan nanas dan kemangi"),
  },
  {
    id: "pepes-ikan-nila",
    name: "Pepes Ikan Nila",
    category: "Lauk",
    price: 32000,
    description: "Nila dibumbu kunyit, kemangi, dan cabai, dibungkus daun pisang lalu dikukus pelan.",
    image: img("menu-pepes-nila", 600, 600, "Pepes ikan nila dalam bungkusan daun pisang yang terbuka"),
  },
  {
    id: "tekwan",
    name: "Tekwan",
    category: "Berkuah",
    price: 28000,
    description: "Bola ikan tenggiri kenyal, jamur kuping, bengkoang, dan soun dalam kuah udang.",
    image: img("menu-tekwan", 600, 600, "Semangkuk tekwan dengan bola ikan, jamur, dan bengkoang"),
  },
  {
    id: "gado-gado",
    name: "Gado-gado Sayur Rebus",
    category: "Lauk",
    price: 25000,
    description: "Sayur rebus, tahu, tempe, dan telur dengan bumbu kacang kental yang kurang manis.",
    tag: "Vegetarian",
    image: img("menu-gado-gado", 600, 600, "Sepiring gado-gado dengan sayur rebus, tahu, tempe, dan bumbu kacang"),
  },
  {
    id: "ayam-bakar-bumbu-kuning",
    name: "Ayam Bakar Bumbu Kuning",
    category: "Lauk",
    price: 30000,
    description: "Ayam kampung direbus dengan bumbu kuning dulu, baru dibakar supaya empuk sampai ke tulang.",
    image: img("menu-ayam-bakar", 600, 600, "Ayam bakar bumbu kuning dengan lalapan dan sambal"),
  },
  {
    id: "pempek-panggang",
    name: "Pempek Panggang",
    category: "Camilan",
    price: 20000,
    description: "Pempek ikan tenggiri dipanggang, disiram cuko ringan dengan gula aren, tanpa pemanis buatan.",
    image: img("menu-pempek-panggang", 600, 600, "Pempek panggang diiris dengan kuah cuko dan irisan mentimun"),
  },
  {
    id: "es-kelapa-jeruk-nipis",
    name: "Es Kelapa Jeruk Nipis",
    category: "Minuman",
    price: 12000,
    description: "Kelapa muda kerok, perasan jeruk nipis, dan sedikit gula aren. Segar tanpa sirup.",
    image: img("menu-es-kelapa-jeruk", 600, 600, "Segelas es kelapa muda dengan irisan jeruk nipis"),
  },
  {
    id: "wedang-jahe-serai",
    name: "Wedang Jahe Serai",
    category: "Minuman",
    price: 10000,
    description: "Jahe bakar, serai, dan sedikit gula merah, disajikan panas atau dingin.",
    image: img("menu-wedang-jahe", 600, 600, "Segelas wedang jahe serai hangat di atas tatakan kayu"),
  },
];

export const about = {
  title: "Warung kecil, dapur yang tidak pernah terburu-buru.",
  paragraphs: [
    "Sehat Makmur dibuka tahun 2014 di teras rumah keluarga Bu Ratna, dengan empat meja dan satu panci pindang. Waktu itu suaminya baru didiagnosis darah tinggi, dan Bu Ratna mulai belajar memasak makanan Palembang tanpa terlalu banyak garam, santan, dan penyedap.",
    "Rasanya tetap Palembang: asam, pedas, gurih ikan. Bedanya, kami memakai rempah segar yang diulek sendiri setiap pagi dan tidak menyisakan masakan untuk dipanaskan ulang besok.",
  ],
  principles: [
    { title: "Tanpa MSG", text: "Kaldu dari tulang ikan dan ayam yang direbus sendiri." },
    { title: "Bahan dari pasar pagi", text: "Ikan dan sayur dibeli di Pasar 16 Ilir sebelum subuh." },
    { title: "Minyak sekali pakai", text: "Minyak goreng tidak dipakai berulang." },
  ],
  image: img("about", 900, 1100, "Dapur terbuka Warung Makan Sehat Makmur dengan panci pindang di atas kompor"),
};

export const people = {
  title: "Orang di balik dapur",
  text: "Dua orang yang menjaga rasa tetap sama sejak hari pertama.",
  members: [
    {
      name: "Bu Ratna Dewi",
      role: "Pemilik",
      story:
        "Lahir di Kayuagung, belajar masak dari neneknya sejak SD. Dulu guru SMP, sekarang menyapa pelanggan sambil mengecek rasa kuah. Resep pindang patinnya diubah belasan kali sampai suaminya bilang cukup.",
      image: img("people-ratna", 600, 720, "Bu Ratna Dewi, pemilik warung, tersenyum di depan meja saji"),
    },
    {
      name: "Pak Hasan Basri",
      role: "Kepala koki",
      story:
        "Dua puluh tahun jadi juru masak di rumah makan pempek dan hotel di Palembang. Bergabung tahun 2016 dan memegang sambal, pepes, serta pempek panggang. Tidak pernah memakai takaran selain lidahnya.",
      image: img("people-hasan", 600, 720, "Pak Hasan Basri, kepala koki, memegang sutil di dapur"),
    },
  ],
};

export const testimonials = {
  title: "Kata mereka yang sudah makan",
  items: [
    {
      name: "Rina Marlina",
      detail: "Guru SD, langganan makan siang",
      quote:
        "Dari dulu saya susah makan ikan karena bau amis. Pindang patin di sini tidak amis sama sekali, kuahnya segar. Sekarang tiap Jumat saya titip pesan lewat WA untuk satu ruang guru.",
      image: img("avatar-rina", 200, 200, "Foto Rina Marlina"),
    },
    {
      name: "Pak Yudi Hartono",
      detail: "Pensiunan, penderita asam urat",
      quote:
        "Dokter minta saya jaga makan. Di sini saya bisa minta pepes nila tanpa garam tambahan dan tetap enak. Istri saya sampai minta resep bumbunya, tapi Bu Ratna cuma senyum.",
      image: img("avatar-pak-yudi", 200, 200, "Foto Pak Yudi Hartono"),
    },
    {
      name: "Melisa Putri",
      detail: "Mahasiswi Universitas Sriwijaya",
      quote:
        "Harganya masuk uang saku anak kos, porsinya pas, dan sayurnya banyak. Gado-gado tanpa gula plus es kelapa jeruk nipis itu paket andalan saya setelah kuliah.",
      image: img("avatar-melisa", 200, 200, "Foto Melisa Putri"),
    },
  ],
};

export const location = {
  title: "Mampir ke warung",
  text: "Dekat Simpang Charitas, parkir motor di depan, parkir mobil di halaman gereja sebelah (sebelum pukul 17.00).",
  hours: [
    { day: "Senin – Jumat", time: "07.00 – 21.00" },
    { day: "Sabtu", time: "07.00 – 22.00" },
    { day: "Minggu", time: "08.00 – 20.00" },
  ],
  hoursNote: "Pindang patin biasanya habis sebelum pukul 19.00.",
  directionsLabel: "Buka di Google Maps",
  directionsHref: "#",
  mapTitle: "Peta lokasi Warung Makan Sehat Makmur",
  // Replace with the real Google Maps embed URL (Share → Embed a map → src).
  mapEmbedSrc: "",
  mapPlaceholder: "Peta Google Maps akan tampil di sini",
  reserveLabel: "Pesan tempat untuk rombongan",
};

export const socials = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
];

export const floatingWa = { label: "Chat WhatsApp" };

export const footer = {
  text: "Masakan rumahan Palembang yang dimasak segar setiap hari.",
  copyright: `© ${new Date().getFullYear()} Warung Makan Sehat Makmur. Situs contoh untuk portofolio.`,
};
