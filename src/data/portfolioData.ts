import type {
  AchievementItem,
  Language,
  ProjectCaseStudy,
  SapCourse,
  TechCategory,
  TimelineEntry,
} from '../types/portfolio';

export const PROFILE = {
  name: 'İbrahim Gündoğmuş',
  initials: 'İG',
  title: {
    en: 'SAP ABAP & Cloud Developer',
    tr: 'SAP ABAP & Cloud Developer',
  },
  email: 'ibrahimgndgms06@gmail.com',
  location: {
    en: 'Balıkesir / Ankara, Türkiye',
    tr: 'Balıkesir / Ankara, Türkiye',
  },
  githubUrl: 'https://github.com/ibrahimgndgms',
  githubLabel: 'github.com/ibrahimgndgms',
  linkedinUrl: 'https://www.linkedin.com/in/ibrahimg%C3%BCndo%C4%9Fmu%C5%9F',
  linkedinLabel: 'linkedin.com/in/ibrahimgündoğmuş',
  cvPdfPath: './cv/Ibrahim_Gundogmus_SAP_ABAP_CV.pdf',
  cvFileName: 'Ibrahim_Gundogmus_SAP_ABAP_CV.pdf',
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      projects: string;
      stack: string;
      timeline: string;
      learning: string;
      contact: string;
    };
    hero: {
      eyebrow: string;
      valueProp: string;
      ctaProjects: string;
      ctaCv: string;
      landscapeTitle: string;
      landscapeStatus: string;
      availability: string;
      kpis: { value: string; label: string; sub: string }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: { id: 'all' | 'abap-cloud' | 'integration' | 'classic-ui5'; label: string }[];
      challengeLabel: string;
      solutionLabel: string;
      archLabel: string;
      screensLabel: string;
      inspectBtn: string;
      githubBtn: string;
      ndaLabel: string;
      clickToZoom: string;
      modal: {
        overview: string;
        objects: string;
        engineering: string;
        code: string;
        gallery: string;
        layerCol: string;
        objectCol: string;
        purposeCol: string;
        close: string;
        ndaNotice: string;
      };
    };
    stack: {
      eyebrow: string;
      title: string;
      subtitle: string;
      learningTitle: string;
      learningSubtitle: string;
      provider: string;
    };
    timeline: {
      eyebrow: string;
      title: string;
      subtitle: string;
      experienceTag: string;
      educationTag: string;
      achievementsTitle: string;
      languagesTitle: string;
      languages: { name: string; level: string }[];
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      copyEmail: string;
      copied: string;
      sendEmail: string;
      downloadCv: string;
      locationLabel: string;
    };
    footer: {
      tagline: string;
      backToTop: string;
    };
  }
> = {
  en: {
    nav: {
      projects: 'Personal Projects',
      stack: 'Technical Stack',
      timeline: 'Experience & Education',
      learning: 'SAP Learning',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'SAP BTP ABAP Cloud · S/4HANA · Clean Core',
      valueProp:
        '4th-year Computer Engineering student building end-to-end SAP solutions across Classic ABAP, modern ABAP Cloud (Managed RAP, CDS, BTP), and live production integrations. Focused on Clean Core extensibility, role- and instance-based authorization, and automated ABAP Unit & ATC quality assurance.',
      ctaProjects: 'Explore Projects',
      ctaCv: 'CV',
      landscapeTitle: 'Engineering Snapshot',
      landscapeStatus: 'Clean Core Verified',
      availability: 'Open to SAP ABAP / BTP RAP roles & enterprise collaborations',
      kpis: [
        { value: 'PROD', label: 'Live Delivery', sub: 'PM/CS · HR · MM RFC & SOAP' },
        { value: '0 / 0', label: 'ATC Clean Core', sub: 'Errors / Warnings on BTP' },
        { value: '5', label: 'SAP Learning', sub: 'S4D400 through S4D427' },
        { value: '3.32', label: 'B.Sc. GPA', sub: 'Computer Eng. (100% EN)' },
      ],
    },
    projects: {
      eyebrow: 'Personal Projects',
      title: 'Personal Projects',
      subtitle:
        'Each case study breaks down the enterprise problem, end-to-end architectural flow, technical ABAP/RAP layers, and verified system screens.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'abap-cloud', label: 'ABAP Cloud & RAP' },
        { id: 'classic-ui5', label: 'Classic ABAP & SAPUI5' },
      ],
      challengeLabel: 'Business Challenge',
      solutionLabel: 'Architectural Solution',
      archLabel: 'System Architecture Flow',
      screensLabel: 'System Screens',
      inspectBtn: 'Full Case Study',
      githubBtn: 'GitHub Repo',
      ndaLabel: 'Confidential · NDA',
      clickToZoom: 'Click image to inspect fullscreen',
      modal: {
        overview: 'Problem & Solution Architecture',
        objects: 'Technical Objects & Repository Layers',
        engineering: 'Key Engineering Decisions & Edge Cases',
        code: 'Representative Implementation',
        gallery: 'Verified Application Screens',
        layerCol: 'Layer',
        objectCol: 'Technical Object',
        purposeCol: 'Responsibility',
        close: 'Close',
        ndaNotice:
          'NDA Compliance: Client identity, server IPs/URLs, System IDs (SID), and live production screenshots are strictly omitted. Architecture and technical problem-solving patterns are documented exclusively.',
      },
    },
    stack: {
      eyebrow: 'Technical Competency Matrix',
      title: 'Structured SAP & Engineering Stack',
      subtitle:
        'No subjective star ratings or arbitrary percentages—only production-applied frameworks, protocols, and development toolchains organized by architectural domain.',
      learningTitle: 'Official SAP Learning Curriculum',
      learningSubtitle:
        'Completed structured SAP tracks covering core ABAP programming, CDS data modeling, Clean Core extensibility, and advanced Managed RAP applications.',
      provider: 'learning.sap.com',
    },
    timeline: {
      eyebrow: 'Career & Academic Track',
      title: 'Experience & Education',
      subtitle:
        'From live S/4HANA production integrations and enterprise internship projects to computer engineering fundamentals and competitive software engineering.',
      experienceTag: 'Experience',
      educationTag: 'Education',
      achievementsTitle: 'Honors & Engineering Competitions',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Turkish', level: 'Native' },
        { name: 'English', level: 'Professional Working Proficiency' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s Build Reliable SAP Systems',
      subtitle:
        'Available for SAP ABAP / BTP RAP Developer roles, global consultancy teams, long-term internships, and enterprise integration projects.',
      copyEmail: 'Copy Email',
      copied: 'Copied to clipboard',
      sendEmail: 'Send Email',
      downloadCv: 'Preview CV',
      locationLabel: 'Location',
    },
    footer: {
      tagline: 'SAP ABAP & Cloud Engineering Portfolio · Built with Fiori Horizon clarity',
      backToTop: 'Back to top',
    },
  },
  tr: {
    nav: {
      projects: 'Kişisel Projelerim',
      stack: 'Teknik Yetkinlikler',
      timeline: 'Deneyim & Eğitim',
      learning: 'SAP Eğitimleri',
      contact: 'İletişim',
    },
    hero: {
      eyebrow: 'SAP BTP ABAP Cloud · S/4HANA · Clean Core',
      valueProp:
        "Bilgisayar Mühendisliği 4. sınıf öğrencisi olarak Classic ABAP'tan modern ABAP Cloud (Managed RAP, CDS, BTP) mimarilerine ve canlı sistem entegrasyonlarına kadar uçtan uca SAP çözümleri geliştiriyorum. Clean Core standartları, rol/instance bazlı yetkilendirme ve otomatik ABAP Unit / ATC test disiplinleriyle çalışıyorum.",
      ctaProjects: 'Projeleri İncele',
      ctaCv: 'CV',
      landscapeTitle: 'Mühendislik Özeti',
      landscapeStatus: 'Clean Core Doğrulamalı',
      availability: 'SAP ABAP / BTP RAP pozisyonları ve kurumsal projeler için ulaşılabilir',
      kpis: [
        { value: 'PROD', label: 'Canlı Teslimat', sub: 'PM/CS · HR · MM RFC & SOAP' },
        { value: '0 / 0', label: 'ATC Clean Core', sub: 'BTP Hata / Uyarı Sayısı' },
        { value: '5', label: 'SAP Eğitimi', sub: 'S4D400 – S4D427 Müfredatı' },
        { value: '3.32', label: 'Lisans GNO', sub: 'Bilgisayar Müh. (%100 İng.)' },
      ],
    },
    projects: {
      eyebrow: 'Kişisel Projelerim',
      title: 'Kişisel Projelerim',
      subtitle:
        'Her proje; kurumsal problem tanımı, uçtan uca sistem mimarisi akışı, teknik ABAP/RAP katmanları ve doğrulanmış ekran görüntüleriyle sunulmaktadır.',
      filters: [
        { id: 'all', label: 'Tümü' },
        { id: 'abap-cloud', label: 'ABAP Cloud & RAP' },
        { id: 'classic-ui5', label: 'Classic ABAP & SAPUI5' },
      ],
      challengeLabel: 'İş Problemi',
      solutionLabel: 'Mimari Çözüm',
      archLabel: 'Sistem Mimari Akışı',
      screensLabel: 'Uygulama Ekranları',
      inspectBtn: 'Tam Vaka Analizi',
      githubBtn: 'GitHub Reposu',
      ndaLabel: 'Gizli Proje · NDA',
      clickToZoom: 'Tam ekran incelemek için görsele tıklayın',
      modal: {
        overview: 'Problem & Çözüm Mimarisi',
        objects: 'Teknik Nesneler ve Mimari Katmanlar',
        engineering: 'Öne Çıkan Mühendislik Kararları',
        code: 'Örnek Kod Uygulaması',
        gallery: 'Doğrulanmış Sistem Ekranları',
        layerCol: 'Katman',
        objectCol: 'Teknik Nesne',
        purposeCol: 'Sorumluluk ve İşlev',
        close: 'Kapat',
        ndaNotice:
          'Müşteri Gizliliği (NDA): Müşteri firma adı, gerçek IP/URL bilgileri, Sistem ID (SID) ve canlı müşteri verisi içeren ekran görüntüleri kesinlikle paylaşılmamaktadır. Yalnızca kurgulanan mimari ve teknik çözüm yaklaşımı belgelenmiştir.',
      },
    },
    stack: {
      eyebrow: 'Teknik Yetkinlik Matrisi',
      title: 'Kategorize Edilmiş SAP & Yazılım Yığını',
      subtitle:
        'Sübjektif yıldız veya yüzde barları yerine; canlı projelerde ve BTP ortamında aktif olarak kullanılan teknolojiler mimari alanlarına göre gruplanmıştır.',
      learningTitle: 'Resmi SAP Eğitim Müfredatı',
      learningSubtitle:
        'Temel ABAP programlamadan CDS veri modelleme, Clean Core genişletilebilirlik ve ileri seviye Managed RAP geliştirmelerine kadar tamamlanan resmi eğitimler.',
      provider: 'learning.sap.com',
    },
    timeline: {
      eyebrow: 'Deneyim & Akademik Yolculuk',
      title: 'Deneyim & Eğitim',
      subtitle:
        'Canlı S/4HANA entegrasyon teslimatları, SAP ABAP staj projeleri, kodlama eğitmenliği ve %100 İngilizce Bilgisayar Mühendisliği geçmişi.',
      experienceTag: 'Deneyim',
      educationTag: 'Eğitim',
      achievementsTitle: 'Başarılar & Mühendislik Yarışmaları',
      languagesTitle: 'Diller',
      languages: [
        { name: 'Türkçe', level: 'Anadil' },
        { name: 'İngilizce', level: 'Profesyonel Çalışma Düzeyi' },
      ],
    },
    contact: {
      eyebrow: 'İletişim',
      title: 'Kurumsal SAP Projelerinde Birlikte Çalışalım',
      subtitle:
        'SAP ABAP / BTP RAP Developer rolleri, global danışmanlık ekipleri, uzun dönem staj veya proje bazlı iş birlikleri için doğrudan ulaşabilirsiniz.',
      copyEmail: 'E-postayı Kopyala',
      copied: 'Panoya kopyalandı',
      sendEmail: 'E-posta Gönder',
      downloadCv: 'CV Önizle',
      locationLabel: 'Konum',
    },
    footer: {
      tagline: 'SAP ABAP & Cloud Mühendislik Portfolyosu · SAP Fiori Horizon tasarım diliyle',
      backToTop: 'Yukarı çık',
    },
  },
};

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'fleet-management',
    category: 'abap-cloud',
    categoryLabel: { en: 'SAP BTP ABAP Cloud', tr: 'SAP BTP ABAP Cloud' },
    badge: { en: '3-Level Managed RAP', tr: '3 Seviyeli Managed RAP' },
    badgeTone: 'blue',
    date: { en: 'Dec 2026', tr: 'Ara 2026' },
    title: {
      en: 'Smart Fleet & Maintenance Logistics Cockpit',
      tr: 'Akıllı Filo & Bakım Lojistik Kokpiti',
    },
    subtitle: {
      en: '3-Level Managed RAP (strict 2, Draft), Early Numbering, Factory Action, Abstract Entity & DCL',
      tr: '3 Seviyeli Managed RAP (strict 2, Draft), Early Numbering, Factory Action, Abstract Entity ve DCL',
    },
    shortSummary: {
      en: '3-level Managed RAP (strict 2, Draft) fleet & maintenance app with early numbering, copy factory action, chained cost/status sync, and DCL.',
      tr: '3 seviyeli Managed RAP (strict 2, Draft) mimarisinde early numbering, kopyalama aksiyonu, zincirleme maliyet/durum senkronizasyonu ve DCL destekli filo yönetimi.',
    },
    systemObject: 'ZUI_FLEET_O4_06 · ZR_FLEET_VEH_06',
    githubUrl: 'https://github.com/ibrahimgndgms/smart-fleet-rap-cockpit',
    challenge: {
      en: 'Corporate fleet logistics require governing a 3-tier operational hierarchy (Vehicles → Maintenance Orders → Spare Part Items) with human-readable sequential keys, real-time cost aggregation, synchronized vehicle availability statuses, and strict business validations such as preventing mileage rollbacks.',
      tr: 'Kurumsal filo ve bakım-onarım süreçlerinde 3 seviyeli hiyerarşinin (Araç → Bakım İş Emri → Yedek Parça Kalemleri) okunabilir ardışık anahtarlarla yönetilmesi, anlık maliyet toplamlarının hesaplanması, araç statüsünün iş emirleriyle senkronize edilmesi ve kilometre düşürme gibi tutarsızlıkların engellenmesi gerekiyordu.',
    },
    solution: {
      en: 'Built a 3-level Managed RAP (strict 2, Draft) OData V4 Fiori Elements application with active+draft Early Numbering, a CopyVehicle Factory Action, a parameterized closing popup (ZA_CLOSE_ORDER_06), chained cross-entity EML determinations, Clean Core Message Class (ZMC_FLEET_06), Dynamic Feature Control, and plant-based DCL/instance authorization (ZAO_FLEET).',
      tr: 'Aktif ve taslak tablolarını birlikte denetleyen Early Numbering, CopyVehicle Factory Action, parametreli iş emri kapatma popup aksiyonu (ZA_CLOSE_ORDER_06), zincirleme EML determination akışları, Clean Core Message Class (ZMC_FLEET_06), Dynamic Feature Control ve tesis bazlı DCL/instance yetkilendirme (ZAO_FLEET) ile 3 seviyeli Managed RAP OData V4 Fiori Elements uygulaması geliştirildi.',
    },
    highlights: [
      {
        en: '3-Level Composition (Vehicle → Orders → Items) + Draft',
        tr: '3 Seviyeli Composition (Araç → İş Emri → Parça) + Draft',
      },
      {
        en: 'Early Numbering, Copy Factory Action & Closing Popup',
        tr: 'Early Numbering, Kopyalama Factory Action & Kapanış Popup',
      },
      {
        en: 'Chained EML Cost/Status Sync & Plant DCL Auth (ZAO_FLEET)',
        tr: 'Zincirleme EML Maliyet/Durum Senkronizasyonu & DCL (ZAO_FLEET)',
      },
    ],
    tags: [
      'SAP BTP ABAP Cloud',
      'Managed RAP (strict 2)',
      '3-Level Composition',
      'Draft',
      'Early Numbering',
      'Factory Action',
      'Abstract Entity',
      'Side Effects',
      'DCL & Instance Auth',
      'OData V4 & Fiori Elements',
    ],
    architectureFlow: [
      {
        label: '3-Level DB & Draft',
        sublabel: { en: 'veh / mnt / item (+ _d)', tr: 'veh / mnt / item (+ _d)' },
        layer: 'source',
      },
      {
        label: 'CDS & DCL',
        sublabel: { en: 'ZR_ / ZC_ + Plant DCL', tr: 'ZR_ / ZC_ + Tesis DCL' },
        layer: 'core',
      },
      {
        label: 'Behavior Pool',
        sublabel: { en: 'Chained EML · Early Num.', tr: 'Zincirleme EML · Early Num.' },
        layer: 'core',
      },
      {
        label: 'OData V4 UI',
        sublabel: { en: 'ZUI_FLEET_O4_06', tr: 'ZUI_FLEET_O4_06' },
        layer: 'service',
      },
    ],
    demoVideo: {
      src: './videos/fleet-demo.mp4',
      poster: './screenshots/fleet-management/01-vehicles-list-report.png',
      caption: {
        en: 'End-to-end Fiori Elements walkthrough: 3-level Vehicle → Maintenance Order → Spare Parts navigation, Draft validation, and Complete Order popup.',
        tr: 'Uçtan uca Fiori Elements demo kaydı: 3 seviyeli Araç → Bakım İş Emri → Yedek Parça akışı, Draft doğrulaması ve İş Emrini Tamamla diyaloğu.',
      },
    },
    screenshots: [
      {
        src: './screenshots/fleet-management/01-vehicles-list-report.png',
        tag: { en: 'Fiori List Report (Vehicles)', tr: 'Araç Filosu List Report' },
        caption: {
          en: 'Fiori Elements List Report displaying 10 seeded vehicles, #TEXT_FIRST plant names, semantic criticality badges (MUSAIT / BAKIMDA / SRVS DISI), and CopyVehicle / setOutOfService toolbar actions.',
          tr: 'Seed sınıfıyla yüklenen 10 aracı, #TEXT_FIRST tesis adlarını, renkli durum rozetlerini (MUSAIT / BAKIMDA / SRVS DISI) ve Aracı Kopyala / Hizmet Dışı Yap aksiyonlarını sunan List Report.',
        },
      },
      {
        src: './screenshots/fleet-management/02-vehicle-object-page.png',
        tag: { en: 'Level 1 → 2 · Vehicle & Orders', tr: '1. → 2. Seviye · Araç & İş Emirleri' },
        caption: {
          en: 'Vehicle Object Page (06 ANK 505) showing header details and its 0..* Maintenance Orders composition table with rolled-up order costs.',
          tr: 'Araç detay sayfası (06 ANK 505) ve altında toplam maliyetleri hesaplanmış 0..* Bakım İş Emirleri tablosu.',
        },
      },
      {
        src: './screenshots/fleet-management/03-order-items-grandchild.png',
        tag: { en: 'Level 2 → 3 · Order & Spare Parts', tr: '2. → 3. Seviye · İş Emri & Parça Kalemleri' },
        caption: {
          en: 'Maintenance Order Object Page (0000000001) displaying 3 Grandchild spare-part items summing to 9,900.00 TRY, closing note, and disabled Complete Order action for closed (CL) status.',
          tr: '3 alt yedek parça kaleminden 9,900.00 TRY toplam maliyet hesaplanan iş emri detayı; kapalı (CL) statüde İş Emrini Tamamla aksiyonu Dynamic Feature Control ile pasifleştirilmiş.',
        },
      },
      {
        src: './screenshots/fleet-management/04-complete-order-popup.png',
        tag: { en: 'Abstract Entity Popup (ZA_CLOSE_ORDER_06)', tr: 'Abstract Entity Kapanış Diyaloğu' },
        caption: {
          en: 'Parameterized CompleteOrder action driven by ZA_CLOSE_ORDER_06 Abstract Entity, capturing Completion Date and Closing Note before closing the order and syncing vehicle status.',
          tr: 'ZA_CLOSE_ORDER_06 Abstract Entity ile açılan İş Emrini Tamamla diyaloğu; tamamlanma tarihi ve kapanış notunu alarak iş emrini kapatıp araç statüsünü günceller.',
        },
      },
      {
        src: './screenshots/fleet-management/05-draft-mileage-validation.png',
        tag: { en: 'Draft Validation (ZMC_FLEET_06 / 001)', tr: 'Draft Kilometre Doğrulaması (ZMC_FLEET_06)' },
        caption: {
          en: 'Draft-mode validateMileage check using Clean Core Message Class ZMC_FLEET_06 (001), highlighting the field and blocking mileage values lower than the current 179,600 km record.',
          tr: 'Clean Core mesaj sınıfı ZMC_FLEET_06 (001) ile çalışan validateMileage kontrolü; mevcut 179,600 km değerinden düşük girişi alan bazlı uyarıyla engeller.',
        },
      },
    ],
    technicalObjects: [
      {
        layer: { en: '3-Level DB, Draft & Seed', tr: '3 Seviyeli DB, Draft & Seed' },
        objectName: 'zfleet_veh_06, zfleet_mnt_06, zfleet_item_06 (+ _d) · ZCL_FLEET_SEED_06',
        purpose: {
          en: 'Active and draft persistence for Vehicles, Maintenance Orders, and Spare Part Items, plus master data (zfleet_plant_t, zfleet_part_t) and demo data seed class.',
          tr: 'Araç, bakım iş emri ve yedek parça kalemleri için aktif/taslak tabloları, tesis/parça ana verileri ve otomatik test verisi üretici sınıfı.',
        },
      },
      {
        layer: { en: 'CDS Hierarchy & Value Helps', tr: 'CDS Hiyerarşisi & Value Help' },
        objectName: 'ZR_FLEET_VEH_06 / MNT_06 / ITEM_06 · ZC_FLEET_*_06 · ZI_FLEET_*_VH_06',
        purpose: {
          en: '3-level composition with grandchild-to-root _Vehicle delegation, StatusCriticality badges, and F4 Plant/Part Value Helps.',
          tr: 'Grandchild düğümün kök _Vehicle varlığına bağlandığı 3 seviyeli CDS hiyerarşisi, durum rozetleri ve Tesis/Parça F4 seçim yardımları.',
        },
      },
      {
        layer: { en: 'BDEF, Actions & Abstract Entity', tr: 'BDEF, Aksiyonlar & Abstract Entity' },
        objectName: 'ZBP_R_FLEET_VEH_06 · ZA_CLOSE_ORDER_06 · ZMC_FLEET_06',
        purpose: {
          en: 'Managed strict(2) Draft behavior, active+draft Early Numbering, CopyVehicle Factory Action, CompleteOrder popup, chained EML determinations, and i18n Message Class.',
          tr: 'Managed strict(2) Draft davranışı, aktif+taslak Early Numbering, CopyVehicle Factory Action, CompleteOrder popup, zincirleme EML ve çoklu dil mesaj sınıfı.',
        },
      },
      {
        layer: { en: 'OData V4 UI & Security', tr: 'OData V4 Arayüz & Güvenlik' },
        objectName: 'ZUI_FLEET_O4_06 · ZME_FLEET_*_06 · DCL ZR_FLEET_VEH_06 · ZAO_FLEET',
        purpose: {
          en: '3-level Fiori Elements UI (#TEXT_FIRST, field groups, Side Effects) protected by plant-level DCL, instance authorization, and Dynamic Feature Control.',
          tr: '3 seviyeli Fiori Elements arayüzü (#TEXT_FIRST, field group, Side Effects) ile tesis bazlı DCL, instance yetkilendirme ve Dynamic Feature Control.',
        },
      },
    ],
    engineeringNotes: [
      {
        title: {
          en: 'Active + Draft Early Numbering & Grandchild Root Delegation',
          tr: 'Aktif + Taslak Early Numbering ve 3. Seviye Kök Delegasyonu',
        },
        description: {
          en: 'Early Numbering reads the highest sequential key across both active and draft tables to prevent duplicate ID collisions during concurrent editing. Grandchild ZR_FLEET_ITEM_06 links directly to _Vehicle so locking, draft ownership, and authorization delegate cleanly to the root.',
          tr: 'Early Numbering hem aktif hem draft tablolarındaki en yüksek anahtarı kontrol ederek eşzamanlı taslak çakışmalarını önler. 3. seviye ZR_FLEET_ITEM_06 doğrudan kök _Vehicle varlığına bağlanarak kilit ve yetki delegasyonunu tek merkezde toplar.',
        },
      },
      {
        title: {
          en: '3-Level Chained EML Cost Roll-Up & Automatic Vehicle Status Sync',
          tr: '3 Katmanlı Zincirleme EML Maliyet ve Araç Statü Senkronizasyonu',
        },
        description: {
          en: 'Item changes calculate LineTotal, trigger Order-level TotalCost recalculation via ENTITY Orders BY \\_Items (preventing stale totals on item deletion), and synchronize Vehicle status between MT (In Maintenance) and AV (Available) as orders open or close.',
          tr: 'Parça satırındaki değişiklik LineTotal tutarını hesaplar, silme senaryolarında dahi tutarlı kalacak şekilde ENTITY Orders BY \\_Items ile üst iş emri TotalCost değerini günceller ve açık iş emri durumuna göre araç statüsünü otomatik MT / AV arasında senkronize eder.',
        },
      },
      {
        title: {
          en: 'Clean Core Message Class (ZMC_FLEET_06) & Dynamic Feature Control',
          tr: 'Clean Core Mesaj Sınıfı (ZMC_FLEET_06) ve Dinamik Özellik Kontrolü',
        },
        description: {
          en: 'Validations (validateMileage, validateDuplicateOrder, validateDates, validatePartCatalog) report structured T100 messages with %state_area and %path for exact Fiori field highlighting, while get_instance_features disables actions on closed (CL) orders and out-of-service (OO) vehicles.',
          tr: 'Tüm doğrulamalar %state_area ve %path ile ZMC_FLEET_06 mesaj sınıfından alan bazlı hata üretir; get_instance_features ise kapalı (CL) iş emirlerinde ve hizmet dışı (OO) araçlarda ilgili aksiyonları otomatik pasifleştirir.',
        },
      },
    ],
  },
  {
    id: 'quality-inspection',
    category: 'abap-cloud',
    categoryLabel: { en: 'SAP BTP ABAP Cloud', tr: 'SAP BTP ABAP Cloud' },
    badge: { en: 'ATC Clean Core: 0 Errors', tr: 'ATC Clean Core: 0 Hata' },
    badgeTone: 'emerald',
    date: { en: 'Nov 2026', tr: 'Kas 2026' },
    title: {
      en: 'Quality Inspection & Defect Management System',
      tr: 'Kalite Muayene & Kusur Yönetim Sistemi',
    },
    subtitle: {
      en: 'Managed RAP (strict 2, Draft), OData V4, Fiori Elements & Isolated ABAP Unit Tests',
      tr: 'Managed RAP (strict 2, Draft), OData V4, Fiori Elements ve İzole ABAP Unit Testleri',
    },
    shortSummary: {
      en: 'End-to-end Managed RAP (strict 2, Draft) batch quality app with automated risk scoring, plant auth, and 0-error ATC Clean Core.',
      tr: 'Otomatik risk skoru, fabrika bazlı yetki ve 0 hatalı ATC Clean Core uyumlu Managed RAP (strict 2, Draft) kalite kontrol uygulaması.',
    },
    systemObject: 'ZUI_INSP_O4_06 · ZR_INSP_HEADER_06',
    githubUrl: 'https://github.com/ibrahimgndgms/sap-rap-quality-inspection',
    challenge: {
      en: 'Manufacturing plants require strict batch quality tracking where defect items dynamically calculate risk scores, critical severity findings enforce mandatory explanations, and approved/rejected orders become immutable per plant authorization.',
      tr: 'Üretim tesislerinde parti bazlı kalite muayenelerinin izlenmesi, alt kusur kalemlerinden anlık risk skoru hesaplanması, kritik hatalarda zorunlu açıklama denetimi ve fabrika bazlı yetkiyle onay/ret sonrası kayıt kilitleme ihtiyacı.',
    },
    solution: {
      en: 'Built a Clean Core Managed RAP (strict 2, Draft) application with 0..* Header-Item composition, real-time EML Determinations & Side Effects, an Abstract Entity rejection popup (ZA_REJECT_REASON_06), Plant-level Instance Authorization (ZAO_INSP06), and cl_cds_test_environment ABAP Unit tests.',
      tr: '0..* Composition (Header–Item) yapısında Draft destekli Managed RAP (strict 2) mimarisi kurgulandı; EML Determination/Side Effects ile otomatik risk hesabı, Abstract Entity (ZA_REJECT_REASON_06) reddetme popup aksiyonu, ZAO_INSP06 üretim yeri yetkilendirmesi ve cl_cds_test_environment birim testleri uygulandı.',
    },
    highlights: [
      { en: '0..* Composition + Full Draft Lifecycle', tr: '0..* Composition + Tam Draft Yaşam Döngüsü' },
      { en: 'Plant Instance Auth (ZAO_INSP06) & Dynamic Feature Control', tr: 'Üretim Yeri Yetkilendirme (ZAO_INSP06) & Dynamic Feature Control' },
      { en: 'ATC Clean Core: 0 Error, 0 Warning', tr: 'ATC Clean Core: 0 Error, 0 Warning' },
    ],
    tags: [
      'SAP BTP ABAP Cloud',
      'Managed RAP (strict 2)',
      'Draft',
      'CDS View Entities',
      'EML',
      'Abstract Entity',
      'OData V4',
      'Fiori Elements',
      'ABAP Unit',
      'ATC Clean Core',
    ],
    architectureFlow: [
      {
        label: 'DB & Draft',
        sublabel: { en: 'zinsp_header_06 / _d', tr: 'zinsp_header_06 / _d' },
        layer: 'source',
      },
      {
        label: 'CDS Entities',
        sublabel: { en: '0..* Composition + VH', tr: '0..* Composition + VH' },
        layer: 'core',
      },
      {
        label: 'Managed BDEF',
        sublabel: { en: 'EML · Auth · Side Effects', tr: 'EML · Yetki · Side Effects' },
        layer: 'core',
      },
      {
        label: 'OData V4',
        sublabel: { en: 'ZUI_INSP_O4_06', tr: 'ZUI_INSP_O4_06' },
        layer: 'service',
      },
      {
        label: 'Fiori Elements',
        sublabel: { en: 'List Report & Object Page', tr: 'List Report & Object Page' },
        layer: 'ui',
      },
    ],
    screenshots: [
      {
        src: './screenshots/quality-inspection/01-fiori-list-report.png',
        tag: { en: 'Fiori List Report', tr: 'Fiori List Report Ekranı' },
        caption: {
          en: 'Fiori Elements List Report with filter bar, virtual StatusCriticality badges (AP / RJ / NW), and aggregated Total Risk Score.',
          tr: 'Filtre çubuğu, sanal StatusCriticality renkli rozetleri (AP / RJ / NW) ve toplam risk skorunu gösteren Fiori Elements List Report.',
        },
      },
      {
        src: './screenshots/quality-inspection/02-object-page-defects.png',
        tag: { en: 'Object Page & Feature Control', tr: 'Object Page & Dinamik Özellik Kontrolü' },
        caption: {
          en: 'Object Page displaying 0..* Defect Items composition with Dynamic Feature Control disabling actions on finalized (RJ) inspections.',
          tr: '0..* kusur kalemlerini gösteren Object Page; Dynamic Feature Control ile reddedilmiş (RJ) kayıtta aksiyon butonları otomatik pasifleştirilmiş.',
        },
      },
      {
        src: './screenshots/quality-inspection/03-reject-reason-popup.png',
        tag: { en: 'Abstract Entity Popup', tr: 'Abstract Entity Reddetme Diyaloğu' },
        caption: {
          en: 'Parameterized RejectBatch action driven by ZA_REJECT_REASON_06 Abstract Entity, capturing operator reason before setting RJ status.',
          tr: 'ZA_REJECT_REASON_06 Abstract Entity parametresiyle tetiklenen Reddetme Gerekçesi popup dialog penceresi.',
        },
      },
      {
        src: './screenshots/quality-inspection/04-plant-value-help.png',
        tag: { en: 'Value Help + Validation', tr: 'Üretim Yeri F4 Value Help & Doğrulama' },
        caption: {
          en: 'F4 Plant Value Help (ZI_PLANT_VH) configured with useForValidation: true to automatically reject invalid plant entries.',
          tr: 'useForValidation: true ile geçersiz girişleri RAP katmanında otomatik engelleyen F4 Üretim Yeri (Plant) Value Help ekranı.',
        },
      },
      {
        src: './screenshots/quality-inspection/05-atc-clean-core.png',
        tag: { en: 'ATC Clean Core (0/0)', tr: 'ATC Clean Core Taraması (0/0)' },
        caption: {
          en: 'Eclipse ADT ABAP Test Cockpit scan under ABAP_CLOUD_DEVELOPMENT_DEFAULT variant: 0 Errors and 0 Warnings.',
          tr: 'Eclipse ADT üzerinde ABAP_CLOUD_DEVELOPMENT_DEFAULT varyantı ile alınan 0 Error, 0 Warning ATC Clean Core sonucu.',
        },
      },
    ],
    technicalObjects: [
      {
        layer: { en: 'Database & Draft', tr: 'Veritabanı & Draft' },
        objectName: 'zinsp_header_06, zinsp_items_06 (+ _d)',
        purpose: {
          en: 'Active persistence and stateful draft storage for inspection headers and defect child rows.',
          tr: 'Kalite kontrol başlık/kalem kayıtları ve stateful taslak (Draft) verilerinin saklanması.',
        },
      },
      {
        layer: { en: 'Master Data & Value Help', tr: 'Ana Veri & Value Help' },
        objectName: 'ZI_PLANT_VH, ZI_DEFECT_TYPE_VH',
        purpose: {
          en: 'Reference F4 search helps with useForValidation: true automatic input enforcement.',
          tr: 'F4 seçim yardımları ve useForValidation: true ile otomatik kod doğrulama.',
        },
      },
      {
        layer: { en: 'Root & Child CDS', tr: 'Base CDS View Entities' },
        objectName: 'ZR_INSP_HEADER_06 / ZR_INSP_ITEM_06',
        purpose: {
          en: '0..* Composition hierarchy, Total/Local ETag optimistic locking, and CASE StatusCriticality calculation.',
          tr: '0..* Composition hiyerarşisi, ETag eşzamanlılık kontrolü ve StatusCriticality hesaplaması.',
        },
      },
      {
        layer: { en: 'Abstract Entity', tr: 'Abstract Entity' },
        objectName: 'ZA_REJECT_REASON_06',
        purpose: {
          en: 'Transient parameter entity driving the Fiori Elements rejection reason popup dialog.',
          tr: 'RejectBatch aksiyonunda reddetme gerekçesini popup dialog ile taşıyan geçici varlık.',
        },
      },
      {
        layer: { en: 'Behavior Pool & Auth', tr: 'Behavior Pool & Yetki' },
        objectName: 'ZBP_R_INSP_HEADER_06 · ZAO_INSP06',
        purpose: {
          en: 'EML determinations, validations, dynamic feature control, plant-level instance auth, and ABAP Unit test double.',
          tr: 'EML determination/validation, dinamik özellik kontrolü, fabrika bazlı yetkilendirme ve ABAP Unit testleri.',
        },
      },
    ],
    engineeringNotes: [
      {
        title: { en: 'Real-Time Risk Scoring via Determinations & Side Effects', tr: 'Determination & Side Effects ile Anlık Risk Hesabı' },
        description: {
          en: 'Whenever defect items are added, removed, or severity changes, calculateTotalRisk aggregates item severities via READ ENTITIES IN LOCAL MODE and refreshes the UI instantly via BDEF Side Effects without full page reloads.',
          tr: 'Kusur kalemleri eklendiğinde, silindiğinde veya şiddet güncellendiğinde calculateTotalRisk tüm kalemleri READ ENTITIES IN LOCAL MODE ile okuyup TotalRiskScore alanını BDEF Side Effects üzerinden sayfa yenilenmeden günceller.',
        },
      },
      {
        title: { en: 'Severity 5 Mandatory Comment & Dynamic Feature Control', tr: 'Kritik Şiddet (5) Denetimi ve Dinamik Buton Kilitleme' },
        description: {
          en: 'get_instance_features dynamically locks Update, Delete, Approve, and Reject actions once status reaches AP/RJ, while marking DefectComment mandatory whenever Severity = 5.',
          tr: 'get_instance_features metodu AP/RJ durumundaki belgelerde güncelleme, silme ve onay/ret aksiyonlarını kilitler; alt kalemde Severity = 5 olduğunda açıklama alanını zorunlu (fc-f-mandatory) yapar.',
        },
      },
      {
        title: { en: 'Isolated ABAP Unit Testing (cl_cds_test_environment)', tr: 'İzole ABAP Unit Testleri (cl_cds_test_environment)' },
        description: {
          en: 'Decoupled database dependencies using CDS Test Doubles so status transitions, risk calculations, and future-date validations execute deterministically without polluting database tables.',
          tr: 'cl_cds_test_environment ile gerçek veritabanı tabloları izole edilerek durum geçişleri, risk skoru hesabı ve ileri tarih validasyonları tekrarlanabilir otomatik birim testlerle doğrulandı.',
        },
      },
    ],
    codeSnippet: {
      title: { en: 'ZR_INSP_HEADER_06 — Virtual StatusCriticality & BDEF Rules', tr: 'ZR_INSP_HEADER_06 — Sanal Criticality & BDEF Kuralları' },
      language: 'abap',
      code: `// CDS View Entity: Virtual Criticality Badge Computation
case status
  when 'AP' then 3   // Positive (Green - Approved)
  when 'RJ' then 1   // Negative (Red - Rejected)
  else 2             // Critical (Amber - New / In Review)
end as StatusCriticality

// Managed RAP BDEF Excerpt (strict 2, Draft-Enabled)
action ( features : instance, authorization : update )
  ApproveBatch result [1] $self;
action ( features : instance, authorization : update )
  RejectBatch parameter ZA_REJECT_REASON_06 result [1] $self;`,
    },
  },
  {
    id: 'equipment-portal',
    category: 'classic-ui5',
    categoryLabel: { en: 'SAPUI5 & OData V2', tr: 'SAPUI5 & OData V2' },
    badge: { en: 'Fiori Freestyle + SEGW', tr: 'Fiori Freestyle + SEGW' },
    badgeTone: 'blue',
    date: { en: 'Aug 2026', tr: 'Ağu 2026' },
    title: {
      en: 'Equipment Management Portal (zequip)',
      tr: 'Ekipman Yönetim Portalı (zequip)',
    },
    subtitle: {
      en: 'SAPUI5 Fiori Freestyle Master-Detail UI, SEGW OData V2 (_DPC_EXT CRUD/MERGE) & SE11 Persistence',
      tr: 'SAPUI5 Fiori Freestyle Master-Detail Arayüz, SEGW OData V2 (_DPC_EXT CRUD/MERGE) ve SE11 Veritabanı',
    },
    shortSummary: {
      en: 'Master-Detail SAPUI5 portal over SEGW OData V2 with case-insensitive live search and one-click MERGE status updates.',
      tr: 'SEGW OData V2 ve Master-Detail SAPUI5 ile harf duyarsız canlı arama ve tek tıkla MERGE ekipman durum yönetimi.',
    },
    systemObject: 'zequip · ZIGT_EQUIP · EquipmentSetSet',
    challenge: {
      en: 'Shop-floor teams needed a responsive web portal to monitor industrial equipment statuses (Active, Under Maintenance, Faulty), locate machinery instantly across locations, and update status records back to SAP without opening SAP GUI.',
      tr: 'Saha ekiplerinin endüstriyel ekipman durumlarını (Aktif, Bakımda, Arızalı) SAP GUI kullanmadan tek bir Fiori portalından izlemesi, lokasyon/ekipman adına göre anlık araması ve tek tıkla SAP veritabanını güncellemesi hedeflendi.',
    },
    solution: {
      en: 'Built an end-to-end SAPUI5 Fiori Freestyle Master-Detail web app connected to a custom SEGW OData V2 service (_DPC_EXT CRUD & MERGE methods) over ZIGT_EQUIP, featuring case-insensitive live search (liveChange) and instant OData MERGE status updates.',
      tr: 'ZIGT_EQUIP tablosu, SEGW OData V2 servisi (_DPC_EXT CRUD/MERGE metotları) ve Master-Detail SAPUI5 arayüzü entegre edildi; harf duyarsız canlı arama (liveChange) ve tek tıkla OData MERGE durum güncelleme akışları kurgulandı.',
    },
    highlights: [
      { en: 'End-to-End SAPUI5 ↔ SEGW OData V2 CRUD/MERGE', tr: 'Uçtan Uca SAPUI5 ↔ SEGW OData V2 CRUD/MERGE' },
      { en: 'Case-Insensitive Live Search (liveChange)', tr: 'Harf Duyarsız Canlı Arama (liveChange)' },
      { en: 'One-Click Status Updates Verified in SE16N', tr: 'SE16N Doğrulamalı Tek Tıkla Durum Güncelleme' },
    ],
    tags: [
      'SAPUI5',
      'Fiori Freestyle',
      'Master-Detail',
      'OData V2 (SEGW)',
      '_DPC_EXT',
      'CRUD / MERGE',
      'OO ABAP',
      'SE11',
    ],
    architectureFlow: [
      {
        label: 'SE11 Table',
        sublabel: { en: 'ZIGT_EQUIP Persistence', tr: 'ZIGT_EQUIP Tablosu' },
        layer: 'source',
      },
      {
        label: 'ABAP _DPC_EXT',
        sublabel: { en: 'GetEntitySet / Update', tr: 'Listeleme / Güncelleme' },
        layer: 'core',
      },
      {
        label: 'SEGW OData V2',
        sublabel: { en: 'EquipmentSetSet MERGE', tr: 'EquipmentSetSet MERGE' },
        layer: 'service',
      },
      {
        label: 'SAPUI5 MVC',
        sublabel: { en: 'Master-Detail & Live Search', tr: 'Master-Detail & Canlı Arama' },
        layer: 'ui',
      },
    ],
    screenshots: [
      {
        src: './screenshots/equipment-portal/01-equipment-list.png',
        tag: { en: 'Master List', tr: 'Ekipman Listesi' },
        caption: {
          en: 'Equipment Management Portal main screen listing industrial assets, locations, and semantic status badges (Active / Maintenance / Faulty).',
          tr: 'Endüstriyel ekipmanları, lokasyonları ve renkli durum rozetlerini (Aktif / Bakımda / Arızalı) listeleyen ana ekran.',
        },
      },
      {
        src: './screenshots/equipment-portal/02-live-search.png',
        tag: { en: 'Live Search', tr: 'Canlı Arama' },
        caption: {
          en: 'Instant case-insensitive live filtering via SAPUI5 liveChange event ("YAZ" instantly resolves "YAZICI").',
          tr: 'liveChange olayı ve caseSensitive: false ayarıyla anlık harf duyarsız arama ("YAZ" → "YAZICI").',
        },
      },
      {
        src: './screenshots/equipment-portal/03-equipment-detail-actions.png',
        tag: { en: 'Detail & MERGE Actions', tr: 'Detay & OData MERGE Aksiyonları' },
        caption: {
          en: 'Equipment Detail view with one-click footer action buttons triggering OData MERGE updates (Report Fault / Maintenance / Activate).',
          tr: 'Tek tıkla OData MERGE isteği gönderen ekipman detay sayfası (Arıza Bildir / Bakıma Al / Aktif Et).',
        },
      },
      {
        src: './screenshots/equipment-portal/04-create-equipment-dialog.png',
        tag: { en: 'Create Dialog', tr: 'Yeni Ekipman Diyaloğu' },
        caption: {
          en: 'Modal creation dialog validating required Equipment ID, Name, Location, and initial operational status via OData CREATE.',
          tr: 'Zorunlu alan doğrulamalı ve OData CREATE entegrasyonlu Yeni Ekipman Ekle penceresi.',
        },
      },
      {
        src: './screenshots/equipment-portal/05-se16n-db-verification.png',
        tag: { en: 'SE16N DB Verification', tr: 'SE16N Veritabanı Doğrulaması' },
        caption: {
          en: 'Direct SAP backend verification in SE16N confirming persisted records and status codes inside ZIGT_EQUIP.',
          tr: 'SAPUI5 üzerinden yapılan değişikliklerin ZIGT_EQUIP tablosuna kalıcı yansıdığını gösteren SE16N doğrulaması.',
        },
      },
    ],
    technicalObjects: [
      {
        layer: { en: 'Database (SE11)', tr: 'Veritabanı (SE11)' },
        objectName: 'ZIGT_EQUIP',
        purpose: {
          en: 'Stores Equipment ID, Name, Location, and operational Status codes (A/M/E).',
          tr: 'Ekipman ID, ad, lokasyon ve operasyonel durum kodlarını (Aktif/Bakımda/Arızalı) tutar.',
        },
      },
      {
        layer: { en: 'OData Gateway (SEGW)', tr: 'OData Servisi (SEGW)' },
        objectName: 'EquipmentSetSet',
        purpose: {
          en: 'RESTful OData V2 bridge connecting SAP backend data models with the SAPUI5 client.',
          tr: 'ABAP backend ile SAPUI5 önyüzü arasındaki OData V2 veri köprüsü.',
        },
      },
      {
        layer: { en: 'ABAP Provider (SE24)', tr: 'ABAP Mantığı (SE24)' },
        objectName: '_DPC_EXT (CRUD & MERGE)',
        purpose: {
          en: 'Implements GET_ENTITYSET, GET_ENTITY, CREATE_ENTITY, and UPDATE_ENTITY (MERGE) persistence.',
          tr: 'Listeleme, tekil okuma, oluşturma ve MERGE güncelleme işlemlerini yönetir.',
        },
      },
      {
        layer: { en: 'Frontend (SAPUI5)', tr: 'Önyüz (SAPUI5)' },
        objectName: 'Fiori Freestyle XML Views & Controllers',
        purpose: {
          en: 'Master-Detail routing, liveChange search filtering, create dialog, and status action footer.',
          tr: 'Master-Detail gezinme, canlı filtreleme, yeni kayıt diyaloğu ve durum aksiyon butonları.',
        },
      },
    ],
    engineeringNotes: [
      {
        title: { en: 'Case-Insensitive Instant Filtering', tr: 'Harf Duyarsız Canlı Arama Deneyimi' },
        description: {
          en: 'Bound SearchField liveChange to multi-field SAPUI5 Filter arrays with caseSensitive: false so operators find equipment or cities on every keystroke without submitting.',
          tr: 'SearchField liveChange olayı çoklu Filter dizisi ve caseSensitive: false ile bağlanarak her tuş vuruşunda anlık ekipman/lokasyon filtrelemesi sağlandı.',
        },
      },
      {
        title: { en: 'Lightweight OData MERGE Status Updates', tr: 'Hafif OData MERGE Durum Güncellemesi' },
        description: {
          en: 'Footer status actions send partial MERGE requests directly to EquipmentSetSet, updating only the status field in ZIGT_EQUIP and refreshing the binding immediately.',
          tr: 'Detay ekranındaki durum butonları EquipmentSetSet ucuna kısmi OData MERGE isteği göndererek ZIGT_EQUIP tablosunu anında günceller ve arayüzü senkronize eder.',
        },
      },
    ],
    codeSnippet: {
      title: { en: 'SAPUI5 Live Search & OData Status Update Handler', tr: 'SAPUI5 Canlı Arama & OData Durum Güncelleme' },
      language: 'javascript',
      code: `onSearch: function (oEvent) {
  const sQuery = oEvent.getParameter("newValue");
  const aFilters = sQuery ? [
    new Filter({
      filters: [
        new Filter({ path: "EquipName", operator: FilterOperator.Contains, value1: sQuery, caseSensitive: false }),
        new Filter({ path: "Location",  operator: FilterOperator.Contains, value1: sQuery, caseSensitive: false })
      ],
      and: false
    })
  ] : [];
  this.byId("equipmentTable").getBinding("items").filter(aFilters);
}`,
    },
  },
  {
    id: 'job-cockpit',
    category: 'classic-ui5',
    categoryLabel: { en: 'Classic ABAP & OO', tr: 'Classic ABAP & OO' },
    badge: { en: 'OO ABAP + Dynpro + Locks', tr: 'OO ABAP + Dynpro + Lock' },
    badgeTone: 'slate',
    date: { en: 'Aug 2026', tr: 'Ağu 2026' },
    title: {
      en: 'Job Tracking Cockpit (ZIG_JOB_COCKPIT)',
      tr: 'İş Takip Kokpiti (ZIG_JOB_COCKPIT)',
    },
    subtitle: {
      en: 'Modular OO ABAP (3 Classes), 4 Dynpro Screens, Container ALV, SNRO, Lock Object & Dual PBO/PAI Auth',
      tr: '3 OO ABAP Sınıfı, 4 Dynpro Ekranı, Container ALV, SNRO, Kilit Nesnesi (ENQUEUE) & Çift PBO/PAI Yetkilendirme',
    },
    shortSummary: {
      en: 'Modular 3-class OO ABAP cockpit with 4 Dynpro screens, Container ALV, SNRO auto-numbering, lock objects, and PBO/PAI auth.',
      tr: '3 OO ABAP sınıfı, 4 Dynpro ekranı, Container ALV, SNRO, kilit nesnesi (ENQUEUE) ve PBO/PAI yetkilendirmeli iş takip kokpiti.',
    },
    systemObject: 'T-Code: ZIG_JOBS · ZIG_JOB_COCKPIT',
    githubUrl: 'https://github.com/ibrahimgndgms/sap-abap-classic/tree/main/01-ZIG_JOBS-Job-Tracking-Cockpit',
    challenge: {
      en: 'Cross-departmental task management inside SAP NetWeaver required centralized KPI visibility, automatic sequential numbering across both cockpit and table maintenance views, concurrency protection against simultaneous edits, and strict Manager vs. User permissions.',
      tr: 'Şirket içi departmanlar arası iş takibinde; merkezi KPI kokpiti, hem kokpit hem bakım tablosunda otomatik numara üretimi, eşzamanlı düzenleme çakışmalarının engellenmesi ve Yönetici/Kullanıcı yetki ayrımı gerekiyordu.',
    },
    solution: {
      en: 'Designed a modular 3-class OO ABAP architecture (Manager, Analytics, Utilities) powering 4 Dynpro screens (KPI Dashboard 101, Creation 102, Container ALV 103, Detail 109), backed by SNRO numbering (ZIG_JOB_NO), active-only Help View Search Help, EZ_ZIGT_JOBS Lock Object, and PBO+PAI ZIG_J_AUTH checks.',
      tr: '3 OO ABAP sınıfı (Manager, Analytics, Utilities) ve 4 Dynpro ekranı (101 KPI Dashboard, 102 Kayıt, 103 Container ALV, 109 Detay) kurgulandı; SNRO (ZIG_JOB_NO), aktif personel Help View, EZ_ZIGT_JOBS kilit nesnesi ve PBO+PAI ZIG_J_AUTH rol kontrolleri entegre edildi.',
    },
    highlights: [
      { en: '3 Modular OO Classes + 4 Dynpro Screens & Container ALV', tr: '3 Modüler OO Sınıfı + 4 Dynpro Ekranı & Container ALV' },
      { en: 'ENQUEUE_EZ_ZIGT_JOBS Concurrency Lock Protection', tr: 'ENQUEUE_EZ_ZIGT_JOBS Eşzamanlı Kilit Koruması' },
      { en: 'Dual PBO/PAI Role Enforcement (Admin vs. User)', tr: 'Çift PBO/PAI Rol Koruması (Yönetici / Kullanıcı)' },
    ],
    tags: [
      'OO ABAP',
      'Dynpro (PBO/PAI)',
      'Container ALV',
      'SE11 DDIC',
      'Lock Object (ENQUEUE)',
      'Authority-Check',
      'SNRO',
      'Search Help / Help View',
    ],
    architectureFlow: [
      {
        label: 'SE11 & SNRO',
        sublabel: { en: 'ZIGT_JOBS + ZIG_JOB_NO', tr: 'ZIGT_JOBS + ZIG_JOB_NO' },
        layer: 'source',
      },
      {
        label: 'OO ABAP Layer',
        sublabel: { en: 'Manager · Analytics · Util', tr: 'Manager · Analytics · Util' },
        layer: 'core',
      },
      {
        label: 'Lock & Auth',
        sublabel: { en: 'EZ_ZIGT_JOBS · ZIG_J_AUTH', tr: 'EZ_ZIGT_JOBS · ZIG_J_AUTH' },
        layer: 'quality',
      },
      {
        label: 'Dynpro & ALV',
        sublabel: { en: 'Screens 101 · 102 · 103 · 109', tr: 'Ekran 101 · 102 · 103 · 109' },
        layer: 'ui',
      },
    ],
    screenshots: [
      {
        src: './screenshots/job-cockpit/01-dynpro-101-dashboard.png',
        tag: { en: 'Dynpro 101 · KPI Cockpit', tr: 'Dynpro 101 · Ana KPI Kokpiti' },
        caption: {
          en: 'Main KPI Cockpit (Dynpro 101) computing real-time counts for Total, New, Ongoing, Completed, Critical, and Delayed jobs via ZIGCL_JOP_ANALYTICS.',
          tr: 'ZIGCL_JOP_ANALYTICS ile Toplam, Yeni, Devam Eden, Tamamlanan, Kritik ve Geciken iş KPI sayaçlarını sunan Ana Kokpit (Dynpro 101).',
        },
      },
      {
        src: './screenshots/job-cockpit/03-dynpro-103-container-alv.png',
        tag: { en: 'Dynpro 103 · Container ALV', tr: 'Dynpro 103 · Container ALV Listesi' },
        caption: {
          en: 'Filterable Container ALV job list (Dynpro 103) with custom toolbar actions for detail navigation and role-protected deletion.',
          tr: 'Filtrelenebilir Container ALV iş listesi (Dynpro 103) ve detay/yetki korumalı silme butonları.',
        },
      },
      {
        src: './screenshots/job-cockpit/02-dynpro-102-create-job.png',
        tag: { en: 'Dynpro 102 · Create Job', tr: 'Dynpro 102 · Yeni İş Oluşturma' },
        caption: {
          en: 'Job Creation screen with SNRO automatic numbering (NUMBER_GET_NEXT) and active-only personnel Search Help (ZIG_SH_PERSONEL).',
          tr: 'SNRO otomatik numara üretimi ve yalnızca aktif personelleri getiren Search Help (ZIG_SH_PERSONEL) içeren Yeni İş Oluşturma ekranı.',
        },
      },
      {
        src: './screenshots/job-cockpit/04-dynpro-109-job-detail.png',
        tag: { en: 'Dynpro 109 · Detail & Edit', tr: 'Dynpro 109 · İş Detay & Düzenleme' },
        caption: {
          en: 'Job Detail & Edit screen (Dynpro 109) managing database-level ENQUEUE locking and field-level edit permissions.',
          tr: 'Veritabanı seviyesinde kilit yönetimi ve alan bazlı düzenleme kurallarını işleten İş Detay & Düzenleme ekranı (Dynpro 109).',
        },
      },
      {
        src: './screenshots/job-cockpit/07-lock-object-enqueue.png',
        tag: { en: 'Lock Object Test', tr: 'Kilit Nesnesi (ENQUEUE) Testi' },
        caption: {
          en: 'ENQUEUE_EZ_ZIGT_JOBS concurrency test: alerts second user that record 10042 is locked by XIGDOGMUS and enforces read-only mode.',
          tr: 'ENQUEUE_EZ_ZIGT_JOBS eşzamanlılık testi: başka kullanıcı kaydı düzenlerken sistem uyarı vererek yalnızca görüntüleme moduna geçirir.',
        },
      },
      {
        src: './screenshots/job-cockpit/06-auth-status-only-edit.png',
        tag: { en: 'Role Auth (PBO)', tr: 'Rol Bazlı Yetkilendirme (PBO)' },
        caption: {
          en: 'Granular ZIG_J_AUTH enforcement: regular assigned users can only update Job Status while header/date fields remain locked.',
          tr: 'ZIG_J_AUTH rol ayrımı: standart kullanıcı kendisine atanan işin yalnızca durum alanını güncelleyebilir.',
        },
      },
      {
        src: './screenshots/job-cockpit/08-auth-delete-block.png',
        tag: { en: 'Unauthorized Delete Block', tr: 'Yetkisiz Silme Engeli (PAI)' },
        caption: {
          en: 'PAI AUTHORITY-CHECK validation blocking normal users from deleting jobs assigned to other personnel.',
          tr: 'PAI AUTHORITY-CHECK doğrulaması ile normal kullanıcının başkasına ait iş kaydını silmesinin engellenmesi.',
        },
      },
      {
        src: './screenshots/job-cockpit/11-validation-status-rule.png',
        tag: { en: 'Business Rule Check', tr: 'Durum Geçiş İş Kuralı Kontrolü' },
        caption: {
          en: 'Workflow integrity rule preventing direct transition from "New" status to "Completed" without passing through "Ongoing".',
          tr: 'İş kuralı doğrulaması: "Yeni" durumundaki işin doğrudan "Tamamlandı" durumuna çekilmesini engelleyen kontrol.',
        },
      },
    ],
    technicalObjects: [
      {
        layer: { en: 'DDIC Tables', tr: 'Veritabanı Tabloları' },
        objectName: 'ZIGT_JOBS, ZIGT_PERSONELS, ZIGT_DEPARTMENTS',
        purpose: {
          en: 'Normalized job records, active/inactive personnel directory, and department master tables with Maintenance T-Codes.',
          tr: 'İş kayıtları, aktif/pasif personel listesi ve departman ana veri tabloları ile bakım T-Code tanımları.',
        },
      },
      {
        layer: { en: 'OO Business Logic', tr: 'OO ABAP Sınıfları' },
        objectName: 'ZIGCL_JOP_MANAGER, ZIGCL_JOP_ANALYTICS, ZIGCL_JOB_UTILITIES',
        purpose: {
          en: 'Separates CRUD persistence, real-time KPI counts (delayed, critical, ongoing), and date validation utilities.',
          tr: 'CRUD işlemleri, anlık KPI analiz sayımları ve başlangıç/bitiş tarih doğrulama yardımcılarını modülerleştirir.',
        },
      },
      {
        layer: { en: 'Lock & Numbering', tr: 'Kilit & Numara Aralığı' },
        objectName: 'EZ_ZIGT_JOBS · ZIG_JOB_NO (SNRO)',
        purpose: {
          en: 'Prevents concurrent update collisions via ENQUEUE/DEQUEUE and guarantees sequential JOB_NO even in SM30 maintenance events.',
          tr: 'ENQUEUE/DEQUEUE ile veri çakışmalarını önler; SNRO ile hem kokpitte hem bakım tablosu eventlerinde ardışık JOB_NO üretir.',
        },
      },
      {
        layer: { en: 'Security & Search Help', tr: 'Yetkilendirme & Search Help' },
        objectName: 'ZIG_J_AUTH · ZIG_HV_PERSONELS / ZIG_SH_PERSONEL',
        purpose: {
          en: 'Differentiates ZIG_JOB_ADMIN vs ZIG_JOB_USER across PBO/PAI and restricts F4 help strictly to active staff.',
          tr: 'PBO/PAI adımlarında Yönetici ve Normal Kullanıcı rollerini ayrıştırır; Search Help ile yalnızca aktif personeli listeler.',
        },
      },
    ],
    engineeringNotes: [
      {
        title: { en: 'SNRO Auto-Numbering in Both Cockpit & Table Maintenance Events', tr: 'Hem Kokpit Hem SM30 Bakım Olaylarında SNRO Entegrasyonu' },
        description: {
          en: 'Integrated NUMBER_GET_NEXT not only in Dynpro 102 but also in Table Maintenance Generator Events so direct SM30 entries never break sequential JOB_NO consistency.',
          tr: 'NUMBER_GET_NEXT yalnızca Dynpro 102 ekranına değil, Bakım Tablosu Olaylarına (Events) da bağlanarak doğrudan bakım ekranından girilen kayıtlarda dahi otomatik numara tutarlılığı sağlandı.',
        },
      },
      {
        title: { en: 'Defense-in-Depth: PBO UI Masking + PAI Authority Checks', tr: 'Çift Katmanlı Güvenlik: PBO Ekran Kısıtı + PAI Yetki Denetimi' },
        description: {
          en: 'Hiding buttons in PBO is reinforced with explicit AUTHORITY-CHECK OBJECT "ZIG_J_AUTH" validations inside PAI action handlers (e.g., &JOB_DEL) to prevent command spoofing.',
          tr: 'PBO adımında buton ve alanların kilitlenmesine ek olarak PAI komut yakalayıcılarında (ör. &JOB_DEL) açık AUTHORITY-CHECK doğrulaması uygulanarak yetkisiz işlemler kesin olarak engellendi.',
        },
      },
    ],
    codeSnippet: {
      title: { en: 'PAI Authority Check on Job Deletion (ZIG_J_AUTH)', tr: 'İş Silme Adımında PAI Yetki Kontrolü (ZIG_J_AUTH)' },
      language: 'abap',
      code: `WHEN '&JOB_DEL'.
  " Defense-in-depth PAI Authorization Check
  AUTHORITY-CHECK OBJECT 'ZIG_J_AUTH'
    ID 'ACTVT' FIELD '06'.

  IF sy-subrc NE 0.
    IF zigs_job-assigned_to <> sy-uname.
      MESSAGE TEXT-018 TYPE 'E'.
      EXIT.
    ENDIF.
  ENDIF.`,
    },
  },
  {
    id: 'tcmb-rates',
    category: 'classic-ui5',
    categoryLabel: { en: 'Classic ABAP & REST/XML', tr: 'Classic ABAP & REST/XML' },
    badge: { en: 'Dual Structure + SM36 Job', tr: 'Çift Structure + SM36 Job' },
    badgeTone: 'amber',
    date: { en: 'Aug 2026', tr: 'Ağu 2026' },
    title: {
      en: 'TCMB Exchange Rate Integration (ZIG_TCMB)',
      tr: 'TCMB Döviz Kuru Entegrasyonu (ZIG_TCMB)',
    },
    subtitle: {
      en: 'IF_HTTP_CLIENT XML Service, Dual CHAR/DEC Structure ALV, Trend Icons, CL_BCS HTML Mail + UTF-8 Excel, Forms & SM36',
      tr: 'IF_HTTP_CLIENT XML Servisi, Çift CHAR/DEC Structure ALV, Trend İkonları, CL_BCS HTML Mail + UTF-8 Excel, Formlar & SM36',
    },
    shortSummary: {
      en: 'Daily XML rate ingestion with dual CHAR/DEC ALV sorting, trend icons, CL_BCS HTML/Excel mail, Smart/Adobe Forms, and SM36 job.',
      tr: 'IF_HTTP_CLIENT XML entegrasyonu, çift CHAR/DEC ALV sıralaması, CL_BCS mail/Excel, SmartForms/Adobe Forms ve günlük SM36 işi.',
    },
    systemObject: 'T-Code: ZIG_TCMB · ZIG_TCMB_JOB_DAILY',
    githubUrl: 'https://github.com/ibrahimgndgms/sap-abap-classic/tree/main/02-ZIG_TCMB-Exchange-Rate-Panel',
    challenge: {
      en: 'Finance teams needed automated daily ingestion of Central Bank of Türkiye (TCMB) XML exchange rates with accurate numeric ALV sorting, weekend/Monday-to-Friday trend comparisons, corruption-free Turkish Excel email attachments, and on-demand PDF reports.',
      tr: 'TCMB günlük XML döviz kurlarının SAP sistemine otomatik aktarılması, ALV üzerinde doğru sayısal sıralama, hafta sonu/Pazartesi-Cuma kıyaslamalı trend ikonları, Türkçe karakter sorunsuz Excel e-posta eki ve seçili satırlardan PDF form çıktısı üretimi gerekiyordu.',
    },
    solution: {
      en: 'Engineered an OO ABAP service suite (IF_HTTP_CLIENT) using a Dual Structure Architecture (CHAR for raw XML/DB/mail vs. DEC(8,4) + ICON_D for ALV sorting & arrows), CL_BCS HTML summary emails with UTF-8 BOM (0xEF,0xBB,0xBF) Excel attachments, SmartForms/Adobe Forms PDFs, and a dynamic SY-DATUM SM36 daily job.',
      tr: 'IF_HTTP_CLIENT tabanlı OO ABAP servis sınıfları ve Çift Structure Mimarisi (ham veri için CHAR, sayısal ALV sıralaması ve trend okları için DEC 8,4 + ICON_D) kurgulandı; CL_BCS ile HTML özet tablolu mail + UTF-8 BOM Excel eki, SmartForms/Adobe Forms PDF çıktıları ve dinamik SY-DATUM SM36 günlük işi geliştirildi.',
    },
    highlights: [
      { en: 'Dual Structure (CHAR → DEC 8,4) Fixes Alphabetic Sorting', tr: 'Çift Structure (CHAR → DEC 8,4) ile Doğru Sayısal Sıralama' },
      { en: 'UTF-8 BOM (0xEF,0xBB,0xBF) Turkish Excel via CL_BCS', tr: 'CL_BCS ile UTF-8 BOM Türkçe Karakter Uyumlu Excel Eki' },
      { en: 'SmartForms + Adobe Forms PDF & Daily SM36 Job', tr: 'SmartForms + Adobe Forms PDF & Günlük SM36 Arka Plan İşi' },
    ],
    tags: [
      'IF_HTTP_CLIENT',
      'REST / XML',
      'OO ABAP',
      'Container ALV',
      'SmartForms',
      'Adobe Forms (PDF)',
      'CL_BCS (HTML + Excel)',
      'SM36 / SM37',
    ],
    architectureFlow: [
      {
        label: 'TCMB XML API',
        sublabel: { en: 'Dynamic Date URL', tr: 'Dinamik Tarih URL' },
        layer: 'source',
      },
      {
        label: 'IF_HTTP_CLIENT',
        sublabel: { en: 'ZIGCL_TCMB_RATE_SERVICE', tr: 'ZIGCL_TCMB_RATE_SERVICE' },
        layer: 'core',
      },
      {
        label: 'Dual Structure',
        sublabel: { en: 'CHAR DB ↔ DEC(8,4) ALV', tr: 'CHAR DB ↔ DEC(8,4) ALV' },
        layer: 'core',
      },
      {
        label: 'Outputs & Forms',
        sublabel: { en: 'CL_BCS · Smart/Adobe PDF', tr: 'CL_BCS · Smart/Adobe PDF' },
        layer: 'ui',
      },
      {
        label: 'SM36 Daily Job',
        sublabel: { en: 'SY-DATUM Variant', tr: 'SY-DATUM Varyantı' },
        layer: 'quality',
      },
    ],
    screenshots: [
      {
        src: './screenshots/tcmb-rates/01-container-alv-trends.jpg',
        tag: { en: 'Container ALV & Trend Icons', tr: 'Container ALV & Trend İkonları' },
        caption: {
          en: 'Container ALV displaying live TCMB XML rates (DEC 8,4), green/red ICON_D daily movement arrows, and custom actions (Save DB, Excel, Mail, Adobe/SmartForm).',
          tr: 'Canlı TCMB XML kurlarını (DEC 8,4), yeşil/kırmızı ICON_D günlük değişim oklarını ve özel aksiyon butonlarını (DB Kayıt, Excel, Mail, AdobeForm, SmartForm) sunan Container ALV.',
        },
      },
      {
        src: './screenshots/tcmb-rates/02-selection-screen.jpg',
        tag: { en: 'Selection Screen', tr: 'Seçim Ekranı (ZIG_TCMB)' },
        caption: {
          en: 'T-Code ZIG_TCMB selection screen allowing dynamic date queries and switching between Container ALV and Reuse ALV output modes.',
          tr: 'Dinamik tarih sorgulaması ve Container ALV / Reuse ALV format seçimi sunan ZIG_TCMB seçim ekranı.',
        },
      },
      {
        src: './screenshots/tcmb-rates/03-cl-bcs-html-email.png',
        tag: { en: 'CL_BCS HTML Email', tr: 'CL_BCS HTML Özet E-Posta' },
        caption: {
          en: 'Automated CL_BCS email delivering an embedded HTML summary table of key currencies alongside the Kurlar.csv attachment.',
          tr: 'Popüler kurları HTML özet tablosu olarak gövdede sunan ve Kurlar.csv dosyasını ek olarak ileten otomatik CL_BCS e-postası.',
        },
      },
      {
        src: './screenshots/tcmb-rates/04-adobe-form-pdf.png',
        tag: { en: 'Adobe Form PDF', tr: 'Adobe Form PDF Çıktısı' },
        caption: {
          en: 'Generated Adobe Form (ZIG_TCMB_RATE_AF) print preview displaying formatted Forex and Banknote buying/selling rates.',
          tr: 'Seçilen döviz kurları için ZIG_TCMB_RATE_AF üzerinden üretilen Adobe Form PDF çıktısı.',
        },
      },
      {
        src: './screenshots/tcmb-rates/05-utf8-excel-export.jpg',
        tag: { en: 'UTF-8 BOM Excel Export', tr: 'UTF-8 BOM Excel Çıktısı' },
        caption: {
          en: 'Excel output prefixed with UTF-8 BOM (0xEF, 0xBB, 0xBF) and Codepage 4110 preserving Turkish currency names cleanly.',
          tr: 'UTF-8 BOM (0xEF, 0xBB, 0xBF) ve Codepage 4110 ile Türkçe karakterlerin bozulmadan açıldığı Excel çıktısı.',
        },
      },
    ],
    blueprintTitle: {
      en: 'Integration & Multi-Channel Output Blueprint',
      tr: 'Entegrasyon & Çoklu Çıktı Mimarisi',
    },
    blueprintSubtitle: {
      en: 'ZIG_TCMB_RATE_PANEL · T-Code: ZIG_TCMB',
      tr: 'ZIG_TCMB_RATE_PANEL · T-Code: ZIG_TCMB',
    },
    blueprintItems: [
      {
        label: 'ZIGS_TCMB_RATE → _RATE_D',
        detail: {
          en: 'Decouples raw CHAR(10) XML/DB fields from DEC(8,4) ALV display fields so "10.00" never sorts before "2.00".',
          tr: 'Ham CHAR(10) veritabanı alanlarını DEC(8,4) ALV alanlarından ayırarak "10.00"ın "2.00"den önce sıralanmasını çözer.',
        },
        badge: 'DEC 8,4',
      },
      {
        label: 'Weekend & Monday Logic',
        detail: {
          en: 'Redirects Saturday/Sunday queries to Friday rates with warning, and compares Mondays automatically against Friday.',
          tr: 'Hafta sonu sorgularını uyarıyla Cuma kuruna yönlendirir; Pazartesi trend oklarını Cuma kuruyla kıyaslar.',
        },
        badge: 'ICON_D',
      },
      {
        label: 'CL_BCS HTML + UTF-8 BOM',
        detail: {
          en: 'Sends HTML summary email tables plus Excel attachments prefixed with 0xEF,0xBB,0xBF (Codepage 4110) for Turkish chars.',
          tr: 'HTML özet tablolu e-posta gövdesi + Türkçe karakter koruyan UTF-8 BOM (Codepage 4110) Excel eki gönderir.',
        },
        badge: 'CL_BCS',
      },
      {
        label: 'SmartForm, AdobeForm & SM36',
        detail: {
          en: 'Generates PDFs strictly for selected Container ALV rows and schedules ZIG_TCMB_JOB_DAILY via SY-DATUM variant.',
          tr: 'ALV üzerinde seçili satırlar için PDF form üretir ve SY-DATUM varyantıyla günlük SM36 arka plan işini yürütür.',
        },
        badge: 'SM36',
      },
    ],
    technicalObjects: [
      {
        layer: { en: 'Dual DDIC Structures', tr: 'Çift DDIC Structure' },
        objectName: 'ZIGS_TCMB_RATE (CHAR) & ZIGS_TCMB_RATE_D (DEC 8,4)',
        purpose: {
          en: 'Separates raw XML persistence from numeric Container ALV sorting and ICON_D trend indicators.',
          tr: 'XML/veritabanı uyumluluğu ile ALV sayısal sıralama ve ICON_D trend ikonlarını ayrıştırır.',
        },
      },
      {
        layer: { en: 'HTTP & Date Services', tr: 'HTTP & Tarih Sınıfları' },
        objectName: 'ZIGCL_TCMB_RATE_SERVICE, ZIGCL_SET_TCMB_URL, ZIGCL_GET_DAY_NUMBER',
        purpose: {
          en: 'Builds dynamic TCMB XML endpoints, consumes rates via IF_HTTP_CLIENT, and handles weekend/Monday comparison rules.',
          tr: 'Dinamik TCMB XML adresini oluşturur, IF_HTTP_CLIENT ile veriyi çeker ve hafta sonu/Pazartesi kıyasını yürütür.',
        },
      },
      {
        layer: { en: 'Output Helper Class', tr: 'Çıktı Yardımcı Sınıfı' },
        objectName: 'ZIGCL_TCMB_HELPER (SAVE_DB, SEND_MAIL, DOWNLOAD_EXCEL, FORMS)',
        purpose: {
          en: 'Handles ZIGT_TCMB_RATE persistence, CL_BCS HTML email + UTF-8 BOM Excel, SmartForm (ZIG_TCMB_RATE_SF) & AdobeForm (ZIG_TCMB_RATE_AF).',
          tr: 'ZIGT_TCMB_RATE kaydı, CL_BCS HTML mail + UTF-8 Excel, SmartForm ve AdobeForm PDF üretimini yönetir.',
        },
      },
      {
        layer: { en: 'Background Automation', tr: 'Arka Plan Otomasyonu' },
        objectName: 'SM36: ZIG_TCMB_JOB_DAILY (SY-DATUM Variant)',
        purpose: {
          en: 'Executes end-of-day automatic rate ingestion and email distribution to ZIGT_MAIL_ADRS recipients.',
          tr: 'Dinamik SY-DATUM varyantıyla günlük otomatik kur kaydı ve ZIGT_MAIL_ADRS alıcılarına e-posta dağıtımı yapar.',
        },
      },
    ],
    engineeringNotes: [
      {
        title: { en: 'Solving Alphabetic ALV Sorting with Dual Structures', tr: 'Çift Structure ile ALV Alfabetik Sıralama Sorununun Çözümü' },
        description: {
          en: 'Raw XML currency values stored as CHAR(10) sorted lexicographically in ALV ("10.00" before "2.00"). Converting amounts into ZIGS_TCMB_RATE_D with DEC(8,4) restored exact numeric sorting and filtering.',
          tr: 'CHAR tipindeki ham XML kur tutarları ALV ekranında alfabetik sıralandığından ("10.00" < "2.00"), gösterim için DEC(8,4) tipinde ZIGS_TCMB_RATE_D yapısına geçilerek doğru sayısal sıralama sağlandı.',
        },
      },
      {
        title: { en: 'Preventing Turkish Character Corruption in CL_BCS Excel Exports', tr: 'CL_BCS Excel Eklerinde Türkçe Karakter Koruması' },
        description: {
          en: 'Injected explicit UTF-8 BOM bytes (0xEF, 0xBB, 0xBF) with SAP Codepage 4110 into the binary attachment payload so Microsoft Excel renders Turkish currency names cleanly across locales.',
          tr: 'CL_BCS binary dosya içeriğine UTF-8 BOM (0xEF, 0xBB, 0xBF) ve Codepage 4110 bilgisi eklenerek Excel çıktılarında Türkçe karakter bozulmaları tamamen giderildi.',
        },
      },
    ],
    codeSnippet: {
      title: { en: 'UTF-8 BOM Prefix for Turkish-Safe CL_BCS Excel Attachment', tr: 'CL_BCS Excel Eki için UTF-8 BOM Uygulaması' },
      language: 'abap',
      code: `" Prefix UTF-8 BOM (0xEF 0xBB 0xBF) with Codepage 4110
DATA(lv_bom) = cl_abap_char_utilities=>byte_order_mark_utf8.
CALL FUNCTION 'SCMS_STRING_TO_XSTRING'
  EXPORTING
    text     = lv_excel_content
    encoding = '4110'
  IMPORTING
    buffer   = lv_xstring.

CONCATENATE lv_bom lv_xstring INTO lv_xstring IN BYTE MODE.`,
    },
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'abap-cloud-btp',
    icon: 'cloud',
    title: { en: 'ABAP Cloud & SAP BTP', tr: 'ABAP Cloud & SAP BTP' },
    badge: { en: 'Clean Core Ready', tr: 'Clean Core Uyumlu' },
    description: {
      en: 'Modern S/4HANA Cloud & BTP transactional application architecture following SAP Clean Core guidelines.',
      tr: 'SAP Clean Core prensiplerine uygun modern S/4HANA Cloud ve BTP işlemsel uygulama mimarisi.',
    },
    groups: [
      {
        subtitle: { en: 'RAP & Data Modeling', tr: 'RAP & Veri Modelleme' },
        items: [
          'Managed RAP (strict 2, Draft)',
          'EML (Entity Manipulation Language)',
          'CDS View Entities',
          'Behavior Definitions (BDEF)',
          'Abstract Entities',
          'Metadata Extensions',
          'Determinations & Side Effects',
        ],
      },
      {
        subtitle: { en: 'Services, UI & Quality', tr: 'Servisler, UI & Kalite' },
        items: [
          'OData V2 / V4',
          'Fiori Elements',
          'Dynamic Feature Control',
          'Instance / Global Authorizations',
          'ATC Clean Core',
          'ABAP Unit (cl_cds_test_environment)',
        ],
      },
    ],
  },
  {
    id: 'classic-integration',
    icon: 'server',
    title: { en: 'Classic ABAP & Enterprise Integration', tr: 'Classic ABAP & Kurumsal Entegrasyon' },
    badge: { en: 'PROD Experience', tr: 'PROD Deneyimi' },
    description: {
      en: 'Production-tested NetWeaver & S/4HANA development, cross-module integrations, forms, and security controls.',
      tr: 'Canlıya alınmış NetWeaver ve S/4HANA geliştirmeleri, dış sistem entegrasyonları, formlar ve güvenlik kontrolleri.',
    },
    groups: [
      {
        subtitle: { en: 'Core ABAP & UI', tr: 'Çekirdek ABAP & Ekranlar' },
        items: [
          'OO ABAP',
          'SE11 Data Dictionary (Z-Tables, Help Views)',
          'Container / Grid ALV',
          'Dynpro (PBO / PAI)',
          'Lock Objects (ENQUEUE / DEQUEUE)',
          'Authorization Objects (AUTHORITY-CHECK)',
          'SNRO Number Ranges',
        ],
      },
      {
        subtitle: { en: 'Integration, Outputs & Ops', tr: 'Entegrasyon, Çıktı & Operasyon' },
        items: [
          'RFC Function Modules (ZFM_*)',
          'SOAP Web Services (SOAMANAGER)',
          'REST / XML (IF_HTTP_CLIENT)',
          'SmartForms & Adobe Forms (PDF)',
          'CL_BCS (HTML Mail & UTF-8 Excel)',
          'Background Jobs (SM36 / SM37)',
          'Transport Management (SE09)',
        ],
      },
    ],
  },
  {
    id: 'tools-engineering',
    icon: 'terminal',
    title: { en: 'Other Technologies, UI & Tools', tr: 'Diğer Teknolojiler & Araçlar' },
    badge: { en: 'Full Engineering Stack', tr: 'Mühendislik Araçları' },
    description: {
      en: 'SAP development IDEs, web UI frameworks, general-purpose software engineering, and computer vision tooling.',
      tr: 'SAP geliştirme ortamları, web önyüz teknolojileri, genel amaçlı yazılım mühendisliği ve görüntü işleme araçları.',
    },
    groups: [
      {
        subtitle: { en: 'SAP Tooling & Frontend', tr: 'SAP Araçları & Önyüz' },
        items: [
          'Eclipse ADT',
          'SAP GUI',
          'SAPUI5 (Fiori Freestyle, MVC)',
          'SEGW (Gateway Service Builder)',
          'SoapUI',
        ],
      },
      {
        subtitle: { en: 'Programming & CS', tr: 'Yazılım & Bilgisayar Müh.' },
        items: [
          'Open SQL / SQL',
          'JavaScript / TypeScript',
          'Python (Computer Vision · YOLOv11 · OpenCV · NetworkX)',
          'C / C++',
          'Data Structures & Algorithms',
          'OOP & UML',
          'Git / GitHub',
        ],
      },
    ],
  },
];

export const SAP_COURSES: SapCourse[] = [
  {
    code: 'S4D427',
    title: 'Building Transactional Apps with the ABAP RESTful Application Programming Model (RAP)',
    level: 'Advanced',
    date: { en: 'Nov 2026', tr: 'Kas 2026' },
  },
  {
    code: 'S4D426',
    title: 'Practicing Clean Core Extensibility for SAP S/4HANA Cloud',
    level: 'Intermediate',
    date: { en: 'Oct 2026', tr: 'Eki 2026' },
    badgeUrl: 'https://badger.learning.sap.com/verify/xydeg-fahib-hevyv-nabop-likev',
  },
  {
    code: 'S4D430',
    title: 'Building Data Models with the ABAP Dictionary and ABAP Core Data Services (CDS)',
    level: 'Intermediate',
    date: { en: 'Oct 2026', tr: 'Eki 2026' },
    badgeUrl: 'https://badger.learning.sap.com/verify/xorar-keved-gygip-figug-bador',
  },
  {
    code: 'S4D401',
    title: 'Deepening Your ABAP Programming Knowledge',
    level: 'Intermediate',
    date: { en: 'Oct 2026', tr: 'Eki 2026' },
    badgeUrl: 'https://badger.learning.sap.com/verify/xumup-gykyk-lafag-hebaf-pikud',
  },
  {
    code: 'S4D400',
    title: 'Learning Basic ABAP Programming',
    level: 'Beginner',
    date: { en: 'Jul 2026', tr: 'Tem 2026' },
    badgeUrl: 'https://badger.learning.sap.com/verify/xipuh-fybif-vevun-fygim-fudyc',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'freelance-sap',
    type: 'experience',
    period: { en: 'Dec 2026', tr: 'Ara 2026' },
    role: { en: 'Freelance SAP ABAP Developer', tr: 'SAP ABAP Geliştirici (Proje Bazlı / Freelance)' },
    organization: {
      en: 'Enterprise Manufacturing & Operations Client (NDA · Live PROD Delivery)',
      tr: 'Kurumsal Üretim & Operasyon Müşterisi (NDA · Canlı PROD Teslimatı)',
    },
    badge: { en: 'Live PROD · 3 Modules', tr: 'Canlı PROD · 3 Modül' },
    isHighlight: true,
    bullets: [
      {
        en: 'Delivered cross-module RFC function modules (ZFM_*) and SOAMANAGER SOAP Web Services spanning 3 core SAP modules (PM/CS, HR, MM) to integrate an external enterprise operations platform into live production.',
        tr: 'Harici kurumsal operasyon platformunu canlı SAP sistemine entegre etmek üzere 3 ana SAP modülünü (PM/CS, HR, MM) kapsayan özel RFC fonksiyon modülleri (ZFM_*) ve SOAMANAGER SOAP Web Servisleri geliştirip canlıya (PROD) aldı.',
      },
      {
        en: 'Engineered deterministic active/inactive status filtering on Functional Location (IFLOT) and Object Status (JEST) datasets; verified end-to-end positive/negative WSDL contracts via SoapUI and led zero-regression SE09 Transport releases across a 3-tier landscape (DEV → QA → PROD).',
        tr: 'Teknik birim (IFLOT) ve obje statüsü (JEST) veri setleri üzerinde aktif/pasif durum filtreleme mantığı kurguladı; tüm pozitif/negatif WSDL sözleşmelerini SoapUI ile uçtan uca doğrulayıp 3 katmanlı ortamda (DEV → QA → PROD) hatasız SE09 Transport geçişlerini yönetti.',
      },
    ],
    tags: {
      en: ['PM/CS · HR · MM', 'ZFM_* RFC', 'SOAMANAGER SOAP', 'IFLOT / JEST', 'SoapUI E2E', 'SE09 (DEV → QA → PROD)'],
      tr: ['PM/CS · HR · MM', 'ZFM_* RFC', 'SOAMANAGER SOAP', 'IFLOT / JEST', 'SoapUI Uçtan Uca Test', 'SE09 (DEV → QA → PROD)'],
    },
  },
  {
    id: 'vitycode-intern',
    type: 'experience',
    period: { en: 'Jul 2026 – Aug 2026', tr: 'Tem 2026 – Ağu 2026' },
    role: { en: 'SAP ABAP Intern', tr: 'SAP ABAP Stajyeri' },
    organization: { en: 'VityCode', tr: 'VityCode' },
    bullets: [
      {
        en: 'Built end-to-end enterprise applications and interactive reports on SAP NetWeaver using OO ABAP, SE11 Data Dictionary, Dynpro (PBO/PAI), Container ALV, SEGW OData V2, and SAPUI5.',
        tr: 'SAP NetWeaver ortamında OO ABAP, SE11, Dynpro, Container ALV, OData (SEGW) ve SAPUI5 ile uçtan uca kurumsal uygulama ve raporlar geliştirdi.',
      },
      {
        en: 'Implemented REST/XML external integrations (IF_HTTP_CLIENT), SmartForms/Adobe Forms PDF outputs, custom lock objects, role-based authorization checks, and SM36 daily background jobs.',
        tr: 'REST/XML dış sistem entegrasyonu (IF_HTTP_CLIENT), SmartForms/Adobe Forms çıktıları, özel kilit nesneleri, rol bazlı yetkilendirme ve SM36 günlük arka plan işleri kurguladı.',
      },
    ],
    tags: {
      en: ['OO ABAP', 'Dynpro', 'Container ALV', 'SEGW OData V2', 'SAPUI5', 'IF_HTTP_CLIENT', 'Forms'],
      tr: ['OO ABAP', 'Dynpro', 'Container ALV', 'SEGW OData V2', 'SAPUI5', 'IF_HTTP_CLIENT', 'Formlar'],
    },
  },
  {
    id: 'logiscool',
    type: 'experience',
    period: { en: 'Dec 2023 – May 2024', tr: 'Ara 2023 – May 2024' },
    role: { en: 'Coding Instructor', tr: 'Kodlama Eğitmeni' },
    organization: { en: 'Logiscool Turkey', tr: 'Logiscool Turkey' },
    bullets: [
      {
        en: 'Delivered hands-on lessons in algorithmic thinking, programming fundamentals, and analytical problem solving to elementary, middle, and high school students.',
        tr: 'İlkokul, ortaokul ve lise öğrencilerine algoritma mantığı, kodlama temelleri ve analitik problem çözme üzerine uygulamalı eğitimler verdi.',
      },
    ],
    tags: {
      en: ['Algorithms', 'Technical Mentoring', 'Problem Solving'],
      tr: ['Algoritmalar', 'Teknik Mentorluk', 'Problem Çözme'],
    },
  },
  {
    id: 'university',
    type: 'education',
    period: { en: 'Sep 2023 – Jun 2027 (Expected)', tr: 'Eyl 2023 – Haz 2027' },
    role: {
      en: 'B.Sc. in Computer Engineering (100% English)',
      tr: 'Bilgisayar Mühendisliği Lisans (%100 İngilizce)',
    },
    organization: {
      en: 'Bandırma Onyedi Eylül University',
      tr: 'Bandırma Onyedi Eylül Üniversitesi',
    },
    badge: { en: 'GPA: 3.32 / 4.00', tr: 'GNO: 3.32 / 4.00' },
    bullets: [
      {
        en: '4th-year student focused on Software Architecture, OOP/UML, Database Systems, and Data Structures & Algorithms.',
        tr: 'Yazılım Mimarisi, OOP/UML, Veritabanı Sistemleri ile Veri Yapıları ve Algoritmalar odaklı 4. sınıf öğrencisi.',
      },
    ],
    tags: {
      en: ['GPA 3.32 / 4.00', 'Software Architecture', 'OOP / UML', 'Databases & Algorithms'],
      tr: ['GNO 3.32 / 4.00', 'Yazılım Mimarisi', 'OOP / UML', 'Veritabanları ve Algoritmalar'],
    },
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: {
      en: 'TEKNOFEST Air Defense Systems — Software Team Lead',
      tr: 'TEKNOFEST Hava Savunma Sistemleri — Yazılım Ekip Lideri',
    },
    subtitle: {
      en: 'Designed OOP/UML system architecture and led YOLOv11/OpenCV real-time vision integration (30+ FPS CUDA); passed PDR & CDR milestones.',
      tr: 'OOP/UML sistem mimarisini tasarladı, YOLOv11/OpenCV görüntü işleme entegrasyonunu (30+ FPS CUDA) yönetti (ÖTR & KTR tamamlandı).',
    },
    year: '2024',
  },
  {
    title: {
      en: '"Bir Fikrim Var" Competition — 1st Place & 70,000 TL Grant',
      tr: '"Bir Fikrim Var" Yarışması — Birincilik Ödülü (70.000 TL Destek)',
    },
    subtitle: {
      en: 'Awarded 1st place by Bandırma Chamber of Commerce for QForge, an AI-powered question generation platform.',
      tr: 'Bandırma Ticaret Odası yarışmasında AI tabanlı soru üretim sistemi (QForge) ile birincilik ve 70.000 TL proje desteği kazandı.',
    },
    year: '1st',
  },
  {
    title: {
      en: 'IEEE BANU Algo Sprint-II — 1st Place (Team Captain)',
      tr: 'IEEE BANU Algo Sprint-II — Birincilik (Takım Kaptanı)',
    },
    subtitle: {
      en: 'Led team to 1st place in competitive algorithms and data structures programming challenge.',
      tr: 'Algoritma ve veri yapıları yarışmasında takım kaptanı olarak birincilik elde etti.',
    },
    year: '1st',
  },
];
