import tsconfigPaths from 'vite-tsconfig-paths';

export default defineNuxtConfig({
  vite: {
    plugins: [tsconfigPaths()]
  },
  app: {
    baseURL: 'https://github.com/iuliia-ovchinnikova/my-site-nuxt.git',
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=BBH+Hegarty&family=Lora:ital,wght@0,400..700;1,400..700&family=Moderustic:wght@300..800&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Sigmar+One&display=swap'
        }
      ]
    }
  },
  css: ['~/styles/style.less']
})
