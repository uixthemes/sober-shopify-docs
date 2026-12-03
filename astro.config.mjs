import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';

export default defineConfig({
  site: 'https://docs.uix.store',
  base: '/sober-shopify',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Sober Shopify Docs',
      description: 'User documentation for the Sober Shopify theme by UIX Themes.',
      // Default share image for links posted on social media and chat apps.
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://docs.uix.store/sober-shopify/og-image.png',
          },
        },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://docs.uix.store/sober-shopify/og-image.png',
          },
        },
      ],
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
      plugins: [starlightImageZoom()],
      // "Get Support" and "Buy Sober" links in the top bar.
      components: {
        SocialIcons: './src/components/HeaderLinks.astro',
      },
      // Sidebar mirrors the original Docsify _sidebar.md navigation.
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            'getting-started',
            { label: 'Install theme', slug: 'getting-started/install-theme' },
            { label: 'Import demo', slug: 'getting-started/import-demo' },
            { label: 'Install apps', slug: 'getting-started/install-apps' },
            'getting-started/theme-license',
            { label: 'Theme support', slug: 'getting-started/support' },
          ],
        },
        {
          label: 'Theme settings',
          items: [
            'theme-settings/logo',
            { label: 'Colors', slug: 'theme-settings/colors' },
            'theme-settings/typography',
            'theme-settings/layout',
            'theme-settings/buttons',
            'theme-settings/variant-pills',
            'theme-settings/inputs',
            'theme-settings/product-cards',
            'theme-settings/collection-cards',
            'theme-settings/blog-cards',
            'theme-settings/media',
            'theme-settings/badges',
            'theme-settings/social-media',
            'theme-settings/search-behavior',
            'theme-settings/currency-format',
            'theme-settings/cart',
            'theme-settings/quick-view',
            'theme-settings/swatches',
            'theme-settings/wishlist',
            'theme-settings/custom-css',
          ],
        },
        {
          label: 'Header',
          items: ['header/announcement-bar', 'header/topbar', 'header/header', 'header/mega-menu'],
        },
        {
          label: 'Footer',
          items: [
            { label: 'Divider', slug: 'footer/divider' },
            { label: 'Email signup', slug: 'footer/email-signup' },
            'footer/footer-columns',
            'footer/footer-instagram',
            'footer/footer',
            'footer/newsletter-popup',
          ],
        },
        {
          label: 'Homepage',
          items: [
            'homepage/template',
            { label: 'Choose a design', slug: 'homepage/choose-a-design' },
            { label: 'Fullscreen layouts', slug: 'homepage/fullscreen' },
          ],
        },
        {
          label: 'Collection',
          items: [
            'collection/template',
            'collection/collection-banner',
            'collection/product-grid',
            'collection/product-filters',
          ],
        },
        {
          label: 'Product',
          items: [
            'product/template',
            'product/product-information',
            'product/product-tabs',
            'product/related-products',
          ],
        },
        {
          label: 'Blog',
          items: ['blog/blog-template', 'blog/post-template', 'blog/sidebar'],
        },
        {
          label: 'Other pages',
          items: [
            'pages/collection-list',
            { label: 'Search', slug: 'pages/search' },
            { label: 'Cart', slug: 'pages/cart' },
            { label: 'Wishlist', slug: 'pages/wishlist' },
            { label: 'About us', slug: 'pages/about' },
            { label: 'About me', slug: 'pages/about-fullscreen' },
            { label: 'Contact us', slug: 'pages/contact' },
            { label: 'Contact me', slug: 'pages/fullscreen' },
            { label: 'Coming soon', slug: 'pages/password' },
            { label: 'Team', slug: 'pages/team' },
            { label: 'Stores', slug: 'pages/stores' },
            { label: 'FAQs', slug: 'pages/faqs' },
            { label: '404 page', slug: 'pages/404' },
          ],
        },
        {
          label: 'Theme sections',
          items: [
            { label: 'Banner collage', slug: 'sections/banner-collage' },
            { label: 'Banner columns', slug: 'sections/banner-columns' },
            { label: 'Collection carousel', slug: 'sections/collection-carousel' },
            { label: 'Collection collage', slug: 'sections/collection-collage' },
            { label: 'Collection list', slug: 'sections/collection-list' },
            { label: 'Collection masonry', slug: 'sections/collection-masonry' },
            { label: 'Collection tabs', slug: 'sections/collection-tabs' },
            { label: 'Collection tiles', slug: 'sections/collection-tiles' },
            { label: 'Contact form', slug: 'sections/contact-form' },
            { label: 'Contact information', slug: 'sections/contact-information' },
            { label: 'Countdown', slug: 'sections/countdown' },
            { label: 'Custom Liquid', slug: 'sections/custom-liquid' },
            { label: 'Divider', slug: 'sections/divider' },
            { label: 'Email signup', slug: 'sections/email-signup' },
            { label: 'FAQs', slug: 'sections/faqs' },
            { label: 'Featured blog', slug: 'sections/featured-blog' },
            { label: 'Featured collection', slug: 'sections/featured-collection' },
            { label: 'Featured products', slug: 'sections/featured-products' },
            { label: 'Features', slug: 'sections/features' },
            { label: 'Image banner', slug: 'sections/image-banner' },
            { label: 'Image with text', slug: 'sections/image-with-text' },
            { label: 'Logos', slug: 'sections/logos' },
            { label: 'Multicolumn', slug: 'sections/multicolumn' },
            { label: 'Newsletter', slug: 'sections/newsletter' },
            { label: 'Recently viewed products', slug: 'sections/recently-viewed-products' },
            { label: 'Rich text', slug: 'sections/rich-text' },
            { label: 'Slideshow', slug: 'sections/slideshow' },
            { label: 'Slideshow collage', slug: 'sections/slideshow-collage' },
            { label: 'Store locations', slug: 'sections/store-locations' },
            { label: 'Team members', slug: 'sections/team-members' },
            { label: 'Testimonial', slug: 'sections/testimonial' },
          ],
        },
        {
          label: 'Updates',
          items: ['updates/update-theme', 'updates/changelog'],
        },
      ],
    }),
  ],
});
