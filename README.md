# Rotary District 3820

Website for Rotary District 3820, built from the Figma file "Rotary District Website".
Next.js, Tailwind CSS 4, no database.

```bash
npm install
npm run dev
```

## Where things live

| To change | Edit |
| --- | --- |
| Menus, footer, stats, social links, email | `src/data/site.ts` |
| The club directory, meeting details | `src/data/club-list.ts` |
| The four areas | `src/data/clubs.ts` |
| Leaders, projects, events, documents, news | `src/data/content.ts` |
| Form fields | `src/data/forms.ts` |
| Colors, type sizes | `src/app/globals.css` |

## Before launch

1. Replace every placeholder in `src/data`. Anything set to `null` shows as "to be confirmed" or "not uploaded yet".
2. Connect the forms: see `submit` in `src/components/preview-form.tsx`. They send nothing today.
3. Replace `public/logo-reversed.png` with the official reversed logo from the Rotary Brand Center.
4. Replace the photos in `public/photos` with District 3820's own.
5. Set `isPreview` to `false` in `src/data/site.ts`. This removes the notice and lets search engines index the site.

Province outlines come from the open [geojsonph](https://github.com/macoymejia/geojsonph) dataset.
