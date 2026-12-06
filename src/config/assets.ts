export const ASSETS = {
  backgrounds: {
    heroStudio: "/assets/backgrounds/hero-studio.jpg",
    collectionsBg: "/assets/backgrounds/collections-bg.jpg",
    mobileLensBg: "/assets/backgrounds/mobile-lens-bg.jpg",
  },
  videos: {
    heroTransition: "/assets/videos/hero-transition.mp4",
  },
  sequence: {
    prefix: "/assets/sequence/ezgif-frame-",
    extension: ".jpg",
    frameCount: 75,
  },
  lensSections: [
    "/assets/lens-sections/sec1/ezgif-frame-",
    "/assets/lens-sections/sec2/ezgif-frame-",
    "/assets/lens-sections/sec3/ezgif-frame-",
    "/assets/lens-sections/sec4/ezgif-frame-",
  ],
  hero: {
    // Isolated transparent PNG/WebP of the hero eyewear frame.
    // Set to null to fall back to the built-in interactive SVG studio frame.
    customFrameImage: "/assets/products/hero-frame.png" as string | null,
  },
  collections: {
    mens: "/assets/collections/mens-eyewear.jpg",
    womens: "/assets/collections/womens-eyewear.jpg",
    sunglasses: "/assets/collections/sunglasses.jpg",
    premium: "/assets/collections/optical-frames.jpg",
  },
  products: {
    arjunBlack: "/assets/products/arjun-wayfarer.svg",
    meeraTortoise: "/assets/products/meera-rectangular.svg",
    kabirTitanium: "/assets/products/kabir-titanium.svg",
    ananyaAcetate: "/assets/products/ananya-acetate.svg",
    devonSun: "/assets/products/devon-sun.svg",
    saraNavigator: "/assets/products/sara-navigator.svg",
  },
  banners: {
    eyeCare: "/assets/banners/eyecare-lens.svg",
  },
  showroom: {
    main: "/assets/showroom/showroom-main.jpg",
    aboutMain: "/assets/showroom/about-showroom.jpg",
    aboutPhoropter: "/assets/showroom/about-phoropter.jpg",
    aboutFitting: "/assets/showroom/about-fitting.jpg",
  },
} as const;
