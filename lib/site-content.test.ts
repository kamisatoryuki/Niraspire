import test from 'node:test';
import assert from 'node:assert/strict';
import {
  siteConfig,
  getActiveSocialLinks,
  buildWhatsAppUrl,
} from './site-config';
import {
  translations,
  formatOptionalStatValue,
  formatCountUpDisplay,
  parseStartingPriceAmount,
} from './translations';

test('siteConfig maintains accurate project statuses and verified URLs', () => {
  assert.equal(siteConfig.projects.length, 3);

  const muaraku = siteConfig.projects.find((p) => p.id === 'muaraku');
  assert.ok(muaraku);
  assert.equal(muaraku.status, 'live');
  assert.equal(muaraku.liveUrl, 'https://muaraku.id');

  const hadir = siteConfig.projects.find((p) => p.id === 'hadir');
  assert.ok(hadir);
  assert.equal(hadir.status, 'in_development');
  assert.equal(hadir.liveUrl, null);

  const teman = siteConfig.projects.find((p) => p.id === 'teman');
  assert.ok(teman);
  assert.equal(teman.status, 'in_development');
  assert.equal(teman.liveUrl, null);
});

test('siteConfig includes exactly four founder slots without fabricated names', () => {
  assert.equal(siteConfig.founders.length, 4);
  for (const founder of siteConfig.founders) {
    assert.equal(founder.name, null);
    assert.equal(founder.role, null);
    assert.equal(founder.bio, null);
    assert.equal(founder.photoSrc, null);
  }
});

test('getActiveSocialLinks hides unconfirmed social channels and keeps WhatsApp & GitHub', () => {
  const active = getActiveSocialLinks();
  assert.deepEqual(
    active.map((s) => s.id),
    ['whatsapp', 'github']
  );
  assert.equal(active[0].href, 'https://wa.me/6285129396916');
  assert.equal(active[1].href, 'https://github.com/Konatsu13');
});

test('buildWhatsAppUrl appends encoded inquiry text safely', () => {
  assert.equal(
    buildWhatsAppUrl('https://wa.me/6285129396916'),
    'https://wa.me/6285129396916'
  );
  assert.equal(
    buildWhatsAppUrl('https://wa.me/6285129396916', 'Halo Niraspire'),
    'https://wa.me/6285129396916?text=Halo%20Niraspire'
  );
});

test('formatOptionalStatValue avoids fabricating numbers when null', () => {
  assert.deepEqual(formatOptionalStatValue(null, 'Terbuka untuk Klien Baru'), {
    hasNumber: false,
    display: 'Terbuka untuk Klien Baru',
  });
  assert.deepEqual(formatOptionalStatValue(14, 'Terbuka untuk Klien Baru'), {
    hasNumber: true,
    display: '14',
  });
});

test('countup formatting and price parsing produce exact Indonesian currency strings', () => {
  assert.equal(formatCountUpDisplay(4), '4');
  assert.equal(
    formatCountUpDisplay(500000, { prefix: 'Rp', suffix: '+', formatThousands: true }),
    'Rp500.000+'
  );
  assert.equal(
    formatCountUpDisplay(1500000, { prefix: 'Rp', suffix: '+', formatThousands: true }),
    'Rp1.500.000+'
  );

  assert.deepEqual(parseStartingPriceAmount('Rp500.000+'), {
    prefix: 'Rp',
    amount: 500000,
    suffix: '+',
  });
  assert.deepEqual(parseStartingPriceAmount('Rp2.000.000+'), {
    prefix: 'Rp',
    amount: 2000000,
    suffix: '+',
  });
  assert.equal(parseStartingPriceAmount('Custom quotation'), null);
});

test('bilingual translations cover the 4 product lines, sub-items, pricing, and navigation equally', () => {
  const id = translations.id;
  const en = translations.en;

  assert.equal(siteConfig.stats.serviceCategoriesCount, 4);
  assert.equal(id.nav.items.length, 7);
  assert.equal(en.nav.items.length, 7);

  assert.deepEqual(
    id.services.items.map((s) => s.id),
    ['website-software', 'poster-design', 'banner-design', 'logo-design']
  );
  assert.deepEqual(
    en.services.items.map((s) => s.id),
    ['website-software', 'poster-design', 'banner-design', 'logo-design']
  );

  assert.deepEqual(
    id.services.items.map((s) => s.subItems),
    [
      [
        'Landing page',
        'Website company profile',
        'Website bisnis dan katalog produk',
        'Web application dan sistem custom',
      ],
      ['Poster promosi', 'Poster acara', 'Poster digital dan cetak'],
      [
        'Banner promosi',
        'Spanduk usaha',
        'X-banner dan roll-up banner',
        'Banner media sosial',
      ],
      [
        'Logo bisnis dan UMKM',
        'Logo komunitas dan organisasi',
        'Redesign logo',
      ],
    ]
  );

  assert.deepEqual(
    en.services.items.map((s) => s.subItems.length),
    [4, 3, 4, 3]
  );

  const idUmkm = id.services.items
    .filter((s) => s.featuredForUmkm)
    .map((s) => s.id);
  const enUmkm = en.services.items
    .filter((s) => s.featuredForUmkm)
    .map((s) => s.id);
  assert.deepEqual(idUmkm, ['website-software']);
  assert.deepEqual(enUmkm, ['website-software']);

  assert.equal(id.pricing.startFromLabel, 'Mulai dari');
  assert.equal(en.pricing.startFromLabel, 'Start from');
  assert.equal(id.pricing.rows.length, 10);
  assert.equal(en.pricing.rows.length, 10);
  assert.equal(id.pricing.rows[0].price, 'Rp500.000+');
  assert.equal(en.pricing.rows[0].price, 'Rp500.000+');
  assert.ok(id.pricing.rows.some((r) => r.id === 'poster-design'));
  assert.ok(id.pricing.rows.some((r) => r.id === 'banner-design'));
  assert.ok(id.pricing.rows.some((r) => r.id === 'logo-design'));
  assert.equal(id.slogan.statement, 'Explore. Create. Aspire.');
  assert.equal(en.slogan.statement, 'Explore. Create. Aspire.');
});
