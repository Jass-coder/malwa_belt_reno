# Malwa Belt Renovations Ltd. — Concept Preview

A frontend-only, responsive Vue 3 website concept built with Vite, Vue Router (hash history), Swiper and GSAP/ScrollTrigger.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Content

- Company contact details and WhatsApp number: `src/data/config.js`
- Main page copy, FAQs, process and carousel content: `src/data/site.js`
- Service descriptions and inclusions: `src/data/services.js`
- Project descriptions, categories and image paths: `src/data/projects.js`

The site is intentionally marked `noindex, nofollow` and labelled as a concept design preview. Project and review content is clearly marked as sample/placeholder content.

## Add a real project

1. Create a lowercase, hyphenated folder under `public/projects/`, for example `public/projects/bright-oak-kitchen/`.
2. Add optimized image files to that folder. This site expects `project.jpg` for the card/hero, `before.jpg` for the comparison, and additional images as needed for a gallery. Use web-sized, compressed images and confirm you have permission to publish each image.
3. Add a project object to `src/data/projects.js` with a unique `id` matching the folder, a title, one of the existing categories (`Kitchen`, `Bathroom`, `Basement`, `Flooring`), city, description, image paths, and descriptive alt text. For example:

   ```js
   {
     id: 'bright-oak-kitchen',
     title: 'Bright Oak Kitchen',
     category: 'Kitchen',
     city: 'Toronto',
     description: 'A short description of the completed work.',
     image: '/projects/bright-oak-kitchen/project.jpg',
     before: '/projects/bright-oak-kitchen/before.jpg',
     after: '/projects/bright-oak-kitchen/project.jpg',
     gallery: [
       '/projects/bright-oak-kitchen/project.jpg',
       '/projects/bright-oak-kitchen/before.jpg',
     ],
     alt: 'Completed kitchen renovation with oak cabinetry',
   }
   ```

4. Remove the `Sample project` wording from that project's description only when replacing the concept entry with a real, approved project. Keep other concept entries labelled as samples.

The bundled imagery is illustrative placeholder photography. Replace it with approved project photography before using the site as a live portfolio.
