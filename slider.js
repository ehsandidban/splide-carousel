
var splide = new Splide('.splide', {
    type: 'loop',
    perPage: 3,
    focus: 'center',
    gap: '2rem',
    padding: {
        left: '10%',
        right: '10%'
    },
    direction: 'ltr',
    autoplay: true,
    interval: 2000,
    breakpoints: {
        1920: {
            perPage: 3,
            gap: '1rem',
            padding: {
                left: '6%',
                right: '6%'
            }
        },
        1280: {
            perPage: 3,
            gap: '1.8rem',
            padding: {
                left: '12%',
                right: '12%'
            }
        },
        1200: {
            perPage: 3,
            gap: '4rem',
            padding: {
                left: '17%',
                right: '17%'
            }
        },
        1080: {
            perPage: 3,
            gap: '2rem',
            padding: {
                left: '12%',
                right: '12%'
            }
        },
        960: {
            perPage: 2,
            gap: '1.5rem',
            padding: {
                left: '22%',
                right: '22%'
            }
        },
        860: {
            perPage: 2,
            gap: '1.5rem',
            padding: {
                left: '18%',
                right: '18%'
            }
        },
        768: {
            perPage: 2,
            gap: '1.2rem',
            padding: {
                left: '20%',
                right: '20%'
            }
        },
        680: {
            perPage: 2,
            gap: '1.5rem',
            padding: {
                left: '16%',
                right: '16%'
            }
        },
        601: {
            perPage: 2,
            gap: '1.5rem',
            padding: {
                left: '8%',
                right: '8%'
            }
        },
        480: {
            perPage: 2,
            gap: '2rem',
            padding: {
                left: '10%',
                right: '10%'
            }
        },
        414: {
            perPage: 2,
            gap: '1.2rem',
            padding: {
                left: '6%',
                right: '6%'
            }
        },
        360: {
            perPage: 2,
            gap: '0.8rem',
            padding: {
                left: '6%',
                right: '6%'
            }
        }
    }
});
splide.mount();