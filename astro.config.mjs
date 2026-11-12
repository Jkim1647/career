import { defineConfig } from 'astro/config';

// GitHub Project Pages 기준: https://jkim1647.github.io/career/
export default defineConfig({
  site: 'https://jkim1647.github.io',
  base: '/career',
  trailingSlash: 'always',
});
