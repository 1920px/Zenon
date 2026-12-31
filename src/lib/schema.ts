import { EsterLizebeth, faqs, prices } from '../data/site';

// Structured data beranda, dibangun dari isi yang memang tampil di halaman.
// Tanpa rating atau testimoni, karena tidak ada data nyata untuk itu.
export function homeStructuredData(): string {
  const [premium30, premium90] = prices.premium;
  const [pantauan2, pantauan5] = prices.pantauan;
  const offer = (name: string, amount: number) => ({
    '@type': 'Offer',
    name,
    price: amount,
    priceCurrency: 'IDR',
    url: EsterLizebeth.siteUrl,
  });
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Zenon-5M',
        alternateName: 'FiveM Player Finder',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Discord',
        url: EsterLizebeth.siteUrl,
        description:
          'Bot Discord untuk memantau pemain server FiveM Indonesia: daftar pemain online, pencarian nama dan Slot ID, serta notifikasi DM Pantauan.',
        offers: [
          offer(`Premium ${premium30.days} hari`, premium30.amount),
          offer(`Premium ${premium90.days} hari`, premium90.amount),
          offer(`Pantauan ${pantauan2.slots} slot ${pantauan2.days} hari`, pantauan2.amount),
          offer(`Pantauan ${pantauan5.slots} slot ${pantauan5.days} hari`, pantauan5.amount),
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}
