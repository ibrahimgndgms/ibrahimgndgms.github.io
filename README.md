# İbrahim Gündoğmuş — SAP ABAP & Cloud Developer Portfolio

SAP Fiori Horizon tasarım diliyle hazırlanmış, çift dilli (**EN varsayılan / TR**), açık/koyu tema destekli, React + TypeScript + Vite + Tailwind CSS kurumsal portfolyo sitesi.

## Yerel Geliştirme

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Üretilen statik dosyalar `dist/` klasöründe oluşur ve ücretsiz olarak **Vercel**, **Netlify** veya **GitHub Pages** üzerinde doğrudan yayınlanabilir.

## Yeni Ekran Görüntüsü Ekleme

1. Görselleri ilgili klasöre ekleyin:
   - Fleet Management System: `public/screenshots/fleet-management/`
   - TCMB Döviz Kuru Entegrasyonu: `public/screenshots/tcmb-rates/`
2. `src/data/portfolioData.ts` dosyasında ilgili projenin `screenshots` dizisine görsel yolunu ve EN/TR açıklamalarını ekleyin. Dizi dolduğunda kart otomatik olarak interaktif ekran görüntüsü galerisine dönüşür.
