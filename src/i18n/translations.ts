export type Language = 'sq' | 'en'

type DeepRecord = { [key: string]: string | DeepRecord }

export const translations: Record<Language, DeepRecord> = {
  sq: {
    brand: {
      name: 'ALBCON GROUP',
      tagline: 'Konstruksion & Mirëmbajtje',
    },
    nav: {
      services: 'Shërbimet',
      projects: 'Projektet',
      about: 'Rreth nesh',
      contact: 'Kontakt',
    },
    hero: {
      eyebrow: 'Konstruksion • Rinovim • Mirëmbajtje',
      title: 'Zgjidhje profesionale për ndërtim dhe mirëmbajtje',
      subtitle:
        'Ekip i specializuar për punime ndërtimi, riparime, rinovime dhe mirëmbajtje teknike. Cilësi, korrektësi dhe afate të respektuara.',
      ctaPrimary: 'Kërko ofertë',
      ctaSecondary: 'Na telefono',
      bullets: {
        b1: 'Punime të garantuara',
        b2: 'Reagim i shpejtë për mirëmbajtje',
        b3: 'Për familje dhe biznese',
      },
    },
    services: {
      title: 'Shërbimet tona',
      subtitle:
        'Ofrojmë shërbime të plota për objekte banimi, ambiente biznesi dhe projekte industriale.',
      items: {
        construction: {
          title: 'Ndërtim & Konstruksion',
          desc: 'Punime strukturore, mure, suva, betonime, çati dhe përfundime.',
        },
        renovation: {
          title: 'Rinovim',
          desc: 'Rikonstruksion apartamentesh, zyrash, dyqanesh dhe ambienteve të përbashkëta.',
        },
        maintenance: {
          title: 'Mirëmbajtje',
          desc: 'Mirëmbajtje periodike dhe ndërhyrje urgjente për defekte të ndryshme.',
        },
        electrical: {
          title: 'Elektrike',
          desc: 'Instalime elektrike, ndriçim, panele, riparime dhe kontroll sigurie.',
        },
        plumbing: {
          title: 'Hidraulike',
          desc: 'Instalime ujësjellësi, riparime rrjedhjesh, pajisje sanitare.',
        },
        facade: {
          title: 'Fasada & Bojatisje',
          desc: 'Bojatisje e brendshme/jashtme, termoizolim, fasada dekorative.',
        },
      },
    },
    projects: {
      title: 'Projektet',
      subtitle:
        'Disa shembuj projektesh dhe punimesh tipike. (Zëvendësoni me fotot dhe përshkrimet tuaja.)',
      cards: {
        p1: {
          title: 'Rinovim apartamenti',
          desc: 'Punime të plota: suvatim, bojë, elektrike dhe hidraulike.',
        },
        p2: {
          title: 'Mirëmbajtje objekti',
          desc: 'Kontratë mirëmbajtjeje me ndërhyrje të shpejta dhe kontroll periodik.',
        },
        p3: {
          title: 'Punime fasade',
          desc: 'Termoizolim, riparim suvatimi dhe lyerje profesionale.',
        },
      },
    },
    about: {
      title: 'Rreth ALBCON GROUP',
      subtitle:
        'Ne fokusohemi te cilësia, siguria dhe komunikimi i qartë në çdo fazë të punës.',
      points: {
        p1: 'Planifikim dhe koordinim i saktë i punimeve',
        p2: 'Materiale cilësore dhe standarde sigurie',
        p3: 'Transparencë në ofertë dhe afate',
      },
      stats: {
        s1: { k: '24/7', v: 'Urgjencë mirëmbajtjeje' },
        s2: { k: '100%', v: 'Përkushtim ndaj cilësisë' },
        s3: { k: 'SQ/EN', v: 'Komunikim në dy gjuhë' },
      },
    },
    contact: {
      title: 'Na kontaktoni',
      subtitle:
        'Dërgoni një mesazh dhe ne do t’ju kthejmë përgjigje sa më shpejt. Për urgjenca, na telefononi.',
      form: {
        name: 'Emri',
        email: 'Email',
        phone: 'Telefoni',
        message: 'Mesazhi',
        submit: 'Dërgo mesazhin',
        note:
          'Ky formular hap email-in tuaj (mailto). Për lidhje direkte me WhatsApp / backend, mund ta shtojmë më vonë.',
      },
      info: {
        phoneLabel: 'Telefon',
        emailLabel: 'Email',
        locationLabel: 'Vendndodhja',
        locationValue: 'Shqipëri',
      },
    },
    footer: {
      rights: 'Të gjitha të drejtat e rezervuara.',
    },
    lang: {
      label: 'Gjuha',
      sq: 'Shqip',
      en: 'English',
    },
  },
  en: {
    brand: {
      name: 'ALBCON GROUP',
      tagline: 'Construction & Maintenance',
    },
    nav: {
      services: 'Services',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Construction • Renovation • Maintenance',
      title: 'Professional construction and maintenance solutions',
      subtitle:
        'A dedicated team for construction works, repairs, renovations and technical maintenance. Quality work, reliable timelines.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Call us',
      bullets: {
        b1: 'Guaranteed workmanship',
        b2: 'Fast response for maintenance',
        b3: 'For homes and businesses',
      },
    },
    services: {
      title: 'Our services',
      subtitle:
        'Full-service support for residential properties, business spaces and industrial projects.',
      items: {
        construction: {
          title: 'Construction',
          desc: 'Structural works, masonry, plastering, concrete, roofing and finishes.',
        },
        renovation: {
          title: 'Renovation',
          desc: 'Apartment, office, store and common-area refurbishments.',
        },
        maintenance: {
          title: 'Maintenance',
          desc: 'Scheduled maintenance and urgent interventions for various issues.',
        },
        electrical: {
          title: 'Electrical',
          desc: 'Electrical installations, lighting, panels, repairs and safety checks.',
        },
        plumbing: {
          title: 'Plumbing',
          desc: 'Water installations, leak repairs, sanitary fixtures and fittings.',
        },
        facade: {
          title: 'Facade & Painting',
          desc: 'Interior/exterior painting, insulation, decorative facade work.',
        },
      },
    },
    projects: {
      title: 'Projects',
      subtitle:
        'A few typical examples. (Replace with your real photos and descriptions.)',
      cards: {
        p1: {
          title: 'Apartment renovation',
          desc: 'Full works: plastering, paint, electrical and plumbing.',
        },
        p2: {
          title: 'Building maintenance',
          desc: 'Maintenance contract with fast interventions and periodic checks.',
        },
        p3: {
          title: 'Facade works',
          desc: 'Insulation, plaster repairs and professional painting.',
        },
      },
    },
    about: {
      title: 'About ALBCON GROUP',
      subtitle:
        'We focus on quality, safety, and clear communication in every step of the job.',
      points: {
        p1: 'Accurate planning and coordination',
        p2: 'Quality materials and safety standards',
        p3: 'Transparent quotes and timelines',
      },
      stats: {
        s1: { k: '24/7', v: 'Maintenance emergencies' },
        s2: { k: '100%', v: 'Quality commitment' },
        s3: { k: 'SQ/EN', v: 'Bilingual communication' },
      },
    },
    contact: {
      title: 'Contact us',
      subtitle:
        'Send a message and we’ll get back to you quickly. For urgent matters, please call.',
      form: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        message: 'Message',
        submit: 'Send message',
        note:
          'This form opens your email app (mailto). If you want WhatsApp / backend integration, we can add it later.',
      },
      info: {
        phoneLabel: 'Phone',
        emailLabel: 'Email',
        locationLabel: 'Location',
        locationValue: 'Albania',
      },
    },
    footer: {
      rights: 'All rights reserved.',
    },
    lang: {
      label: 'Language',
      sq: 'Shqip',
      en: 'English',
    },
  },
}

export function getTranslation(lang: Language, keyPath: string): string {
  const parts = keyPath.split('.').filter(Boolean)
  let cur: unknown = translations[lang]
  for (const p of parts) {
    if (typeof cur !== 'object' || cur === null) return keyPath
    cur = (cur as Record<string, unknown>)[p]
  }
  return typeof cur === 'string' ? cur : keyPath
}
