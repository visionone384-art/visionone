export type WorkCategory = 'Semua' | 'Desain Grafis' | 'Kuliner & Visual' | 'Musik & Cover';

export interface PortfolioWork {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'Semua'>;
  year: string;
  role: string;
  tools: string;
  summary: string;
  story: string;
  image?: string;
  imageAlt: string;
  featured?: boolean;
  typographicCover?: {
    eyebrow: string;
    mainTitle: string;
    subtitle: string;
    catalogCode: string;
    trackLength: string;
  };
}

export interface CookingRecipe {
  id: string;
  name: string;
  prepTime: string;
  tasteProfile: string;
  description: string;
  ingredients: string[];
  platingNote: string;
}

export interface SingingTrack {
  id: string;
  title: string;
  mood: string;
  keySignature: string;
  tempo: string;
  note: string;
  chordFrequencies: number[];
}

export interface PromptConfig {
  nama: string;
  sekolah: string;
  jurusan: string;
  hobi: string;
  deskripsiSingkat: string;
  gayaVisual: 'Editorial Kreatif' | 'Minimalis Estetik' | 'Hangat & Ceria' | 'Portofolio Modern';
  fokusWebsite: 'Portofolio DKV' | 'Profil Pribadi & Hobi' | 'Galeri Resep & Musik';
  bahasa: 'Indonesia' | 'English';
  format: 'Lengkap' | 'Ringkas';
  bagian: {
    hero: boolean;
    tentang: boolean;
    karyaDkv: boolean;
    hobiMemasak: boolean;
    hobiMenyanyi: boolean;
    kontak: boolean;
  };
}

export const HERO_IMAGE = '/src/assets/images/hero_kasih_studio_1797310064928.jpg';
export const HOBBY_COOKING_IMAGE = '/src/assets/images/hobby_cooking_editorial_1797310067516.jpg';
export const HOBBY_SINGING_IMAGE = '/src/assets/images/hobby_singing_editorial_1797310067371.jpg';

export const DEFAULT_PROMPT_CONFIG: PromptConfig = {
  nama: 'Kasih Safitri',
  sekolah: 'SMKN 4 PPU',
  jurusan: 'Desain Komunikasi Visual (DKV)',
  hobi: 'Memasak dan Menyanyi',
  deskripsiSingkat:
    'Pelajar kreatif jurusan Desain Komunikasi Visual yang gemar bercerita lewat tipografi, fotografi kuliner, dan melodi akustik.',
  gayaVisual: 'Editorial Kreatif',
  fokusWebsite: 'Portofolio DKV',
  bahasa: 'Indonesia',
  format: 'Lengkap',
  bagian: {
    hero: true,
    tentang: true,
    karyaDkv: true,
    hobiMemasak: true,
    hobiMenyanyi: true,
    kontak: true,
  },
};

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'rempeh-nusantara',
    title: 'Identitas Visual & Kemasan Rempah Nusantara',
    category: 'Desain Grafis',
    year: '2026',
    role: 'Desain Kemasan · Tipografi',
    tools: 'Adobe Illustrator, Photoshop',
    summary:
      'Eksplorasi kemasan bumbu lokal bergaya editorial bersih dengan aksen merah tua dan kertas tekstur natural.',
    story:
      'Berangkat dari ketertarikan pada bumbu masakan rumahan, proyek tugas DKV ini memadukan hierarki tipografi modern dengan ornamen grafis Nusantara. Palet putih gading, arang, dan merah tua dipilih agar label tetap mudah dibaca sekaligus terasa hangat di rak dapur.',
    image: '/src/assets/images/work_culinary_branding_1797310065418.jpg',
    imageAlt: 'Mockup desain kemasan bumbu Rempah Nusantara bergaya minimalis di atas meja batu terang',
    featured: true,
  },
  {
    id: 'konser-akustik',
    title: 'Poster & Sampul Vinyl Pentas Akustik',
    category: 'Musik & Cover',
    year: '2026',
    role: 'Layout Poster · Art Direction',
    tools: 'Adobe InDesign, Illustrator',
    summary:
      'Perancangan poster acara akustik sekolah dan sampul piringan hitam dengan ritme garis gelombang suara.',
    story:
      'Hobi menyanyi menginspirasi komposisi garis konsentris yang melambangkan resonansi gitar akustik dan vokal. Tata letak memakai grid Swiss yang rapi sehingga informasi tanggal, pengisi acara, dan judul pentas langsung tertangkap mata.',
    image: '/src/assets/images/work_acoustic_poster_1797310065901.jpg',
    imageAlt: 'Poster konser akustik dan sampul piringan hitam dengan tipografi bersih dan ilustrasi gelombang suara',
  },
  {
    id: 'zine-resep-rumah',
    title: 'Zine Resep Ilustrasi "Rasa Rumah"',
    category: 'Kuliner & Visual',
    year: '2025',
    role: 'Desain Editorial · Ilustrasi',
    tools: 'InDesign, Fotografi Natural Light',
    summary:
      'Majalah cetak mini berisi kumpulan resep masakan favorit lengkap dengan ilustrasi garis botani dan catatan rasa.',
    story:
      'Setiap halaman dirancang layaknya buku catatan dapur pribadi: ruang putih lega, foto masakan dengan cahaya jendela alami, serta sketsa tinta bahan segar. Proyek ini menyatukan pelajaran layout editorial DKV dengan keseruan memasak di rumah.',
    image: '/src/assets/images/work_recipe_zine_1797310065993.jpg',
    imageAlt: 'Buku resep cetak terbuka dengan foto masakan, ilustrasi tinta tanaman herbal, dan pena kuningan',
  },
  {
    id: 'senja-di-penajam',
    title: 'Sampul Single "Senja di Penajam"',
    category: 'Musik & Cover',
    year: '2026',
    role: 'Desain Sampul · Tipografi Eksperimental',
    tools: 'Figma, Adobe Illustrator',
    summary:
      'Konsep sampul lagu akustik bernuansa tenang yang mengolah komposisi tipografi serif dan geometri gelombang.',
    story:
      'Dirancang sebagai eksplorasi sampul album digital untuk lagu akustik bertema sore hari di Penajam Paser Utara. Tanpa foto, kekuatan visual dibangun sepenuhnya dari keseimbangan ruang kosong, tipografi kontras tinggi, dan motif gelombang suara minimalis.',
    imageAlt: 'Desain tipografi sampul single Senja di Penajam bergaya editorial minimalis',
    typographicCover: {
      eyebrow: 'Edisi Akustik · SMKN 4 PPU',
      mainTitle: 'Senja di Penajam',
      subtitle: 'Vokal & Gitar · Karya Konsep DKV',
      catalogCode: 'KS-04 / 2026',
      trackLength: '03:42',
    },
  },
];

export const COOKING_RECIPES: CookingRecipe[] = [
  {
    id: 'ayam-kuning-kemangi',
    name: 'Nasi Ayam Bumbu Kuning & Kemangi',
    prepTime: '35 menit',
    tasteProfile: 'Gurih · Harum Rempah',
    description:
      'Menu rumahan andalan yang memadukan aroma kunyit, serai, dan daun kemangi segar dengan sambal bawang hangat.',
    ingredients: [
      'Ayam ungkep kunyit & ketumbar',
      'Daun kemangi dan irisan jeruk nipis',
      'Sambal terasi tomat segar',
      'Nasi putih hangat tabur bawang goreng',
    ],
    platingNote:
      'Gunakan mangkuk keramik warna netral agar warna kuning kunyit dan hijau kemangi menjadi titik fokus utama saat difoto.',
  },
  {
    id: 'sayur-lodeh-tempe',
    name: 'Lodeh Tempe Kacang Panjang',
    prepTime: '25 menit',
    tasteProfile: 'Lembut · Gurih Santan',
    description:
      'Masakan berkuah santan ringan dengan potongan tempe, tahu, kacang panjang, dan irisan cabai merah yang menggugah selera.',
    ingredients: [
      'Tempe dan tahu potong dadu',
      'Kacang panjang dan labu siam',
      'Santan cair, daun salam, dan lengkuas',
      'Cabai merah keriting iris serong',
    ],
    platingNote:
      'Sisakan beberapa irisan cabai merah di permukaan kuah sebagai aksen warna kontras alami tanpa filter berlebihan.',
  },
  {
    id: 'sate-ayam-kacang',
    name: 'Sate Ayam Bumbu Kacang Rumahan',
    prepTime: '40 menit',
    tasteProfile: 'Manis · Smokey',
    description:
      'Potongan daging ayam panggang teflon berbalut saus kacang kental dengan taburan bawang merah mentah segar.',
    ingredients: [
      'Fillet dada ayam marinasi kecap & bawang putih',
      'Kacang tanah sangrai halus',
      'Kecap manis dan perasan jeruk limau',
      'Irisan bawang merah segar',
    ],
    platingNote:
      'Susun tusuk sate secara diagonal di piring datar untuk membentuk garis dinamis yang memperkuat komposisi visual.',
  },
];

export const SINGING_TRACKS: SingingTrack[] = [
  {
    id: 'akustik-senja',
    title: 'Senja & Gitar Akustik',
    mood: 'Tenang · Intim',
    keySignature: 'C Mayor',
    tempo: '76 BPM',
    note: 'Cocok dinyanyikan dengan dinamika vokal lembut saat sore hari sambil berlatih kontrol pernapasan.',
    chordFrequencies: [261.63, 329.63, 392.0, 493.88],
  },
  {
    id: 'pop-balada',
    title: 'Pop Balada Indonesia',
    mood: 'Ekspresif · Hangat',
    keySignature: 'G Mayor',
    tempo: '84 BPM',
    note: 'Melatih penghayatan lirik dan transisi nada tengah ke nada tinggi dengan artikulasi yang jernih.',
    chordFrequencies: [196.0, 246.94, 293.66, 392.0],
  },
  {
    id: 'folk-ceria',
    title: 'Folk Ringan & Ritmis',
    mood: 'Ceria · Segar',
    keySignature: 'D Mayor',
    tempo: '104 BPM',
    note: 'Lagu bertempo ceria yang sering menemani waktu menggambar sketsa tugas DKV maupun memasak di dapur.',
    chordFrequencies: [293.66, 369.99, 440.0, 587.33],
  },
  {
    id: 'paduan-harmoni',
    title: 'Harmoni Vokal & Pentas Sekolah',
    mood: 'Penuh Semangat · Kolaboratif',
    keySignature: 'F Mayor',
    tempo: '92 BPM',
    note: 'Menjaga kekompakan tempo dan pembagian suara saat tampil di acara seni SMKN 4 PPU.',
    chordFrequencies: [174.61, 220.0, 261.63, 349.23],
  },
];

export function generateWebsitePrompt(config: PromptConfig): string {
  const nama = config.nama.trim() || 'Kasih Safitri';
  const sekolah = config.sekolah.trim() || 'SMKN 4 PPU';
  const jurusan = config.jurusan.trim() || 'Desain Komunikasi Visual (DKV)';
  const hobi = config.hobi.trim() || 'Memasak dan Menyanyi';
  const deskripsi =
    config.deskripsiSingkat.trim() ||
    `Pelajar jurusan ${jurusan} di ${sekolah} yang menyukai dunia visual, kuliner, dan musik.`;

  const styleMapId: Record<PromptConfig['gayaVisual'], string> = {
    'Editorial Kreatif':
      'editorial kreatif bergaya majalah desain dengan latar putih bersih (#FAFAFA), tipografi serif ekspresif untuk judul dipadukan sans-serif modern, serta aksen merah mawar (#E11D48) yang tegas namun elegan',
    'Minimalis Estetik':
      'minimalis estetik dengan ruang putih lega, garis pembatas tipis, palet warna netral lembut, dan fokus penuh pada kualitas foto karya',
    'Hangat & Ceria':
      'hangat, ramah, dan ceria dengan nuansa pastel lembut yang tetap rapi, ilustrasi halus, serta komposisi kartu yang mengundang eksplorasi',
    'Portofolio Modern':
      'portofolio kreatif modern dengan grid bento asimetris, transisi mikro halus, tipografi kontras tinggi, dan tata letak responsif layar lebar',
  };

  const styleMapEn: Record<PromptConfig['gayaVisual'], string> = {
    'Editorial Kreatif':
      'creative editorial magazine style with a crisp off-white canvas (#FAFAFA), expressive display serif headings paired with clean geometric sans-serif body text, and refined crimson accents (#E11D48)',
    'Minimalis Estetik':
      'clean minimalist aesthetic with generous whitespace, subtle hairline dividers, balanced neutral tones, and strong focus on visual artwork',
    'Hangat & Ceria':
      'warm, inviting, and cheerful aesthetic with soft organic accents, approachable typography, and lively interactive showcases',
    'Portofolio Modern':
      'modern creative portfolio aesthetic featuring an asymmetric bento grid, smooth micro-interactions, bold typographic hierarchy, and responsive desktop layout',
  };

  const fokusId: Record<PromptConfig['fokusWebsite'], string> = {
    'Portofolio DKV': 'website portofolio pribadi dan pameran karya Desain Komunikasi Visual',
    'Profil Pribadi & Hobi': 'website profil pribadi interaktif yang menonjolkan kepribadian dan hobi',
    'Galeri Resep & Musik': 'website kreatif yang menggabungkan galeri desain, catatan resep masakan, dan daftar lagu favorit',
  };

  const fokusEn: Record<PromptConfig['fokusWebsite'], string> = {
    'Portofolio DKV': 'a personal Visual Communication Design (DKV) portfolio website',
    'Profil Pribadi & Hobi': 'an interactive personal profile website highlighting creative identity and hobbies',
    'Galeri Resep & Musik': 'a creative lifestyle website blending design showcases, cooking recipes, and singing playlists',
  };

  const selectedSectionsId: string[] = [];
  if (config.bagian.hero) {
    selectedSectionsId.push(
      `1. Hero Split-Screen: Menampilkan perkenalan "${nama}", keterangan sekolah (${sekolah}) dan jurusan (${jurusan}), kalimat pembuka singkat yang menarik, tombol ajakan utama, serta foto bernuansa studio kreatif.`
    );
  }
  if (config.bagian.tentang) {
    selectedSectionsId.push(
      `${selectedSectionsId.length + 1}. Tentang Saya: Profil singkat tentang ${nama} sebagai siswi ${sekolah} jurusan ${jurusan}, latar belakang ketertarikan pada desain visual, serta karakter personal yang kreatif.`
    );
  }
  if (config.bagian.karyaDkv) {
    selectedSectionsId.push(
      `${selectedSectionsId.length + 1}. Galeri Karya DKV: Grid bento interaktif dengan filter kategori (Desain Grafis, Kuliner & Visual, Musik & Cover) dan modal pratinjau penuh saat karya diklik.`
    );
  }
  if (config.bagian.hobiMemasak) {
    selectedSectionsId.push(
      `${selectedSectionsId.length + 1}. Pojok Memasak: Menampilkan kecintaan pada memasak dengan kartu resep pilihan, daftar bahan singkat, serta tips penataan makanan (food styling) dari sudut pandang anak DKV.`
    );
  }
  if (config.bagian.hobiMenyanyi) {
    selectedSectionsId.push(
      `${selectedSectionsId.length + 1}. Pojok Menyanyi: Menampilkan daftar lagu atau genre favorit lengkap dengan suasana nada, catatan vokal, dan elemen interaktif pemilih lagu.`
    );
  }
  if (config.bagian.kontak) {
    selectedSectionsId.push(
      `${selectedSectionsId.length + 1}. Kontak & Footer: Bagian ajakan kolaborasi kreatif (desain poster, ilustrasi, atau proyek sekolah) dengan footer minimalis yang rapi.`
    );
  }

  const selectedSectionsEn: string[] = [];
  if (config.bagian.hero) {
    selectedSectionsEn.push(
      `1. Split-Screen Hero: Introduce "${nama}", school (${sekolah}), and major (${jurusan}), paired with a compelling headline, primary call-to-action, and an editorial creative studio photo.`
    );
  }
  if (config.bagian.tentang) {
    selectedSectionsEn.push(
      `${selectedSectionsEn.length + 1}. About Section: A concise story about ${nama} as a ${jurusan} student at ${sekolah} blending visual communication with everyday passions.`
    );
  }
  if (config.bagian.karyaDkv) {
    selectedSectionsEn.push(
      `${selectedSectionsEn.length + 1}. DKV Portfolio Gallery: Interactive bento grid with category filters (Graphic Design, Culinary Visuals, Music Covers) and a full lightbox detail modal.`
    );
  }
  if (config.bagian.hobiMemasak) {
    selectedSectionsEn.push(
      `${selectedSectionsEn.length + 1}. Cooking Corner: Showcase culinary passion with interactive recipe cards, ingredients, and visual food-plating notes.`
    );
  }
  if (config.bagian.hobiMenyanyi) {
    selectedSectionsEn.push(
      `${selectedSectionsEn.length + 1}. Singing & Music Corner: Curated acoustic/vocal favorites with mood notes, musical keys, and interactive track selection.`
    );
  }
  if (config.bagian.kontak) {
    selectedSectionsEn.push(
      `${selectedSectionsEn.length + 1}. Contact & Footer: Clean collaboration section and minimalist footer with school and major credits.`
    );
  }

  if (config.bahasa === 'Indonesia') {
    if (config.format === 'Ringkas') {
      return `Buatkan ${fokusId[config.fokusWebsite]} untuk ${nama}, siswi ${sekolah} jurusan ${jurusan} yang memiliki hobi ${hobi}. Gunakan tampilan ${styleMapId[config.gayaVisual]}. Sertakan bagian perkenalan di hero, profil singkat (${deskripsi}), galeri karya DKV yang bisa difilter, serta bagian khusus interaktif untuk hobi memasak (kartu resep & food styling) dan menyanyi (daftar lagu favorit). Pastikan desain responsif di HP maupun desktop, tipografi rapi, kontras warna jelas, dan navigasi atas sederhana.`;
    }

    return `Buatkan ${fokusId[config.fokusWebsite]} yang modern, responsif, dan berkarakter untuk profil berikut:

IDENTITAS PEMILIK WEBSITE
- Nama: ${nama}
- Sekolah: ${sekolah}
- Jurusan: ${jurusan}
- Hobi: ${hobi}
- Karakter Singkat: ${deskripsi}

ARAHAN GAYA VISUAL
- Konsep desain: ${styleMapId[config.gayaVisual]}.
- Gunakan navigasi atas 1 baris yang bersih (nama brand di kiri, menu singkat di tengah, 1 tombol aksi utama di kanan).
- Hindari tampilan yang penuh badge berlebihan; gunakan ruang kosong yang lega dan pemisah garis tipis agar terasa seperti portofolio desainer profesional.

STRUKTUR HALAMAN YANG DIINGINKAN
${selectedSectionsId.length > 0 ? selectedSectionsId.join('\n') : '1. Hero perkenalan, profil singkat, galeri karya DKV, dan sorotan hobi memasak serta menyanyi.'}

INTERAKTIVITAS & PENGALAMAN PENGGUNA
- Sediakan filter kategori pada galeri karya dan jendela pratinjau (modal) saat gambar diklik.
- Buat konten hobi terasa hidup (misalnya tab resep masakan dan pemilih lagu favorit).
- Gunakan bahasa Indonesia yang luwes, hangat, dan mencerminkan kreativitas pelajar DKV.
- Pastikan tampilan tetap rapi di layar desktop (1440px) maupun ponsel.`;
  }

  if (config.format === 'Ringkas') {
    return `Create ${fokusEn[config.fokusWebsite]} for ${nama}, a ${jurusan} student at ${sekolah} whose hobbies are ${hobi}. Use a ${styleMapEn[config.gayaVisual]}. Include a split-screen hero introduction, short bio (${deskripsi}), filterable DKV design showcase with lightbox preview, and dedicated interactive sections for cooking (favorite recipes & food plating) and singing (curated acoustic playlist). Ensure responsive desktop and mobile layouts, refined typography, and accessible contrast.`;
  }

  return `Build ${fokusEn[config.fokusWebsite]} with responsive desktop and mobile layouts for the following profile:

PROFILE DETAILS
- Name: ${nama}
- School: ${sekolah}
- Major: ${jurusan}
- Hobbies: ${hobi}
- Short Bio: ${deskripsi}

VISUAL DIRECTION
- Design aesthetic: ${styleMapEn[config.gayaVisual]}.
- Keep the top navigation bar clean and single-row (wordmark on the left, 4 concise links in the center, 1 primary action button on the right).
- Maintain generous whitespace, crisp hairline borders, unboxed metadata, and clear typographic hierarchy befitting a Visual Communication Design student.

PAGE SECTIONS
${selectedSectionsEn.length > 0 ? selectedSectionsEn.join('\n') : '1. Hero introduction, about section, DKV portfolio gallery, and cooking & singing highlights.'}

INTERACTIVITY & POLISH
- Include working category filters and a high-contrast lightbox modal for portfolio items.
- Make the hobbies section interactive with switchable cooking recipes and singing playlist notes.
- Ensure smooth subtle hover transitions, strong WCAG AA readability, and polished imagery throughout.`;
}
