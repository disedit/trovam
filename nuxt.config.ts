import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#181818' },
        { name: 'msapplication-TileColor', content: '#181818' },
        { name: 'robots', content: 'index, follow' },
        { name: 'apple-mobile-web-app-title', content: 'Trovam' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicons/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicons/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicons/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/favicons/site.webmanifest' }
      ],
      script: [
        { src: 'https://cloud.umami.is/script.js', defer: true, 'data-website-id': '182211e5-3bf2-457e-9d2b-a1b7287fa2e4' },
      ]
    }
  },

  devServer: {
    https: true
  },

  runtimeConfig: {
    public: {
      baseUrl: 'https://trovam.com',
      environment: 'preview'
    }
  },

  css: ['~/assets/css/main.css'],

  modules: [
    '@nuxtjs/i18n',
    ['@storyblok/nuxt', {
      accessToken: process.env.STORYBLOK_TOKEN,
      apiOptions: {
        region: "eu",
      }
    }],
    '@vueuse/nuxt',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/sitemap'
  ],

  hooks: {
    // Nuxt 4.7 still sets css.devSourcemap, which Vite 8.4 deprecates in favour
    // of dev.sourcemap.css. Remove this hook once Nuxt uses the new option.
    'vite:extendConfig': (config) => {
      const enabled = config.css?.devSourcemap
      if (enabled === undefined) return

      delete config.css!.devSourcemap
      Object.assign(config, {
        dev: { ...config.dev, sourcemap: { js: true, css: enabled } }
      })

      // The Vue and Tailwind plugins still read the old option
      config.plugins!.push({
        name: 'css-sourcemap-compat',
        configResolved: {
          order: 'pre',
          handler (resolved) { resolved.css.devSourcemap = enabled }
        }
      })
    }
  },

  site: {
    url: 'https://trovam.com'
  },

  sitemap: {
    // All pages come from Storyblok
    sources: ['/api/__sitemap__/urls'],
    excludeAppSources: true,
    // Keep all languages in /sitemap.xml, instead of one sitemap per language
    sitemaps: false
  },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        '@storyblok/vue',
        'gsap',
        'gsap/ScrollTrigger',
        'gsap/EasePack',
        'focus-trap',
        'vue3-marquee',
        'date-fns',
        'date-fns/locale',
      ]
    }
  },

  i18n: {
    defaultLocale: 'ca',
    locales: [
      { code: 'ca', language: 'ca-ES', name: 'Valencià', short: 'VAL', file: 'ca.js' },
      { code: 'es', language: 'es-ES', name: 'Castellano', short: 'CAS', file: 'es.js' },
      { code: 'en', language: 'en', name: 'English', short: 'ENG', file: 'en.js' },
    ],
    lazy: true,
    langDir: 'lang',
    baseUrl: 'https://trovam.com'
  },

  image: {
    provider: process.env.NUXT_PUBLIC_IMAGE_PROVIDER || 'storyblok',
    domains: ['a.storyblok.com'],
    cloudflare: {
      baseURL: 'https://trovam.com'
    },
    storyblok: {
      baseURL: 'https://a.storyblok.com'
    }
  },

  compatibilityDate: '2024-07-31',

  nitro: {
    prerender: {
      concurrency: 4,
      retry: 3,
      retryDelay: 1000,
      failOnError: false
    }
  },

  experimental: {
    staticRoutes: true,
    defaults: {
      nuxtLink: {
        prefetch: false
      }
    }
  },
})