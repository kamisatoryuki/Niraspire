import type { Language, ProjectStatus } from './site-config';

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface ServiceItem {
  id: 'website-software' | 'poster-design' | 'banner-design' | 'logo-design';
  number: string;
  title: string;
  description: string;
  subItems: string[];
  featuredForUmkm: boolean;
  audienceNote: string;
}

export interface ProjectCopy {
  category: string;
  summary: string;
  statusLabel: string;
  ctaLabel: string;
  previewNote: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PricingRow {
  id: string;
  service: string;
  price: string;
  isNumericStart: boolean;
  note: string;
}

export interface SiteTranslation {
  metaTitle: string;
  nav: {
    items: NavItem[];
    whatsappCta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    langSwitchLabel: string;
  };
  hero: {
    positioning: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    primaryCtaPrefill: string;
    secondaryCta: string;
    showcaseTitle: string;
    showcaseDesktopLabel: string;
    showcaseMobileLabel: string;
    showcaseLines: {
      tabLabel: string;
      title: string;
      subtitle: string;
      sampleTag: string;
      sampleHeading: string;
      sampleCta: string;
      samplePoints: string[];
    }[];
  };
  slogan: {
    eyebrow: string;
    statement: string;
    description: string;
  };
  stats: {
    heading: string;
    clientsLabel: string;
    clientsNeutralValue: string;
    clientsNeutralHint: string;
    clientsConfirmedHint: string;
    projectsLabel: string;
    projectsHint: string;
    servicesLabel: string;
    servicesHint: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: { title: string; detail: string }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    umkmFocusTag: string;
    cardCtaLabel: string;
    cardCtaPrefillPrefix: string;
    previewWebsiteTitle: string;
    previewWebsiteSub: string;
    previewWebsiteCta: string;
    previewPosterLabel: string;
    previewBannerLabel: string;
    previewLogoLabel: string;
    items: ServiceItem[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    githubLinkLabel: string;
    statusLabels: Record<ProjectStatus, string>;
    previewLabels: {
      muarakuSearchPrompt: string;
      muarakuMatchOne: string;
      muarakuMatchTwo: string;
      hadirColumns: string[];
      temanColumns: string[];
    };
    items: Record<'muaraku' | 'hadir' | 'teman', ProjectCopy>;
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: ProcessStep[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    subheading: string;
    startFromLabel: string;
    recommendedTag: string;
    starterHighlights: Record<'simple-landing' | 'company-profile' | 'digital-catalog', string[]>;
    tableHeaders: {
      service: string;
      estimate: string;
      scope: string;
    };
    rows: PricingRow[];
    scopeNoticeTitle: string;
    scopeNoticeBody: string;
    thirdPartyNoticeBody: string;
    ctaLabel: string;
    ctaPrefill: string;
  };
  founders: {
    eyebrow: string;
    heading: string;
    subheading: string;
    placeholderNamePrefix: string;
    placeholderRole: string;
    placeholderBio: string;
    placeholderPhotoLabel: string;
    profileLinkLabel: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    whatsappCardTitle: string;
    whatsappCardDescription: string;
    whatsappButtonLabel: string;
    whatsappPrefill: string;
    channelsTitle: string;
    pendingNote: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    connectTitle: string;
    copyright: string;
  };
}

export const translations: Record<Language, SiteTranslation> = {
  id: {
    metaTitle: 'Niraspire Labs — Creative Technology Studio',
    nav: {
      items: [
        { id: 'home', href: '#home', label: 'Beranda' },
        { id: 'about', href: '#about', label: 'Tentang' },
        { id: 'services', href: '#services', label: 'Produk' },
        { id: 'projects', href: '#projects', label: 'Proyek' },
        { id: 'pricing', href: '#pricing', label: 'Harga' },
        { id: 'founders', href: '#founders', label: 'Pendiri' },
        { id: 'contact', href: '#contact', label: 'Kontak' },
      ],
      whatsappCta: 'Konsultasi WhatsApp',
      menuOpenLabel: 'Buka menu navigasi',
      menuCloseLabel: 'Tutup menu navigasi',
      langSwitchLabel: 'Pilih bahasa',
    },
    hero: {
      positioning: 'Creative Technology Studio · Untuk UMKM & Bisnis Bertumbuh',
      headline: 'Solusi Digital untuk Bisnis yang Terus Berkembang.',
      subheadline:
        'Niraspire Labs merancang website & software custom, poster promosi, banner usaha, hingga desain logo dengan bahasa yang mudah dipahami dan harga awal yang transparan untuk UMKM maupun startup.',
      primaryCta: 'Konsultasi via WhatsApp',
      primaryCtaPrefill:
        'Halo Niraspire Labs, saya ingin konsultasi mengenai pembuatan website/desain produk untuk bisnis saya.',
      secondaryCta: 'Lihat Proyek Kami',
      showcaseTitle: 'Pratinjau Produk Studio',
      showcaseDesktopLabel: 'Tampilan Desktop',
      showcaseMobileLabel: 'Tampilan Ponsel',
      showcaseLines: [
        {
          tabLabel: 'Website & Software',
          title: 'Website & Software Development',
          subtitle: 'Dari landing page, company profile, katalog produk hingga sistem custom.',
          sampleTag: 'Produk 01 · Web & Sistem',
          sampleHeading: 'Profil Usaha, Katalog Produk & Web App Sesuai Kebutuhan',
          sampleCta: 'Hubungi via WhatsApp',
          samplePoints: ['Landing page & company profile', 'Website bisnis & katalog produk', 'Web app & sistem custom'],
        },
        {
          tabLabel: 'Poster & Banner',
          title: 'Poster & Banner Design',
          subtitle: 'Materi promosi digital maupun cetak untuk acara, toko, dan media sosial.',
          sampleTag: 'Produk 02–03 · Promosi Visual',
          sampleHeading: 'Poster Promosi, Spanduk Usaha, X-Banner & Banner Sosmed',
          sampleCta: 'Pesan Desain',
          samplePoints: ['Poster promosi & acara', 'Spanduk & roll-up banner', 'Banner media sosial'],
        },
        {
          tabLabel: 'Logo Design',
          title: 'Logo Design & Redesign',
          subtitle: 'Identitas visual berkarakter untuk bisnis, UMKM, komunitas, dan organisasi.',
          sampleTag: 'Produk 04 · Identitas Merek',
          sampleHeading: 'Logo Baru Maupun Pembaruan Logo Lama Agar Lebih Profesional',
          sampleCta: 'Konsultasi Logo',
          samplePoints: ['Logo bisnis & UMKM', 'Logo komunitas & organisasi', 'Redesign logo'],
        },
      ],
    },
    slogan: {
      eyebrow: 'Prinsip Kami',
      statement: 'Explore. Create. Aspire.',
      description:
        'Kami mengeksplorasi kebutuhan nyata di lapangan, merancang produk digital yang tepat guna, dan membantu bisnis lokal melangkah lebih percaya diri di ranah online.',
    },
    stats: {
      heading: 'Ringkasan Studio',
      clientsLabel: 'Klien & Mitra Usaha',
      clientsNeutralValue: 'Terbuka untuk Klien Baru',
      clientsNeutralHint:
        'Siap mendampingi UMKM, usaha kuliner, toko lokal, dan bisnis jasa.',
      clientsConfirmedHint:
        'UMKM, usaha lokal, dan organisasi yang telah berkolaborasi bersama kami.',
      projectsLabel: 'Inisiatif & Proyek Pilihan',
      projectsHint: 'Produk aktif dan pengembangan internal yang kami tampilkan.',
      servicesLabel: 'Kategori Produk Utama',
      servicesHint: 'Website & software, poster, banner, hingga desain logo.',
    },
    about: {
      eyebrow: 'Tentang Niraspire Labs',
      heading: 'Partner teknologi yang menjelaskan proses digital tanpa istilah rumit.',
      paragraphs: [
        'Niraspire Labs adalah studio teknologi kreatif yang membantu pelaku UMKM, bisnis kuliner, toko lokal, penyedia jasa, hingga organisasi dan startup membangun kehadiran digital yang kredibel.',
        'Kami percaya pemilik usaha tidak perlu direpotkan oleh istilah teknis yang membingungkan. Fokus kami adalah menghadirkan tampilan yang bersih, cepat dibuka di ponsel, dan mudah diarahkan ke percakapan WhatsApp pelanggan.',
      ],
      principlesTitle: 'Pendekatan Kerja Kami',
      principles: [
        {
          title: 'Jelas sejak awal',
          detail: 'Ruang lingkup kerja dan estimasi biaya dijelaskan terbuka sebelum pengerjaan dimulai.',
        },
        {
          title: 'Ramah pengguna & ponsel',
          detail: 'Mayoritas pelanggan mengakses lewat ponsel, sehingga tata letak dan navigasi diprioritaskan untuk layar kecil maupun desktop.',
        },
        {
          title: 'Bertumbuh bertahap',
          detail: 'Mulai dari halaman sederhana atau katalog digital, lalu kembangkan fitur seiring pertumbuhan usaha.',
        },
      ],
    },
    services: {
      eyebrow: 'Produk & Layanan Kami',
      heading: 'Empat lini produk utama untuk membangun website hingga identitas visual usaha.',
      subheading:
        'Pilih kategori produk yang paling sesuai dengan tahap usaha Anda saat ini—mulai dari website dan sistem custom hingga poster, banner, dan logo.',
      umkmFocusTag: 'Fokus Utama UMKM',
      cardCtaLabel: 'Konsultasi Produk Ini',
      cardCtaPrefillPrefix: 'Halo Niraspire Labs, saya tertarik dengan produk',
      previewWebsiteTitle: 'Profil & Katalog Bisnis',
      previewWebsiteSub: 'Siap diakses di ponsel & terhubung ke WhatsApp.',
      previewWebsiteCta: 'Chat WhatsApp',
      previewPosterLabel: 'Format Digital & Cetak',
      previewBannerLabel: 'Spanduk · X-Banner · Sosmed',
      previewLogoLabel: 'Logo Baru & Redesign',
      items: [
        {
          id: 'website-software',
          number: '01.',
          title: 'Website & Software Development',
          description:
            'Pengembangan website profesional hingga sistem aplikasi berbasis web yang dirancang rapi, cepat diakses di ponsel, dan mendukung operasional bisnis.',
          subItems: [
            'Landing page',
            'Website company profile',
            'Website bisnis dan katalog produk',
            'Web application dan sistem custom',
          ],
          featuredForUmkm: true,
          audienceNote: 'Untuk UMKM, usaha lokal, organisasi, dan startup',
        },
        {
          id: 'poster-design',
          number: '02.',
          title: 'Poster Design',
          description:
            'Desain poster promosi dan informasi acara dengan komposisi teks yang mudah dibaca, siap digunakan untuk kebutuhan media sosial maupun cetak fisik.',
          subItems: [
            'Poster promosi',
            'Poster acara',
            'Poster digital dan cetak',
          ],
          featuredForUmkm: false,
          audienceNote: 'Siap pakai untuk media sosial maupun percetakan',
        },
        {
          id: 'banner-design',
          number: '03.',
          title: 'Banner Design',
          description:
            'Desain banner yang menarik perhatian untuk kebutuhan toko fisik, pameran, maupun kampanye pemasaran online agar pesan usaha langsung tersampaikan.',
          subItems: [
            'Banner promosi',
            'Spanduk usaha',
            'X-banner dan roll-up banner',
            'Banner media sosial',
          ],
          featuredForUmkm: false,
          audienceNote: 'Ukuran presisi untuk cetak toko dan kanal digital',
        },
        {
          id: 'logo-design',
          number: '04.',
          title: 'Logo Design',
          description:
            'Pembuatan identitas logo yang berkarakter dan mudah dikenali, baik untuk usaha baru, komunitas, maupun pembaruan logo lama agar tampil lebih modern.',
          subItems: [
            'Logo bisnis dan UMKM',
            'Logo komunitas dan organisasi',
            'Redesign logo',
          ],
          featuredForUmkm: false,
          audienceNote: 'Identitas visual berkarakter dan serbaguna',
        },
      ],
    },
    projects: {
      eyebrow: 'Proyek Pilihan',
      heading: 'Karya nyata dengan status pengembangan yang transparan.',
      subheading:
        'Kami membedakan secara jelas antara produk yang sudah aktif digunakan publik dan proyek yang masih berada di tahap pengembangan atau konsep.',
      githubLinkLabel: 'Lihat GitHub Studio',
      statusLabels: {
        live: 'Aktif / Live',
        in_development: 'Dalam Pengembangan',
        concept: 'Konsep Showcase',
      },
      previewLabels: {
        muarakuSearchPrompt: 'Dompet kulit coklat hilang di area stasiun...',
        muarakuMatchOne: 'Laporan Temuan Cocok',
        muarakuMatchTwo: 'Verifikasi Deskripsi AI',
        hadirColumns: ['Check-In', 'Divisi', 'Status'],
        temanColumns: ['Rencana', 'Berjalan', 'Selesai'],
      },
      items: {
        muaraku: {
          category: 'Platform Pencarian · AI',
          summary:
            'Platform barang hilang dan temuan (lost-and-found) berbasis AI untuk membantu masyarakat menemukan dan melaporkan barang dengan lebih terstruktur.',
          statusLabel: 'Aktif / Live',
          ctaLabel: 'Kunjungi muaraku.id',
          previewNote: 'Tangkapan layar resmi akan ditambahkan oleh pemilik studio.',
        },
        hadir: {
          category: 'Sistem Kehadiran',
          summary:
            'Platform absensi digital yang dirancang untuk memudahkan pencatatan kehadiran tim dan organisasi secara rapi berbasis web.',
          statusLabel: 'Dalam Pengembangan · Konsep Showcase',
          ctaLabel: 'Tautan rilis menyusul',
          previewNote: 'Pratinjau konsep — belum dirilis ke publik.',
        },
        teman: {
          category: 'Kolaborasi Tim',
          summary:
            'Platform manajemen tim untuk membantu koordinasi tugas, peran anggota, dan pemantauan aktivitas harian dalam satu ruang kerja web.',
          statusLabel: 'Dalam Pengembangan · Konsep Showcase',
          ctaLabel: 'Tautan rilis menyusul',
          previewNote: 'Pratinjau konsep — belum dirilis ke publik.',
        },
      },
    },
    process: {
      eyebrow: 'Alur Kerja',
      heading: 'Empat langkah sederhana dari ide hingga siap tayang.',
      subheading:
        'Proses terstruktur agar Anda selalu tahu tahapan yang sedang berjalan.',
      steps: [
        {
          number: '01.',
          title: 'Discuss',
          description:
            'Diskusikan tujuan usaha, target pelanggan, dan kebutuhan fitur utama Anda melalui WhatsApp atau pertemuan singkat.',
        },
        {
          number: '02.',
          title: 'Plan',
          description:
            'Kami menyusun struktur halaman, alur isi, dan estimasi biaya yang jelas sesuai cakupan yang disepakati.',
        },
        {
          number: '03.',
          title: 'Build',
          description:
            'Proses desain dan pengembangan dilakukan bertahap dengan pratinjau berkala agar sesuai karakter bisnis Anda.',
        },
        {
          number: '04.',
          title: 'Launch',
          description:
            'Pengujian tampilan desktop dan ponsel, penayangan website, serta serah terima panduan penggunaan dasar.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Estimasi Harga Awal',
      heading: 'Transparan sejak awal, fleksibel mengikuti kebutuhan.',
      subheading:
        'Semua nominal di bawah adalah estimasi awal agar Anda memiliki gambaran anggaran sebelum berkonsultasi.',
      startFromLabel: 'Mulai dari',
      recommendedTag: 'Paling Populer UMKM',
      starterHighlights: {
        'simple-landing': [
          '1 halaman ringkas & fokus konversi',
          'Tampilan rapi di ponsel & desktop',
          'Tombol langsung ke WhatsApp bisnis',
        ],
        'company-profile': [
          'Profil usaha, layanan, proyek & kontak',
          'Struktur navigasi profesional',
          'Siap bilingual & mudah ditemukan pelanggan',
        ],
        'digital-catalog': [
          'Daftar produk/menu dengan kategori rapi',
          'Harga produk jelas tanpa kirim PDF berat',
          'Tautan pesan cepat per produk via WhatsApp',
        ],
      },
      tableHeaders: {
        service: 'Layanan',
        estimate: 'Mulai dari',
        scope: 'Gambaran Cakupan',
      },
      rows: [
        {
          id: 'simple-landing',
          service: 'Simple Landing Page',
          price: 'Rp500.000+',
          isNumericStart: true,
          note: 'Satu halaman ringkas dengan informasi usaha dan tombol WhatsApp.',
        },
        {
          id: 'company-profile',
          service: 'Company Profile Website',
          price: 'Rp1.000.000+',
          isNumericStart: true,
          note: 'Profil usaha lengkap dengan bagian layanan, proyek, dan kontak.',
        },
        {
          id: 'digital-catalog',
          service: 'Digital Catalog',
          price: 'Rp1.500.000+',
          isNumericStart: true,
          note: 'Tampilan daftar produk/menu rapi dengan kategori dan tautan pesan.',
        },
        {
          id: 'business-website',
          service: 'Business Website',
          price: 'Rp2.000.000+',
          isNumericStart: true,
          note: 'Struktur multi-bagian untuk bisnis yang membutuhkan presentasi menyeluruh.',
        },
        {
          id: 'ui-ux-design',
          service: 'UI/UX Design',
          price: 'Rp500.000+',
          isNumericStart: true,
          note: 'Perancangan tampilan antarmuka dan alur pengguna.',
        },
        {
          id: 'custom-web-app',
          service: 'Web Application & Sistem Custom',
          price: 'Penawaran khusus',
          isNumericStart: false,
          note: 'Menyesuaikan alur kerja, hak akses, dan kompleksitas sistem.',
        },
        {
          id: 'poster-design',
          service: 'Poster Design',
          price: 'Penawaran khusus',
          isNumericStart: false,
          note: 'Poster promosi, poster acara, serta format siap digital dan cetak.',
        },
        {
          id: 'banner-design',
          service: 'Banner Design',
          price: 'Penawaran khusus',
          isNumericStart: false,
          note: 'Banner promosi, spanduk usaha, X-banner, roll-up banner, dan media sosial.',
        },
        {
          id: 'logo-design',
          service: 'Logo Design',
          price: 'Penawaran khusus',
          isNumericStart: false,
          note: 'Logo bisnis dan UMKM, komunitas/organisasi, serta redesign logo.',
        },
        {
          id: 'maintenance',
          service: 'Maintenance',
          price: 'Sesuai cakupan',
          isNumericStart: false,
          note: 'Penyesuaian konten dan pemeliharaan berkala sesuai kebutuhan.',
        },
      ],
      scopeNoticeTitle: 'Catatan Cakupan Harga & Biaya Pihak Ketiga',
      scopeNoticeBody:
        'Harga mulai dari Rp500.000+ hanya berlaku untuk Simple Landing Page dengan ruang lingkup sederhana dan terbatas. Penambahan halaman, penyusunan konten, desain khusus, basis data, panel admin, integrasi sistem, maupun fitur lanjutan dapat memengaruhi harga akhir.',
      thirdPartyNoticeBody:
        'Biaya domain, hosting, layanan API berbayar, dan langganan pihak ketiga dihitung terpisah apabila diperlukan.',
      ctaLabel: 'Minta Estimasi via WhatsApp',
      ctaPrefill:
        'Halo Niraspire Labs, saya ingin menanyakan estimasi harga untuk kebutuhan website/proyek bisnis saya.',
    },
    founders: {
      eyebrow: 'Meet Our Founders',
      heading: 'Empat pendiri di balik Niraspire Labs.',
      subheading:
        'Profil lengkap para pendiri sedang disiapkan oleh pemilik studio. Slot di bawah menjaga struktur informasi resmi tetap akurat.',
      placeholderNamePrefix: 'Pendiri',
      placeholderRole: 'Peran akan diperbarui',
      placeholderBio:
        'Biografi singkat dan latar belakang pendiri akan ditampilkan setelah data resmi dikonfirmasi.',
      placeholderPhotoLabel: 'Foto profil belum diunggah',
      profileLinkLabel: 'Lihat profil',
    },
    contact: {
      eyebrow: 'Hubungi Kami',
      heading: 'Ceritakan kebutuhan bisnis Anda langsung lewat WhatsApp.',
      subheading:
        'Tidak perlu bingung menentukan detail teknis di awal. Kirim pesan singkat mengenai usaha Anda, dan kami bantu susun opsi yang paling pas.',
      whatsappCardTitle: 'Konsultasi Langsung via WhatsApp',
      whatsappCardDescription:
        'Respons cepat untuk diskusi awal website UMKM, katalog digital, aplikasi web, maupun estimasi anggaran.',
      whatsappButtonLabel: 'Chat WhatsApp Sekarang',
      whatsappPrefill:
        'Halo Niraspire Labs, saya ingin berdiskusi mengenai pembuatan website atau solusi digital.',
      channelsTitle: 'Kanal Resmi Tersedia',
      pendingNote:
        'Kanal media sosial dan email tambahan akan ditampilkan setelah tautan resmi dikonfirmasi.',
    },
    footer: {
      tagline: 'Creative Technology Studio untuk UMKM dan bisnis yang terus berkembang.',
      quickLinksTitle: 'Navigasi',
      connectTitle: 'Tautan Resmi',
      copyright: 'Niraspire Labs. Seluruh hak cipta dilindungi.',
    },
  },

  en: {
    metaTitle: 'Niraspire Labs — Creative Technology Studio',
    nav: {
      items: [
        { id: 'home', href: '#home', label: 'Home' },
        { id: 'about', href: '#about', label: 'About' },
        { id: 'services', href: '#services', label: 'Products' },
        { id: 'projects', href: '#projects', label: 'Projects' },
        { id: 'pricing', href: '#pricing', label: 'Pricing' },
        { id: 'founders', href: '#founders', label: 'Founders' },
        { id: 'contact', href: '#contact', label: 'Contact' },
      ],
      whatsappCta: 'WhatsApp Us',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      langSwitchLabel: 'Select language',
    },
    hero: {
      positioning: 'Creative Technology Studio · For UMKM & Growing Businesses',
      headline: 'Digital Ideas, Built for Growing Businesses.',
      subheadline:
        'Niraspire Labs builds websites, custom web software, promotional posters, business banners, and brand logos explained in plain language with transparent starting prices for UMKM and startups.',
      primaryCta: 'Chat on WhatsApp',
      primaryCtaPrefill:
        'Hello Niraspire Labs, I would like to discuss a website or design product for my business.',
      secondaryCta: 'Explore Our Work',
      showcaseTitle: 'Studio Product Preview',
      showcaseDesktopLabel: 'Desktop View',
      showcaseMobileLabel: 'Mobile View',
      showcaseLines: [
        {
          tabLabel: 'Website & Software',
          title: 'Website & Software Development',
          subtitle: 'From landing pages and company profiles to product catalogs and custom web apps.',
          sampleTag: 'Product 01 · Web & Systems',
          sampleHeading: 'Business Profiles, Product Catalogs & Custom Web Systems',
          sampleCta: 'Message on WhatsApp',
          samplePoints: ['Landing page & company profile', 'Business site & product catalog', 'Web app & custom system'],
        },
        {
          tabLabel: 'Poster & Banner',
          title: 'Poster & Banner Design',
          subtitle: 'Print and digital promotional visuals for events, storefronts, and social media.',
          sampleTag: 'Products 02–03 · Visual Promo',
          sampleHeading: 'Promotional Posters, Storefront Banners, X-Banners & Social Media',
          sampleCta: 'Request Design',
          samplePoints: ['Promotional & event posters', 'Storefront & roll-up banners', 'Social media banners'],
        },
        {
          tabLabel: 'Logo Design',
          title: 'Logo Design & Redesign',
          subtitle: 'Distinctive brand marks for businesses, UMKM, communities, and organizations.',
          sampleTag: 'Product 04 · Brand Identity',
          sampleHeading: 'New Brand Marks or Modern Redesigns for Existing Logos',
          sampleCta: 'Discuss Logo',
          samplePoints: ['Business & UMKM logos', 'Community & organization logos', 'Logo redesign'],
        },
      ],
    },
    slogan: {
      eyebrow: 'Our Ethos',
      statement: 'Explore. Create. Aspire.',
      description:
        'We explore real business needs on the ground, create clear and dependable digital tools, and help local enterprises grow with confidence online.',
    },
    stats: {
      heading: 'Studio Snapshot',
      clientsLabel: 'Clients & Business Partners',
      clientsNeutralValue: 'Open for New Clients',
      clientsNeutralHint:
        'Ready to collaborate with UMKM, food businesses, local shops, and service providers.',
      clientsConfirmedHint:
        'UMKM, local businesses, and organizations we have collaborated with.',
      projectsLabel: 'Featured Initiatives & Projects',
      projectsHint: 'Live product and in-development builds showcased below.',
      servicesLabel: 'Core Product Lines',
      servicesHint: 'Websites & software, posters, banners, and logo design.',
    },
    about: {
      eyebrow: 'About Niraspire Labs',
      heading: 'A technology studio that keeps digital projects clear and approachable.',
      paragraphs: [
        'Niraspire Labs is a creative technology studio helping UMKM, food businesses, local retail shops, service providers, startups, and organizations build a trustworthy online presence.',
        'We believe business owners should never be slowed down by confusing technical jargon. Our focus is delivering clean layouts, fast mobile performance, and direct customer enquiries via WhatsApp.',
      ],
      principlesTitle: 'How We Work',
      principles: [
        {
          title: 'Clarity from day one',
          detail: 'Scope, deliverables, and starting price ranges are laid out openly before work begins.',
        },
        {
          title: 'Mobile-first practicality',
          detail: 'Most customers browse from their phones, so layouts and actions are built for effortless touch navigation.',
        },
        {
          title: 'Room to scale',
          detail: 'Start with a focused landing page or digital catalog and expand features as your business grows.',
        },
      ],
    },
    services: {
      eyebrow: 'Products & Services',
      heading: 'Four core product lines from websites and custom systems to visual branding.',
      subheading:
        'Choose the product category tailored to your current stage—whether you need a website, promotional posters, storefront banners, or a brand logo.',
      umkmFocusTag: 'Core UMKM Focus',
      cardCtaLabel: 'Discuss This Product',
      cardCtaPrefillPrefix: 'Hello Niraspire Labs, I am interested in',
      previewWebsiteTitle: 'Business Profile & Catalog',
      previewWebsiteSub: 'Mobile-friendly layout linked straight to WhatsApp.',
      previewWebsiteCta: 'Chat WhatsApp',
      previewPosterLabel: 'Digital & Print-Ready Formats',
      previewBannerLabel: 'Storefront · X-Banner · Social Media',
      previewLogoLabel: 'New Identity & Logo Redesign',
      items: [
        {
          id: 'website-software',
          number: '01.',
          title: 'Website & Software Development',
          description:
            'Professional websites and custom browser-based software crafted for clarity, fast mobile performance, and smooth business operations.',
          subItems: [
            'Landing page',
            'Company profile website',
            'Business website & product catalog',
            'Web application & custom system',
          ],
          featuredForUmkm: true,
          audienceNote: 'Ideal for UMKM, local shops, organizations, and startups',
        },
        {
          id: 'poster-design',
          number: '02.',
          title: 'Poster Design',
          description:
            'Promotional and event posters structured for instant readability and visual impact across social feeds as well as physical printouts.',
          subItems: [
            'Promotional poster',
            'Event poster',
            'Digital & print-ready poster',
          ],
          featuredForUmkm: false,
          audienceNote: 'Delivered ready for social channels and print houses',
        },
        {
          id: 'banner-design',
          number: '03.',
          title: 'Banner Design',
          description:
            'High-visibility banner layouts for physical storefronts, booths, and digital campaigns so customers notice your offer immediately.',
          subItems: [
            'Promotional banner',
            'Business storefront banner',
            'X-banner & roll-up banner',
            'Social media banner',
          ],
          featuredForUmkm: false,
          audienceNote: 'Sized accurately for print displays and online headers',
        },
        {
          id: 'logo-design',
          number: '04.',
          title: 'Logo Design',
          description:
            'Memorable visual marks crafted for growing businesses, UMKM, and communities—from brand-new logos to thoughtful modern redesigns.',
          subItems: [
            'Business & UMKM logo',
            'Community & organization logo',
            'Logo redesign',
          ],
          featuredForUmkm: false,
          audienceNote: 'Versatile identity assets for digital and print use',
        },
      ],
    },
    projects: {
      eyebrow: 'Selected Projects',
      heading: 'Real initiatives with honest project statuses.',
      subheading:
        'We clearly separate live public platforms from products currently in active development or concept stage.',
      githubLinkLabel: 'View Studio GitHub',
      statusLabels: {
        live: 'Live',
        in_development: 'In Development',
        concept: 'Concept Showcase',
      },
      previewLabels: {
        muarakuSearchPrompt: 'Brown leather wallet lost near station...',
        muarakuMatchOne: 'Potential Found Match',
        muarakuMatchTwo: 'AI Description Check',
        hadirColumns: ['Check-In', 'Team', 'Status'],
        temanColumns: ['Planned', 'Active', 'Done'],
      },
      items: {
        muaraku: {
          category: 'AI Platform · Lost & Found',
          summary:
            'An AI-powered lost-and-found platform built to help communities report and reconnect lost items in a structured way.',
          statusLabel: 'Live',
          ctaLabel: 'Visit muaraku.id',
          previewNote: 'Official screenshot asset will be added by the studio owner.',
        },
        hadir: {
          category: 'Attendance Platform',
          summary:
            'A digital attendance platform designed to streamline team and organizational check-ins through a clean web workflow.',
          statusLabel: 'In Development · Concept Showcase',
          ctaLabel: 'Release link pending',
          previewNote: 'Concept preview — not yet publicly released.',
        },
        teman: {
          category: 'Team Management',
          summary:
            'A team management platform built to organize daily tasks, member roles, and internal coordination in one workspace.',
          statusLabel: 'In Development · Concept Showcase',
          ctaLabel: 'Release link pending',
          previewNote: 'Concept preview — not yet publicly released.',
        },
      },
    },
    process: {
      eyebrow: 'Our Process',
      heading: 'Four clear steps from initial chat to launch.',
      subheading:
        'A straightforward workflow so you always know what happens next.',
      steps: [
        {
          number: '01.',
          title: 'Discuss',
          description:
            'Share your business goals, target customers, and must-have features via WhatsApp or a brief call.',
        },
        {
          number: '02.',
          title: 'Plan',
          description:
            'We outline page structure, content flow, and a clear estimate matched to the agreed scope.',
        },
        {
          number: '03.',
          title: 'Build',
          description:
            'Design and development move forward in visible stages with regular previews for your feedback.',
        },
        {
          number: '04.',
          title: 'Launch',
          description:
            'Cross-device testing on mobile and desktop, deployment, and basic handover guidance.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Starting Price Guide',
      heading: 'Clear starting estimates with no hidden surprises.',
      subheading:
        'All figures below are starting estimates to help you plan your budget before requesting a quotation.',
      startFromLabel: 'Start from',
      recommendedTag: 'Most Popular for UMKM',
      starterHighlights: {
        'simple-landing': [
          'Focused 1-page business introduction',
          'Responsive on mobile and desktop',
          'Direct WhatsApp enquiry button',
        ],
        'company-profile': [
          'Complete profile, services, projects & contact',
          'Credible agency-grade visual hierarchy',
          'Clear bilingual support & easy navigation',
        ],
        'digital-catalog': [
          'Organized product or menu categories',
          'Instant browser viewing without heavy PDFs',
          'Direct WhatsApp order action per item',
        ],
      },
      tableHeaders: {
        service: 'Service',
        estimate: 'Start from',
        scope: 'Typical Scope',
      },
      rows: [
        {
          id: 'simple-landing',
          service: 'Simple Landing Page',
          price: 'Rp500.000+',
          isNumericStart: true,
          note: 'A concise single-page site introducing your business with WhatsApp contact.',
        },
        {
          id: 'company-profile',
          service: 'Company Profile Website',
          price: 'Rp1.000.000+',
          isNumericStart: true,
          note: 'Structured profile covering about, services, projects, and enquiries.',
        },
        {
          id: 'digital-catalog',
          service: 'Digital Catalog',
          price: 'Rp1.500.000+',
          isNumericStart: true,
          note: 'Organized product or menu showcase with categories and order links.',
        },
        {
          id: 'business-website',
          service: 'Business Website',
          price: 'Rp2.000.000+',
          isNumericStart: true,
          note: 'Comprehensive multi-section presentation for established or scaling brands.',
        },
        {
          id: 'ui-ux-design',
          service: 'UI/UX Design',
          price: 'Rp500.000+',
          isNumericStart: true,
          note: 'Interface layout and user-flow design deliverables.',
        },
        {
          id: 'custom-web-app',
          service: 'Web Application & Custom System',
          price: 'Custom quotation',
          isNumericStart: false,
          note: 'Scoped according to workflows, user roles, and system complexity.',
        },
        {
          id: 'poster-design',
          service: 'Poster Design',
          price: 'Custom quotation',
          isNumericStart: false,
          note: 'Promotional posters, event posters, and digital or print-ready layouts.',
        },
        {
          id: 'banner-design',
          service: 'Banner Design',
          price: 'Custom quotation',
          isNumericStart: false,
          note: 'Promotional, storefront, X-banner, roll-up, and social media banners.',
        },
        {
          id: 'logo-design',
          service: 'Logo Design',
          price: 'Custom quotation',
          isNumericStart: false,
          note: 'Business & UMKM logos, community/organization logos, and logo redesigns.',
        },
        {
          id: 'maintenance',
          service: 'Maintenance',
          price: 'Based on scope',
          isNumericStart: false,
          note: 'Ongoing updates and technical upkeep tailored to your site.',
        },
      ],
      scopeNoticeTitle: 'Scope Notes & Separate Third-Party Costs',
      scopeNoticeBody:
        'The Rp500.000+ starting point applies strictly to a Simple Landing Page with a limited, straightforward scope. Additional pages, copywriting or content production, bespoke visual design, databases, admin panels, system integrations, and advanced features can increase the final quotation.',
      thirdPartyNoticeBody:
        'Domain registration, hosting, paid APIs, and third-party subscriptions are billed separately when applicable.',
      ctaLabel: 'Request a Quote on WhatsApp',
      ctaPrefill:
        'Hello Niraspire Labs, I would like to request a quotation for my business website or project.',
    },
    founders: {
      eyebrow: 'Meet Our Founders',
      heading: 'The four founders behind Niraspire Labs.',
      subheading:
        'Official founder profiles are being finalized by the studio owner. Placeholders below preserve the four-founder layout without invented details.',
      placeholderNamePrefix: 'Founder',
      placeholderRole: 'Role to be updated',
      placeholderBio:
        'Founder biography and background will appear here once official details are provided.',
      placeholderPhotoLabel: 'Profile photo pending',
      profileLinkLabel: 'View profile',
    },
    contact: {
      eyebrow: 'Contact Us',
      heading: 'Tell us about your business directly on WhatsApp.',
      subheading:
        'You do not need technical specs prepared beforehand. Send a short message about what your business needs and we will help outline practical options.',
      whatsappCardTitle: 'Direct WhatsApp Consultation',
      whatsappCardDescription:
        'Quick response for UMKM websites, digital catalogs, custom web applications, or budget estimates.',
      whatsappButtonLabel: 'Message on WhatsApp',
      whatsappPrefill:
        'Hello Niraspire Labs, I would like to discuss building a website or digital solution.',
      channelsTitle: 'Confirmed Channels',
      pendingNote:
        'Additional social media links and email will appear here once confirmed by the studio.',
    },
    footer: {
      tagline: 'Creative Technology Studio for UMKM and growing businesses.',
      quickLinksTitle: 'Navigation',
      connectTitle: 'Confirmed Links',
      copyright: 'Niraspire Labs. All rights reserved.',
    },
  },
};

export function formatOptionalStatValue(
  value: number | null,
  neutralFallback: string
): { hasNumber: boolean; display: string } {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return { hasNumber: true, display: String(value) };
  }
  return { hasNumber: false, display: neutralFallback };
}

export function formatCountUpDisplay(
  value: number,
  options?: {
    prefix?: string;
    suffix?: string;
    formatThousands?: boolean;
  }
): string {
  const safeValue = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  const numberPart = options?.formatThousands
    ? safeValue.toLocaleString('id-ID')
    : String(safeValue);
  return `${options?.prefix ?? ''}${numberPart}${options?.suffix ?? ''}`;
}

export function parseStartingPriceAmount(priceLabel: string): {
  amount: number;
  prefix: string;
  suffix: string;
} | null {
  const match = priceLabel.match(/^(Rp)([\d.]+)(\+?)$/);
  if (!match) return null;
  const numeric = Number(match[2].replace(/\./g, ''));
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return {
    prefix: match[1],
    amount: numeric,
    suffix: match[3] ?? '',
  };
}

