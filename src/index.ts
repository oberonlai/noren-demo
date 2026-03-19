/* Noren Astro Theme — public exports. */

export { default as BaseLayout }   from './layouts/BaseLayout.astro';
export { default as Navigation }   from './components/ui/Navigation.astro';
export { default as Footer }       from './components/ui/Footer.astro';
export { default as NorenStripe }  from './components/ui/NorenStripe.astro';
export { default as ProductCard }  from './components/shop/ProductCard.astro';
export { default as CartDrawer }   from './components/shop/CartDrawer.astro';

export * from './data/store';
export * from './utils/withBase';
