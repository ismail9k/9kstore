-- Development seed: four published products for building the customer pages.
-- Local only (`pnpm db:seed:local`); never run it against staging or
-- production. Safe to re-run: the rows are replaced, keeping their ids.
INSERT OR REPLACE INTO products (
  id, slug, name_ar, name_en, description_ar, description_en, price_egp, code,
  sizes, colors, sold_out, size_chart, published, was_published, sort_order, created_at, updated_at
) VALUES (
  'seed-oversized-tee',
  'oversized-tee',
  'تيشيرت أوفر سايز',
  'Oversized Tee',
  '',
  '',
  850,
  'TEE-01',
  '["S","M","L","XL"]',
  '[{"key":"grey","nameAr":"رمادي","nameEn":"Grey","swatch":"#8a8a8a","photos":[{"key":"seed-tee-grey-flat","width":1200,"height":1200,"hookTop":0.1983},{"key":"seed-tee-grey-hanger","width":1200,"height":1200,"hookTop":0.1183}]},{"key":"black","nameAr":"أسود","nameEn":"Black","swatch":"#0a0a0a","photos":[{"key":"seed-tee-black-flat","width":1200,"height":1200,"hookTop":0.1992},{"key":"seed-tee-black-hanger","width":1200,"height":1200,"hookTop":0.0892}]},{"key":"green","nameAr":"أخضر","nameEn":"Green","swatch":"#1f4f34","photos":[{"key":"seed-tee-green-flat","width":1200,"height":1200,"hookTop":0.1967},{"key":"seed-tee-green-hanger","width":1200,"height":1200,"hookTop":0.1075}]},{"key":"cream","nameAr":"كريمي","nameEn":"Cream","swatch":"#f1ede7","photos":[{"key":"seed-tee-cream-flat","width":1200,"height":1200,"hookTop":0.2008},{"key":"seed-tee-cream-hanger","width":1200,"height":1200,"hookTop":0.0825}]}]',
  '[{"color":"black","size":"S"}]',
  NULL,
  1,
  1,
  0,
  '2026-10-19T00:00:00.000Z',
  '2026-10-19T00:00:00.000Z'
);

INSERT OR REPLACE INTO products (
  id, slug, name_ar, name_en, description_ar, description_en, price_egp, code,
  sizes, colors, sold_out, size_chart, published, was_published, sort_order, created_at, updated_at
) VALUES (
  'seed-cap',
  'embroidered-cap',
  'كاب مطرز',
  'Embroidered Cap',
  '',
  '',
  499,
  'CAP-01',
  '["One size"]',
  '[{"key":"green","nameAr":"أخضر","nameEn":"Green","swatch":"#1f4f34","photos":[{"key":"seed-cap-green-flat","width":1200,"height":1200}]}]',
  '[]',
  NULL,
  1,
  1,
  1,
  '2026-10-19T00:00:00.000Z',
  '2026-10-19T00:00:00.000Z'
);

INSERT OR REPLACE INTO products (
  id, slug, name_ar, name_en, description_ar, description_en, price_egp, code,
  sizes, colors, sold_out, size_chart, published, was_published, sort_order, created_at, updated_at
) VALUES (
  'seed-oversized-hoodie',
  'oversized-hoodie',
  'هودي أوفر سايز',
  'Oversized Hoodie',
  '',
  '',
  1299,
  'HOD-01',
  '["S","M","L","XL"]',
  '[{"key":"green","nameAr":"أخضر","nameEn":"Green","swatch":"#1f4f34","photos":[{"key":"seed-hoodie-green-flat","width":1200,"height":1200}]},{"key":"black","nameAr":"أسود","nameEn":"Black","swatch":"#0a0a0a","photos":[{"key":"seed-hoodie-black-flat","width":1200,"height":1200}]}]',
  '[]',
  NULL,
  1,
  1,
  2,
  '2026-10-19T00:00:00.000Z',
  '2026-10-19T00:00:00.000Z'
);

INSERT OR REPLACE INTO products (
  id, slug, name_ar, name_en, description_ar, description_en, price_egp, code,
  sizes, colors, sold_out, size_chart, published, was_published, sort_order, created_at, updated_at
) VALUES (
  'seed-sticker-pack',
  'sticker-pack',
  'باك ستيكرز',
  'Sticker Pack',
  '',
  '',
  99,
  'STK-01',
  '["One size"]',
  '[{"key":"multicolor","nameAr":"ألوان متعددة","nameEn":"Multicolor","swatch":"#1f4f34","photos":[{"key":"seed-stickers-pack-multicolor-flat","width":1200,"height":1200}]}]',
  '[]',
  NULL,
  1,
  1,
  3,
  '2026-10-19T00:00:00.000Z',
  '2026-10-19T00:00:00.000Z'
);
