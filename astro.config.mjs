import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://antykopedia.pl',
  integrations: [
    mdx(),
    sitemap({
      // Strona podziękowania po formularzu nie powinna być w indeksie
      filter: (page) => !page.includes('/dziekujemy/')
    })
  ]
});
