// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },

  //Localhost

  //Deploy normal project
  base: '/20-projects-using-mantine/',
  site: 'https://20essentials.github.io/20-projects-using-mantine/'
});
