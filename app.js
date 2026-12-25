/* ==========================================================================
   Cafetería y Restaurante El Dicho — Lógica interactiva de la carta digital
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'el_dicho_menu_v1';
  const WHATSAPP_NUMBER = '573222610397';
  const RESTAURANT_PHONE_DISPLAY = '322 261 0397';
  const TOTAL_TABLES = 6;
  const DELIVERY_FEE = 4000;

  const CATEGORIES = [
    { id: 'todos', label: 'Todo el menú' },
    { id: 'caldos', label: 'Caldos' },
    { id: 'rapidas', label: 'Comidas Rápidas' }
  ];

  const TAG_FILTERS = [
    { id: 'popular', label: 'Más pedido' },
    { id: 'tradicional', label: 'Tradicional' },
    { id: 'compartir', label: 'Para compartir' },
    { id: 'picante', label: 'Ají opcional' }
  ];

  // Iconos SVG limpios y consistentes por tipo de plato
  const ICONS = {
    bowl: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 17h26a11 11 0 0 1-11 11h-4A11 11 0 0 1 5 17Z"/>
      <path d="M3 17h30"/>
      <path d="M12 12c0-2 1.8-3 0-5M18 12c0-2 1.8-3 0-5M24 12c0-2 1.8-3 0-5"/>
    </svg>`,
    fish: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 18c4-6 11-9 18-7l7-4v22l-7-4c-7 2-14-1-18-7Z"/>
      <circle cx="11" cy="17" r="1.4" fill="currentColor"/>
      <path d="M19 14c-1.5 2.5-1.5 5.5 0 8"/>
    </svg>`,
    platter: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="18" cy="21" rx="14" ry="7"/>
      <path d="M8 20c1.5-5 5-8 10-8s8.5 3 10 8"/>
      <circle cx="14" cy="18" r="2"/>
      <circle cx="22" cy="17.5" r="2"/>
    </svg>`,
    burger: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 17a12 10 0 0 1 24 0H6Z"/>
      <path d="M5 21h26"/>
      <path d="M7 21c2.5 2 5.5-2 8 0s5.5-2 8 0 4.5-1.5 6 0"/>
      <path d="M7 25h22a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3Z"/>
    </svg>`,
    hotdog: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="13" width="28" height="10" rx="5"/>
      <path d="M7 18c3-3 6 3 9 0s6 3 9 0 3 2 4 0"/>
      <path d="M6 13.5C8 10 12 9 18 9s10 1 12 4.5"/>
      <path d="M6 22.5C8 26 12 27 18 27s10-1 12-4.5"/>
    </svg>`,
    fries: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 17h18l-2.5 13h-13L9 17Z"/>
      <path d="M12 17V8M16 17V6M20 17V7M24 17v-7"/>
      <circle cx="18" cy="23.5" r="2.2"/>
    </svg>`
  };

  const MENU_ITEMS = [
    // CALDOS TRADICIONALES ($11.000 sin arepa · $13.000 con arepa)
    {
      id: 'caldo-pollo',
      name: 'Caldo de Pollo',
      category: 'caldos',
      price: 11000,
      icon: 'bowl',
      monogram: 'CP',
      prepTime: '8 min',
      tags: ['popular', 'tradicional', 'picante'],
      includes: 'Papa, cilantro y cebolla larga',
      variants: ['Sin arepa $11.000', 'Con arepa $13.000'],
      description: 'Consomé casero de pollo bien sustancioso, cocinado a fuego lento con hierbas frescas y papa sabanera.',
      fullDescription: 'Nuestro clásico caldo de pollo preparado desde temprano con pollo seleccionado, papa blanda, cilantro fresco y el punto exacto de sal. Elige servirlo sin arepa ($11.000) o con arepa ($13.000).',
      options: [
        {
          label: 'Presentación',
          choices: [
            { name: 'Sin arepa', priceDelta: 0 },
            { name: 'Con arepa', priceDelta: 2000 }
          ]
        },
        {
          label: 'Ají casero',
          choices: [
            { name: 'Sin ají', priceDelta: 0 },
            { name: 'Ají aparte', priceDelta: 0 },
            { name: 'Con ají', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'caldo-costilla',
      name: 'Caldo de Costilla',
      category: 'caldos',
      price: 11000,
      icon: 'bowl',
      monogram: 'CC',
      prepTime: '8 min',
      tags: ['popular', 'tradicional', 'picante'],
      includes: 'Costilla carnuda, papa, cebolla larga y cilantro',
      variants: ['Sin arepa $11.000', 'Con arepa $13.000'],
      description: 'Costilla de res tierna que se desprende del hueso, en un caldo aromático y bien caliente.',
      fullDescription: 'Preparado con costilla carnuda de res cocinada lentamente hasta quedar muy suave, con papa pastusa, cebolla larga y cilantro picado al momento. Sin arepa ($11.000) o con arepa ($13.000).',
      options: [
        {
          label: 'Presentación',
          choices: [
            { name: 'Sin arepa', priceDelta: 0 },
            { name: 'Con arepa', priceDelta: 2000 }
          ]
        },
        {
          label: 'Ají casero',
          choices: [
            { name: 'Sin ají', priceDelta: 0 },
            { name: 'Ají aparte', priceDelta: 0 },
            { name: 'Con ají', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'caldo-pescado',
      name: 'Caldo de Pescado',
      category: 'caldos',
      price: 11000,
      icon: 'fish',
      monogram: 'PE',
      prepTime: '10 min',
      tags: ['tradicional', 'picante'],
      includes: 'Pescado fresco, papa, limón y cilantro',
      variants: ['Sin arepa $11.000', 'Con arepa $13.000'],
      description: 'Caldo suave y aromático de pescado fresco con papa tierna, toque cítrico de limón y hierbas.',
      fullDescription: 'Cocinamos pescado fresco del día en un fondo ligero de cebolla, tomate, ajo y cilantro, acompañado de limón fresco. Elige sin arepa ($11.000) o con arepa ($13.000).',
      options: [
        {
          label: 'Presentación',
          choices: [
            { name: 'Sin arepa', priceDelta: 0 },
            { name: 'Con arepa', priceDelta: 2000 }
          ]
        },
        {
          label: 'Ají casero',
          choices: [
            { name: 'Sin ají', priceDelta: 0 },
            { name: 'Ají aparte', priceDelta: 0 },
            { name: 'Con ají', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'caldo-menudencia',
      name: 'Caldo de Menudencia',
      category: 'caldos',
      price: 11000,
      icon: 'bowl',
      monogram: 'CM',
      prepTime: '8 min',
      tags: ['tradicional', 'picante'],
      includes: 'Menudencias frescas, papa, cilantro y cebolla',
      variants: ['Sin arepa $11.000', 'Con arepa $13.000'],
      description: 'Tradicional caldo de menudencia bien sazonado, espeso y reconfortante con sabor de casa.',
      fullDescription: 'Receta tradicional con menudencias frescas bien limpias, cocinadas con cebolla larga, ajo, comino suave, papa y cilantro abundante. Sin arepa ($11.000) o con arepa ($13.000).',
      options: [
        {
          label: 'Presentación',
          choices: [
            { name: 'Sin arepa', priceDelta: 0 },
            { name: 'Con arepa', priceDelta: 2000 }
          ]
        },
        {
          label: 'Ají casero',
          choices: [
            { name: 'Sin ají', priceDelta: 0 },
            { name: 'Ají aparte', priceDelta: 0 },
            { name: 'Con ají', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'caldo-pichon',
      name: 'Caldo de Pichón',
      category: 'caldos',
      price: 11000,
      icon: 'bowl',
      monogram: 'PI',
      prepTime: '12 min',
      tags: ['popular', 'tradicional', 'picante'],
      includes: 'Receta especial de la casa con papa y hierbas frescas',
      variants: ['Sin arepa $11.000', 'Con arepa $13.000'],
      description: 'Especialidad tradicional de caldo de pichón, nutritivo y lleno de sabor, servido bien caliente.',
      fullDescription: 'Un clásico muy buscado por su sabor intenso y textura reconfortante. Preparado al momento con hierbas aromáticas, papa y cilantro fresco. Sin arepa ($11.000) o con arepa ($13.000).',
      options: [
        {
          label: 'Presentación',
          choices: [
            { name: 'Sin arepa', priceDelta: 0 },
            { name: 'Con arepa', priceDelta: 2000 }
          ]
        },
        {
          label: 'Ají casero',
          choices: [
            { name: 'Sin ají', priceDelta: 0 },
            { name: 'Ají aparte', priceDelta: 0 },
            { name: 'Con ají', priceDelta: 0 }
          ]
        }
      ]
    },

    // COMIDAS RÁPIDAS
    {
      id: 'pikadas',
      name: 'Pikadas',
      category: 'rapidas',
      price: 20000,
      icon: 'platter',
      monogram: 'PK',
      prepTime: '16 min',
      tags: ['popular', 'compartir', 'picante'],
      includes: 'Carne, pollo, chorizo, chicharrón, papa criolla y patacón',
      variants: ['Personal $20.000', 'Mediana $35.000', 'Grande $50.000'],
      description: 'Generosa pikada mixta para picar o compartir, dorada al momento y servida con salsas de la casa.',
      fullDescription: 'Nuestra pikada combina carne asada, pollo, chorizo, chicharrón crocante, papa criolla, arepitas y patacón. Disponible en tamaño personal ($20.000), mediana ($35.000) y grande ($50.000).',
      options: [
        {
          label: 'Tamaño',
          choices: [
            { name: 'Personal', priceDelta: 0 },
            { name: 'Mediana', priceDelta: 15000 },
            { name: 'Grande', priceDelta: 30000 }
          ]
        },
        {
          label: 'Salsa principal',
          choices: [
            { name: 'Todas las salsas', priceDelta: 0 },
            { name: 'Ajo y BBQ', priceDelta: 0 },
            { name: 'Ají criollo aparte', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'hamburguesas',
      name: 'Hamburguesas',
      category: 'rapidas',
      price: 15000,
      icon: 'burger',
      monogram: 'HB',
      prepTime: '12 min',
      tags: ['popular'],
      includes: 'Carne jugosa, queso, lechuga, tomate, ripio y salsas',
      variants: ['Hamburguesa $15.000'],
      description: 'Hamburguesa de pan suave con carne a la plancha, queso fundido, vegetales frescos y salsas caseras.',
      fullDescription: 'Carne sazonada al punto, queso fundido, cebolla, lechuga fresca, tomate, papa ripio crocante y nuestra combinación de salsas de la casa.',
      options: [
        {
          label: 'Preferencia',
          choices: [
            { name: 'Con todo', priceDelta: 0 },
            { name: 'Sin cebolla', priceDelta: 0 },
            { name: 'Salsas aparte', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'perros-calientes',
      name: 'Perros Calientes',
      category: 'rapidas',
      price: 10000,
      icon: 'hotdog',
      monogram: 'PC',
      prepTime: '10 min',
      tags: ['popular'],
      includes: 'Salchicha, pan artesanal, queso, ripio, cebolla y salsas',
      variants: ['Sencillo $10.000', 'Doble $14.000'],
      description: 'Perro caliente bien cargado con salchicha dorada, papa ripio crocante, queso fundido y salsas.',
      fullDescription: 'Pan tierno al vapor con salchicha de excelente calidad, queso derretido, cebolla picada, papa ripio y salsas al gusto. Disponible sencillo ($10.000) o doble ($14.000).',
      options: [
        {
          label: 'Tamaño',
          choices: [
            { name: 'Sencillo', priceDelta: 0 },
            { name: 'Doble', priceDelta: 4000 }
          ]
        },
        {
          label: 'Preferencia',
          choices: [
            { name: 'Con todas las salsas', priceDelta: 0 },
            { name: 'Sin cebolla', priceDelta: 0 },
            { name: 'Salsas aparte', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'salchipapas',
      name: 'Salchipapas',
      category: 'rapidas',
      price: 20000,
      icon: 'fries',
      monogram: 'SP',
      prepTime: '12 min',
      tags: ['popular', 'compartir'],
      includes: 'Papas a la francesa, salchicha dorada, queso y salsas',
      variants: ['Personal $20.000', 'Mediana $35.000', 'Grande $50.000'],
      description: 'Clásica cama de papas bien crocantes con abundante salchicha en rodajas, queso y todas las salsas.',
      fullDescription: 'Papas doradas recién salidas de la freidora mezcladas con salchicha a la plancha, queso y salsas de la casa al gusto. Disponible en $20.000 (personal), $35.000 y $50.000.',
      options: [
        {
          label: 'Tamaño',
          choices: [
            { name: 'Personal', priceDelta: 0 },
            { name: 'Mediana', priceDelta: 15000 },
            { name: 'Grande', priceDelta: 30000 }
          ]
        },
        {
          label: 'Salsas',
          choices: [
            { name: 'Todas las salsas', priceDelta: 0 },
            { name: 'Salsas aparte', priceDelta: 0 }
          ]
        }
      ]
    },
    {
      id: 'salchichoripollo',
      name: 'Salchichoripollo',
      category: 'rapidas',
      price: 20000,
      icon: 'fries',
      monogram: 'SC',
      prepTime: '14 min',
      tags: ['popular', 'compartir', 'picante'],
      includes: 'Papas crocantes, salchicha, chorizo, pollo, queso y salsas',
      variants: ['Personal $20.000', 'Mediana $35.000', 'Grande $50.000'],
      description: 'La favorita de la casa: papas crocantes con salchicha, chorizo dorado, pollo desmechado, queso y salsas.',
      fullDescription: 'Combinación irresistible de salchicha, chorizo jugoso y pollo desmechado sobre papas a la francesa con queso fundido y salsas de la casa. Disponible en $20.000 (personal), $35.000 y $50.000.',
      options: [
        {
          label: 'Tamaño',
          choices: [
            { name: 'Personal', priceDelta: 0 },
            { name: 'Mediana', priceDelta: 15000 },
            { name: 'Grande', priceDelta: 30000 }
          ]
        },
        {
          label: 'Salsas',
          choices: [
            { name: 'Todas las salsas', priceDelta: 0 },
            { name: 'Salsas aparte', priceDelta: 0 },
            { name: 'Con ají aparte', priceDelta: 0 }
          ]
        }
      ]
    }
  ];

  const EXTRA_GROUPS = [
    {
      title: 'Bebidas',
      items: [
        {
          id: 'pool-personal',
          name: 'Pool Personal',
          price: 2000,
          monogram: 'PL',
          desc: 'Gaseosa Pool personal bien fría.'
        },
        {
          id: 'coca-cola-personal',
          name: 'Coca-Cola Personal',
          price: 4000,
          monogram: 'CC',
          desc: 'Presentación personal servida fría.'
        },
        {
          id: 'jugo-hit-personal',
          name: 'Jugo Hit Personal',
          price: 4000,
          monogram: 'JH',
          desc: 'Sabor según disponibilidad.'
        },
        {
          id: 'botella-agua',
          name: 'Botella de Agua',
          price: 2000,
          monogram: 'BA',
          desc: 'Agua embotellada bien fría.'
        },
        {
          id: 'bolsa-agua',
          name: 'Bolsa de Agua',
          price: 500,
          monogram: 'AG',
          desc: 'Bolsa de agua fría.'
        },
        {
          id: 'coca-cola-15',
          name: 'Coca-Cola 1.5 Litros',
          price: 8000,
          monogram: 'CL',
          desc: 'Botella litro y medio para compartir.'
        },
        {
          id: 'pony-malta-15',
          name: 'Pony Malta 1.5 Litros',
          price: 8000,
          monogram: 'PM',
          desc: 'Botella litro y medio fría para compartir.'
        },
        {
          id: 'jugos-naturales',
          name: 'Jugos Naturales',
          price: 10000,
          monogram: 'JN',
          desc: 'Preparados frescos según fruta del día.'
        }
      ]
    },
    {
      title: 'Adicionales',
      items: [
        {
          id: 'porcion-papas',
          name: 'Porción de Papas',
          price: 5000,
          monogram: 'PP',
          desc: 'Papas doradas y crocantes para acompañar tu pedido.'
        },
        {
          id: 'arepa-adicional',
          name: 'Arepa',
          price: 3000,
          monogram: 'AR',
          desc: 'Arepa caliente recién asada.'
        }
      ]
    }
  ];

  const ALL_EXTRAS = EXTRA_GROUPS.flatMap(g => g.items);

  const defaultState = {
    period: 'cenas',
    category: 'todos',
    tags: [],
    search: '',
    sort: 'featured',
    serviceMode: 'mesa',
    tableNumber: '01',
    address: '',
    tipPercent: 0,
    cart: [],
    lastOrder: null
  };

  let state = loadState();
  // Guarda qué tamaño/presentación tiene seleccionada cada tarjeta
  const selectedVariantByDish = {};
  let lastFocusedEl = null;
  let toastTimer = null;

  const els = {
    header: document.getElementById('siteHeader'),
    periodTabs: document.getElementById('periodTabs'),
    filterBar: document.querySelector('.filter-bar'),
    cartaHeading: document.getElementById('cartaHeading'),
    categoryTabs: document.getElementById('categoryTabs'),
    tagChips: document.getElementById('tagChips'),
    resultsCount: document.getElementById('resultsCount'),
    menuSections: document.getElementById('menuSections'),
    extrasGrid: document.getElementById('extrasGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    sortSelect: document.getElementById('sortSelect'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchBarWrap: document.getElementById('searchBarWrap'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    modeTrigger: document.getElementById('modeTrigger'),
    modeLabel: document.getElementById('modeLabel'),
    drawerServiceLabel: document.getElementById('drawerServiceLabel'),
    openCartBtn: document.getElementById('openCartBtn'),
    cartCount: document.getElementById('cartCount'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartDrawer: document.getElementById('cartDrawer'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartBody: document.getElementById('cartBody'),
    cartFooter: document.getElementById('cartFooter'),
    mobileCartBar: document.getElementById('mobileCartBar'),
    mobileCartCount: document.getElementById('mobileCartCount'),
    mobileCartTotal: document.getElementById('mobileCartTotal'),
    dishModal: document.getElementById('dishModal'),
    dishModalBody: document.getElementById('dishModalBody'),
    closeDishModalBtn: document.getElementById('closeDishModalBtn'),
    modeModal: document.getElementById('modeModal'),
    closeModeModalBtn: document.getElementById('closeModeModalBtn'),
    tablePickerWrap: document.getElementById('tablePickerWrap'),
    addressWrap: document.getElementById('addressWrap'),
    tableSelect: document.getElementById('tableSelect'),
    addressInput: document.getElementById('addressInput'),
    saveModeBtn: document.getElementById('saveModeBtn'),
    addComboBtn: document.getElementById('addComboBtn'),
    toast: document.getElementById('toast')
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved !== 'object') return { ...defaultState };
      return {
        ...defaultState,
        serviceMode: ['mesa', 'llevar', 'domicilio'].includes(saved.serviceMode) ? saved.serviceMode : 'mesa',
        tableNumber: typeof saved.tableNumber === 'string' && Number(saved.tableNumber) >= 1 && Number(saved.tableNumber) <= TOTAL_TABLES
          ? saved.tableNumber
          : '01',
        address: typeof saved.address === 'string' ? saved.address : '',
        tipPercent: typeof saved.tipPercent === 'number' ? saved.tipPercent : 0,
        cart: Array.isArray(saved.cart) ? saved.cart : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        serviceMode: state.serviceMode,
        tableNumber: state.tableNumber,
        address: state.address,
        tipPercent: state.tipPercent,
        cart: state.cart
      }));
    } catch {
      // Sin almacenamiento disponible
    }
  }

  function formatMoney(amount) {
    const rounded = Math.round(amount);
    return `$${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  function getItemById(id) {
    return MENU_ITEMS.find(item => item.id === id) || ALL_EXTRAS.find(e => e.id === id);
  }

  function getSelectedChoiceIndex(item) {
    const firstGroup = item?.options?.[0];
    if (!firstGroup || !firstGroup.choices.length) return 0;
    const savedIdx = selectedVariantByDish[item.id];
    if (typeof savedIdx === 'number' && savedIdx >= 0 && savedIdx < firstGroup.choices.length) {
      return savedIdx;
    }
    return 0;
  }

  function getSelectedChoice(item) {
    const firstGroup = item?.options?.[0];
    if (!firstGroup || !firstGroup.choices.length) return null;
    return firstGroup.choices[getSelectedChoiceIndex(item)];
  }

  function getCartQtyForDish(id, optionLabel = null) {
    return state.cart
      .filter(entry => entry.id === id && (optionLabel === null || entry.optionLabel === optionLabel))
      .reduce((sum, entry) => sum + entry.qty, 0);
  }

  function getTotals() {
    const count = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
    const subtotal = state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
    const delivery = state.serviceMode === 'domicilio' && count > 0 ? DELIVERY_FEE : 0;
    const tip = Math.round(subtotal * (state.tipPercent / 100));
    const total = subtotal + delivery + tip;
    return { count, subtotal, delivery, tip, total };
  }

  function renderCategoryTabs() {
    els.categoryTabs.innerHTML = CATEGORIES.map(cat => `
      <button
        type="button"
        role="tab"
        class="cat-tab"
        data-category="${cat.id}"
        aria-selected="${state.category === cat.id}"
      >${cat.label}</button>
    `).join('');
  }

  function renderTagChips() {
    els.tagChips.innerHTML = TAG_FILTERS.map(tag => `
      <button
        type="button"
        class="diet-chip"
        data-tag="${tag.id}"
        aria-pressed="${state.tags.includes(tag.id)}"
      >${tag.label}</button>
    `).join('');
  }

  function getFilteredItems() {
    const q = normalizeText(state.search.trim());
    let list = MENU_ITEMS.filter(item => !item.hiddenFromGrid);

    if (state.category !== 'todos') {
      list = list.filter(item => item.category === state.category);
    }

    if (state.tags.length > 0) {
      list = list.filter(item => state.tags.every(t => item.tags.includes(t)));
    }

    if (q) {
      list = list.filter(item => {
        const hay = normalizeText(`${item.name} ${item.description} ${item.includes} ${item.category}`);
        return hay.includes(q);
      });
    }

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }

  function renderBadges(tags) {
    const map = {
      popular: { label: 'Más pedido', cls: 'badge-popular' },
      compartir: { label: 'Compartir', cls: 'badge-share' },
      tradicional: { label: 'Tradicional', cls: 'badge-trad' },
      picante: { label: 'Ají opcional', cls: 'badge-spicy' }
    };
    return tags
      .filter(t => map[t])
      .slice(0, 2)
      .map(t => `<span class="badge ${map[t].cls}">${map[t].label}</span>`)
      .join('');
  }

  function renderActionControl(id, name, optionLabel = null) {
    const qty = getCartQtyForDish(id, optionLabel);
    const labelSuffix = optionLabel ? ` (${optionLabel})` : '';
    if (qty > 0) {
      return `
        <div class="stepper" role="group" aria-label="Cantidad de ${escapeHtml(name + labelSuffix)}">
          <button type="button" class="stepper-btn" data-quick-dec="${id}" aria-label="Quitar uno de ${escapeHtml(name + labelSuffix)}">−</button>
          <span class="stepper-qty" aria-live="polite">${qty}</span>
          <button type="button" class="stepper-btn" data-quick-inc="${id}" aria-label="Agregar otro de ${escapeHtml(name + labelSuffix)}">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="add-btn" data-quick-add="${id}" aria-label="Agregar ${escapeHtml(name + labelSuffix)} al pedido">
        <span aria-hidden="true">+</span> Agregar
      </button>
    `;
  }

  function renderDishCard(item) {
    const artClass = item.category === 'caldos' ? 'art-caldo' : 'art-rapida';
    const firstGroup = item.options?.[0];
    const hasPriceChoices = Boolean(firstGroup && firstGroup.choices.length > 1 && firstGroup.choices.some(c => c.priceDelta !== 0));
    const selIdx = getSelectedChoiceIndex(item);
    const selChoice = getSelectedChoice(item);
    const displayPrice = item.price + (hasPriceChoices && selChoice ? selChoice.priceDelta : 0);
    const activeOptionLabel = hasPriceChoices && selChoice ? selChoice.name : null;

    let variantsHtml = '';
    if (hasPriceChoices) {
      variantsHtml = `
        <div class="dish-variants" role="group" aria-label="${escapeHtml(firstGroup.label)} para ${escapeHtml(item.name)}">
          ${firstGroup.choices.map((ch, idx) => {
            const p = item.price + ch.priceDelta;
            return `
              <button
                type="button"
                class="variant-btn"
                data-select-variant="${item.id}"
                data-variant-idx="${idx}"
                aria-pressed="${idx === selIdx}"
              >${escapeHtml(ch.name)} ${formatMoney(p)}</button>
            `;
          }).join('')}
        </div>
      `;
    } else if (Array.isArray(item.variants) && item.variants.length > 0) {
      variantsHtml = `<div class="dish-variants">${item.variants.map(v => `<span class="variant-static">${escapeHtml(v)}</span>`).join('')}</div>`;
    }

    return `
      <article class="dish-card">
        <button type="button" class="dish-art-btn ${artClass}" data-open-dish="${item.id}" aria-label="Personalizar ${escapeHtml(item.name)}">
          <span class="art-icon-wrap">${ICONS[item.icon] || ICONS.bowl}</span>
          <span class="dish-badges">${renderBadges(item.tags)}</span>
        </button>
        <div class="dish-body">
          <div class="dish-top">
            <h3 style="margin:0;">
              <button type="button" class="dish-title-btn" data-open-dish="${item.id}">${escapeHtml(item.name)}</button>
            </h3>
            <span class="dish-price">${formatMoney(displayPrice)}</span>
          </div>
          ${variantsHtml}
          <div class="dish-footer">
            <span class="dish-meta">${escapeHtml(item.prepTime)}</span>
            ${renderActionControl(item.id, item.name, activeOptionLabel)}
          </div>
        </div>
      </article>
    `;
  }

  function renderMenuSections() {
    if (state.period !== 'cenas') {
      const label = state.period === 'desayunos' ? 'Menú de Desayunos' : 'Menú de Almuerzos';
      els.cartaHeading.textContent = label;
      els.filterBar.hidden = true;
      els.emptyState.hidden = true;
      els.menuSections.innerHTML = `
        <div class="period-placeholder">
          <p class="empty-title">${label} · Próximamente</p>
          <p class="empty-sub">Por ahora está configurado todo el Menú de Cenas (caldos, comidas rápidas, bebidas y adicionales).</p>
          <button type="button" class="btn btn-primary" id="backToCenasBtn">Ver Menú de Cenas</button>
        </div>
      `;
      const backBtn = document.getElementById('backToCenasBtn');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          state.period = 'cenas';
          syncPeriodTabs();
          renderMenuSections();
        });
      }
      return;
    }

    els.cartaHeading.textContent = 'Menú de Cenas';
    els.filterBar.hidden = false;

    const items = getFilteredItems();
    els.resultsCount.textContent =
      items.length === 1 ? '1 plato disponible' : `${items.length} platos disponibles`;

    if (items.length === 0) {
      els.menuSections.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    const groups = [
      {
        id: 'caldos',
        title: 'Caldos Tradicionales',
        sub: 'Servidos bien calientes con papa, cilantro y opción de ají casero.',
        dotClass: 'dot-caldos',
        items: items.filter(i => i.category === 'caldos')
      },
      {
        id: 'rapidas',
        title: 'Comidas Rápidas',
        sub: 'Preparadas al momento con salsas de la casa y opciones para compartir.',
        dotClass: 'dot-rapidas',
        items: items.filter(i => i.category === 'rapidas')
      }
    ].filter(g => g.items.length > 0);

    els.menuSections.innerHTML = groups.map(group => `
      <div class="menu-group" id="${group.id}">
        <div class="menu-group-header">
          <h3 class="menu-group-title">
            <span class="group-accent-dot ${group.dotClass}" aria-hidden="true"></span>
            ${group.title}
          </h3>
          <p class="menu-group-sub">${group.sub}</p>
        </div>
        <div class="menu-grid">
          ${group.items.map(renderDishCard).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderExtrasGrid() {
    els.extrasGrid.innerHTML = EXTRA_GROUPS.map(group => `
      <div class="extras-group">
        <h3 class="extras-group-title">${escapeHtml(group.title)}</h3>
        <div class="extras-list">
          ${group.items.map(item => `
            <article class="extras-item">
              <div>
                <p class="extras-item-name">${escapeHtml(item.name)}</p>
              </div>
              <div class="extras-item-actions">
                <span class="extras-price">${formatMoney(item.price)}</span>
                ${renderActionControl(item.id, item.name)}
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function refreshAllLists() {
    renderMenuSections();
    renderExtrasGrid();
  }

  // Carrito
  function addToCart(itemId, { qty = 1, optionLabel = '', priceDelta = 0, note = '' } = {}) {
    const item = getItemById(itemId);
    if (!item) return;

    const unitPrice = item.price + priceDelta;
    const cleanNote = note.trim();
    const key = `${item.id}|${optionLabel}|${cleanNote}`;
    const existing = state.cart.find(entry => entry.key === key);
    const kind = item.category === 'caldos'
      ? 'caldo'
      : item.category === 'rapidas'
        ? 'rapida'
        : 'extra';

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: item.id,
        name: item.name,
        monogram: item.monogram || item.name.slice(0, 2).toUpperCase(),
        kind,
        unitPrice,
        qty,
        optionLabel,
        note: cleanNote
      });
    }

    state.lastOrder = null;
    saveState();
    updateCartUI(true);
    refreshAllLists();
    showToast(`Agregado: ${item.name}`);
  }

  function getQuickSelectionPayload(itemId) {
    const item = MENU_ITEMS.find(m => m.id === itemId);
    const firstGroup = item?.options?.[0];
    const hasPriceChoices = Boolean(firstGroup && firstGroup.choices.length > 1 && firstGroup.choices.some(c => c.priceDelta !== 0));
    if (!hasPriceChoices) return {};
    const ch = getSelectedChoice(item);
    return {
      optionLabel: ch.name,
      priceDelta: ch.priceDelta || 0
    };
  }

  function adjustDishQuick(itemId, delta) {
    const payload = getQuickSelectionPayload(itemId);
    const targetOption = payload.optionLabel ?? null;

    let realIndex = -1;
    for (let i = state.cart.length - 1; i >= 0; i -= 1) {
      const entry = state.cart[i];
      if (entry.id === itemId && (targetOption === null || entry.optionLabel === targetOption)) {
        realIndex = i;
        break;
      }
    }

    if (realIndex === -1) {
      if (delta > 0) addToCart(itemId, payload);
      return;
    }
    state.cart[realIndex].qty += delta;
    if (state.cart[realIndex].qty <= 0) {
      state.cart.splice(realIndex, 1);
    }
    saveState();
    updateCartUI(delta > 0);
    refreshAllLists();
  }

  function updateCartEntryQty(key, delta) {
    const idx = state.cart.findIndex(entry => entry.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    updateCartUI(false);
    refreshAllLists();
  }

  function removeCartEntry(key) {
    state.cart = state.cart.filter(entry => entry.key !== key);
    saveState();
    updateCartUI(false);
    refreshAllLists();
  }

  function syncPeriodTabs() {
    if (!els.periodTabs) return;
    els.periodTabs.querySelectorAll('[data-period]').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.period === state.period));
    });
  }

  function updateServiceLabels() {
    if (state.serviceMode === 'llevar') {
      els.modeLabel.textContent = 'Para llevar';
      els.drawerServiceLabel.textContent = 'Menú de Cenas · Para llevar';
    } else if (state.serviceMode === 'domicilio') {
      els.modeLabel.textContent = 'Domicilio';
      els.drawerServiceLabel.textContent = state.address
        ? `Menú de Cenas · Domicilio: ${state.address}`
        : `Menú de Cenas · Domicilio (${formatMoney(DELIVERY_FEE)})`;
    } else {
      els.modeLabel.textContent = `Mesa ${state.tableNumber}`;
      els.drawerServiceLabel.textContent = `Menú de Cenas · Mesa ${state.tableNumber}`;
    }
  }

  function updateCartUI(animateBadge = false) {
    const { count, subtotal, delivery, tip, total } = getTotals();

    els.cartCount.textContent = String(count);
    els.openCartBtn.setAttribute(
      'aria-label',
      count === 1 ? 'Abrir mi pedido, 1 producto' : `Abrir mi pedido, ${count} productos`
    );

    if (animateBadge) {
      els.cartCount.classList.remove('bump');
      void els.cartCount.offsetWidth;
      els.cartCount.classList.add('bump');
    }

    els.mobileCartBar.hidden = count === 0;
    els.mobileCartCount.textContent = String(count);
    els.mobileCartTotal.textContent = formatMoney(total);

    if (state.lastOrder && state.cart.length === 0) {
      els.cartFooter.hidden = true;
      els.cartBody.innerHTML = `
        <div class="order-confirmation">
          <div class="confirm-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </div>
          <h3 class="modal-title" style="font-size:1.68rem;">¡Tu pedido está listo para enviar!</h3>
          <p class="confirm-code">Orden #${escapeHtml(state.lastOrder.code)}</p>
          <p style="color:var(--ink-secondary);font-size:0.9rem;margin:0 0 8px;">
            ${escapeHtml(state.lastOrder.serviceText)} · Total: <strong>${formatMoney(state.lastOrder.total)}</strong>
          </p>
          <p style="color:var(--ink-muted);font-size:0.84rem;margin:0 0 20px;">
            Para que nos llegue la notificación, pulsa <strong>Enviar por WhatsApp</strong> (${RESTAURANT_PHONE_DISPLAY}) y oprime Enviar en el chat.
          </p>
          <div class="confirm-actions">
            <a href="${escapeHtml(state.lastOrder.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">
              Enviar pedido por WhatsApp
            </a>
            <button type="button" class="btn btn-outline btn-full" id="copyOrderBtn">Copiar texto del pedido</button>
            <button type="button" class="btn btn-secondary btn-full" id="newOrderBtn">Seguir viendo la carta</button>
          </div>
        </div>
      `;
      const copyBtn = document.getElementById('copyOrderBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard?.writeText(state.lastOrder.message).then(
            () => showToast('Pedido copiado al portapapeles'),
            () => showToast('No se pudo copiar automáticamente')
          );
        });
      }
      const btn = document.getElementById('newOrderBtn');
      if (btn) {
        btn.addEventListener('click', () => {
          state.lastOrder = null;
          closeCart();
        });
      }
      return;
    }

    if (state.cart.length === 0) {
      els.cartFooter.hidden = true;
      els.cartBody.innerHTML = `
        <div class="cart-empty">
          <p style="font-weight:700;color:var(--ink);margin:0 0 6px;">Tu pedido está vacío</p>
          <p style="font-size:0.88rem;margin:0 0 20px;">Elige tus caldos o comidas rápidas favoritas para comenzar.</p>
          <button type="button" class="btn btn-secondary" id="emptyExploreBtn">Ver el menú</button>
        </div>
      `;
      const btn = document.getElementById('emptyExploreBtn');
      if (btn) btn.addEventListener('click', closeCart);
      return;
    }

    els.cartBody.innerHTML = state.cart.map(entry => {
      const extras = [];
      if (entry.optionLabel) extras.push(escapeHtml(entry.optionLabel));
      if (entry.note) extras.push(`Nota: "${escapeHtml(entry.note)}"`);
      const badgeCls = entry.kind === 'caldo'
        ? 'cart-badge-caldo'
        : entry.kind === 'rapida'
          ? 'cart-badge-rapida'
          : 'cart-badge-extra';

      return `
        <div class="cart-item">
          <div class="cart-item-badge ${badgeCls}" aria-hidden="true">${escapeHtml(entry.monogram)}</div>
          <div>
            <div class="cart-item-row">
              <span class="cart-item-name">${escapeHtml(entry.name)}</span>
              <span class="cart-item-price">${formatMoney(entry.unitPrice * entry.qty)}</span>
            </div>
            ${extras.length ? `<div class="cart-item-extra">${extras.join(' · ')}</div>` : ''}
            <div class="cart-item-actions">
              <div class="stepper" role="group" aria-label="Cantidad de ${escapeHtml(entry.name)}">
                <button type="button" class="stepper-btn" data-cart-dec="${escapeHtml(entry.key)}" aria-label="Quitar uno">−</button>
                <span class="stepper-qty">${entry.qty}</span>
                <button type="button" class="stepper-btn" data-cart-inc="${escapeHtml(entry.key)}" aria-label="Agregar uno">+</button>
              </div>
              <button type="button" class="remove-link" data-cart-remove="${escapeHtml(entry.key)}">Eliminar</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    els.cartFooter.hidden = false;
    els.cartFooter.innerHTML = `
      <div class="tip-row">
        <span class="tip-label">Propina voluntaria</span>
        <div class="tip-options" role="group" aria-label="Propina voluntaria">
          ${[0, 5, 10].map(pct => `
            <button type="button" class="tip-btn" data-tip="${pct}" aria-pressed="${state.tipPercent === pct}">
              ${pct === 0 ? 'Sin' : `${pct}%`}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="summary-lines">
        <div class="summary-line">
          <span>Subtotal</span>
          <span>${formatMoney(subtotal)}</span>
        </div>
        ${delivery > 0 ? `
          <div class="summary-line">
            <span>Domicilio</span>
            <span>${formatMoney(delivery)}</span>
          </div>
        ` : ''}
        ${tip > 0 ? `
          <div class="summary-line">
            <span>Propina (${state.tipPercent}%)</span>
            <span>${formatMoney(tip)}</span>
          </div>
        ` : ''}
        <div class="summary-line summary-total">
          <span>Total a pagar</span>
          <span>${formatMoney(total)}</span>
        </div>
      </div>

      <button type="button" class="btn btn-whatsapp btn-full" id="confirmOrderBtn">
        Enviar pedido por WhatsApp · ${formatMoney(total)}
      </button>
    `;
  }

  // Modal de personalización de plato
  function openDishModal(dishId) {
    const item = MENU_ITEMS.find(m => m.id === dishId);
    if (!item) return;

    lastFocusedEl = document.activeElement;
    const optionGroups = item.options || [];
    const selected = optionGroups.map((g, gIdx) => {
      if (gIdx === 0) return g.choices[getSelectedChoiceIndex(item)] || g.choices[0];
      return g.choices[0];
    });
    let modalQty = 1;

    const renderModal = () => {
      const deltaSum = selected.reduce((sum, ch) => sum + (ch?.priceDelta || 0), 0);
      const unitPrice = item.price + deltaSum;
      const totalPrice = unitPrice * modalQty;
      const artClass = item.category === 'caldos' ? 'art-caldo' : 'art-rapida';

      els.dishModalBody.innerHTML = `
        <div class="dish-modal-hero ${artClass}">
          <span class="art-icon-wrap">${ICONS[item.icon] || ICONS.bowl}</span>
          <div>
            <h2 id="modalDishTitle" class="modal-title">${escapeHtml(item.name)}</h2>
            <div style="display:flex;align-items:center;gap:12px;margin-top:6px;">
              <span class="modal-price">${formatMoney(unitPrice)}</span>
              <span class="modal-prep">Listo en ${escapeHtml(item.prepTime)}</span>
            </div>
          </div>
        </div>

        <div class="dish-modal-info">
          ${optionGroups.map((group, gIdx) => `
            <div class="option-group">
              <span class="option-label">${escapeHtml(group.label)}</span>
              <div class="option-pills" role="group" aria-label="${escapeHtml(group.label)}">
                ${group.choices.map((ch, cIdx) => {
                  const pNote = ch.priceDelta > 0 ? ` (+${formatMoney(ch.priceDelta)})` : '';
                  return `
                    <button
                      type="button"
                      class="option-pill"
                      data-group="${gIdx}"
                      data-choice="${cIdx}"
                      aria-pressed="${selected[gIdx].name === ch.name}"
                    >${escapeHtml(ch.name)}${pNote}</button>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}

          <div class="option-group">
            <label for="kitchenNoteInput" class="option-label">Notas para cocina (opcional)</label>
            <textarea id="kitchenNoteInput" class="notes-input" placeholder="Ej. Sin cebolla, bastante cilantro, salsas aparte, bien caliente…"></textarea>
          </div>

          <div class="modal-cta-row">
            <div class="stepper" role="group" aria-label="Cantidad">
              <button type="button" class="stepper-btn" id="modalDecBtn" aria-label="Quitar uno">−</button>
              <span class="stepper-qty" id="modalQtyLabel">${modalQty}</span>
              <button type="button" class="stepper-btn" id="modalIncBtn" aria-label="Agregar uno">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="modalAddBtn">
              Agregar · ${formatMoney(totalPrice)}
            </button>
          </div>
        </div>
      `;

      els.dishModalBody.querySelectorAll('[data-group]').forEach(btn => {
        btn.addEventListener('click', () => {
          const noteDraft = document.getElementById('kitchenNoteInput')?.value || '';
          const gIdx = Number(btn.dataset.group);
          const cIdx = Number(btn.dataset.choice);
          selected[gIdx] = optionGroups[gIdx].choices[cIdx];
          renderModal();
          const noteEl = document.getElementById('kitchenNoteInput');
          if (noteEl) noteEl.value = noteDraft;
        });
      });

      document.getElementById('modalDecBtn').addEventListener('click', () => {
        if (modalQty > 1) {
          modalQty -= 1;
          document.getElementById('modalQtyLabel').textContent = String(modalQty);
          document.getElementById('modalAddBtn').textContent = `Agregar · ${formatMoney(unitPrice * modalQty)}`;
        }
      });

      document.getElementById('modalIncBtn').addEventListener('click', () => {
        modalQty += 1;
        document.getElementById('modalQtyLabel').textContent = String(modalQty);
        document.getElementById('modalAddBtn').textContent = `Agregar · ${formatMoney(unitPrice * modalQty)}`;
      });

      document.getElementById('modalAddBtn').addEventListener('click', () => {
        const note = document.getElementById('kitchenNoteInput')?.value || '';
        const optionLabel = selected.map(ch => ch.name).join(' · ');
        addToCart(item.id, {
          qty: modalQty,
          optionLabel,
          priceDelta: deltaSum,
          note
        });
        closeDishModal();
      });
    };

    renderModal();
    els.dishModal.hidden = false;
    document.body.classList.add('modal-open');
    els.closeDishModalBtn.focus();
  }

  function closeDishModal() {
    els.dishModal.hidden = true;
    if (els.cartDrawer.hidden && els.modeModal.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  // Selector de mesa / llevar / domicilio
  function initTableSelect() {
    const options = [];
    for (let i = 1; i <= TOTAL_TABLES; i += 1) {
      const val = String(i).padStart(2, '0');
      options.push(`<option value="${val}">Mesa ${val}</option>`);
    }
    els.tableSelect.innerHTML = options.join('');
    els.tableSelect.value = state.tableNumber;
  }

  let draftMode = state.serviceMode;

  function openModeModal() {
    lastFocusedEl = document.activeElement;
    draftMode = state.serviceMode;
    els.tableSelect.value = state.tableNumber;
    els.addressInput.value = state.address;
    syncModeModalUI();
    els.modeModal.hidden = false;
    document.body.classList.add('modal-open');
    els.closeModeModalBtn.focus();
  }

  function syncModeModalUI() {
    els.modeModal.querySelectorAll('.mode-option').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.mode === draftMode));
    });
    els.tablePickerWrap.hidden = draftMode !== 'mesa';
    els.addressWrap.hidden = draftMode !== 'domicilio';
  }

  function closeModeModal() {
    els.modeModal.hidden = true;
    if (els.dishModal.hidden && els.cartDrawer.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  function openCart() {
    lastFocusedEl = document.activeElement;
    updateCartUI(false);
    els.cartBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
    els.openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
    els.closeCartBtn.focus();
  }

  function closeCart() {
    els.cartBackdrop.hidden = true;
    els.cartDrawer.hidden = true;
    els.openCartBtn.setAttribute('aria-expanded', 'false');
    if (els.dishModal.hidden && els.modeModal.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  function buildWhatsAppMessage(code, serviceText, totals) {
    const lines = [
      `*NUEVO PEDIDO — Cafetería y Restaurante El Dicho*`,
      `Orden: #${code}`,
      `Servicio: ${serviceText}`,
      ``,
      `*Detalle:*`
    ];

    state.cart.forEach(entry => {
      const detail = entry.optionLabel ? ` (${entry.optionLabel})` : '';
      lines.push(`• ${entry.qty}x ${entry.name}${detail} — ${formatMoney(entry.unitPrice * entry.qty)}`);
      if (entry.note) {
        lines.push(`  Nota: ${entry.note}`);
      }
    });

    lines.push('');
    lines.push(`Subtotal: ${formatMoney(totals.subtotal)}`);
    if (totals.delivery > 0) lines.push(`Domicilio: ${formatMoney(totals.delivery)}`);
    if (totals.tip > 0) lines.push(`Propina (${state.tipPercent}%): ${formatMoney(totals.tip)}`);
    lines.push(`*TOTAL: ${formatMoney(totals.total)}*`);

    return lines.join('\n');
  }

  function confirmOrder() {
    const totals = getTotals();
    const code = `ED-${Math.floor(1000 + Math.random() * 9000)}`;
    const serviceText = state.serviceMode === 'domicilio'
      ? `Domicilio${state.address ? ` (${state.address})` : ''}`
      : state.serviceMode === 'llevar'
        ? 'Para llevar'
        : `Mesa ${state.tableNumber}`;
    const eta = state.serviceMode === 'domicilio' ? '25–35 minutos' : '12–20 minutos';
    const message = buildWhatsAppMessage(code, serviceText, totals);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    state.lastOrder = { code, total: totals.total, serviceText, eta, message, whatsappUrl };
    state.cart = [];
    saveState();
    updateCartUI(false);
    refreshAllLists();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    showToast(`¡Orden #${code} lista! Envía el mensaje en WhatsApp.`);
  }

  function handleQuickActions(e) {
    const variantBtn = e.target.closest('[data-select-variant]');
    if (variantBtn) {
      const dishId = variantBtn.dataset.selectVariant;
      const idx = Number(variantBtn.dataset.variantIdx);
      selectedVariantByDish[dishId] = idx;
      renderMenuSections();
      return;
    }
    const openBtn = e.target.closest('[data-open-dish]');
    if (openBtn) {
      openDishModal(openBtn.dataset.openDish);
      return;
    }
    const addBtn = e.target.closest('[data-quick-add]');
    if (addBtn) {
      const id = addBtn.dataset.quickAdd;
      addToCart(id, getQuickSelectionPayload(id));
      return;
    }
    const incBtn = e.target.closest('[data-quick-inc]');
    if (incBtn) {
      adjustDishQuick(incBtn.dataset.quickInc, 1);
      return;
    }
    const decBtn = e.target.closest('[data-quick-dec]');
    if (decBtn) {
      adjustDishQuick(decBtn.dataset.quickDec, -1);
    }
  }

  function bindEvents() {
    window.addEventListener('scroll', () => {
      els.header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    if (els.periodTabs) {
      els.periodTabs.addEventListener('click', e => {
        const btn = e.target.closest('[data-period]');
        if (!btn) return;
        state.period = btn.dataset.period;
        syncPeriodTabs();
        renderMenuSections();
      });
    }

    els.categoryTabs.addEventListener('click', e => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      renderCategoryTabs();
      renderMenuSections();
    });

    els.tagChips.addEventListener('click', e => {
      const btn = e.target.closest('[data-tag]');
      if (!btn) return;
      const t = btn.dataset.tag;
      state.tags = state.tags.includes(t)
        ? state.tags.filter(x => x !== t)
        : [...state.tags, t];
      renderTagChips();
      renderMenuSections();
    });

    els.sortSelect.addEventListener('change', () => {
      state.sort = els.sortSelect.value;
      renderMenuSections();
    });

    els.searchToggleBtn.addEventListener('click', () => {
      const isHidden = els.searchBarWrap.hidden;
      els.searchBarWrap.hidden = !isHidden;
      els.searchToggleBtn.setAttribute('aria-expanded', String(isHidden));
      if (isHidden) els.searchInput.focus();
    });

    els.searchInput.addEventListener('input', () => {
      state.search = els.searchInput.value;
      els.searchClearBtn.hidden = state.search.length === 0;
      renderMenuSections();
    });

    els.searchClearBtn.addEventListener('click', () => {
      state.search = '';
      els.searchInput.value = '';
      els.searchClearBtn.hidden = true;
      els.searchInput.focus();
      renderMenuSections();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.category = 'todos';
      state.tags = [];
      state.search = '';
      state.sort = 'featured';
      els.searchInput.value = '';
      els.searchClearBtn.hidden = true;
      els.sortSelect.value = 'featured';
      renderCategoryTabs();
      renderTagChips();
      renderMenuSections();
    });

    els.menuSections.addEventListener('click', handleQuickActions);
    els.extrasGrid.addEventListener('click', handleQuickActions);

    els.addComboBtn.addEventListener('click', () => openDishModal('pikadas'));

    els.openCartBtn.addEventListener('click', openCart);
    els.mobileCartBar.addEventListener('click', openCart);
    els.closeCartBtn.addEventListener('click', closeCart);
    els.cartBackdrop.addEventListener('click', closeCart);

    els.cartBody.addEventListener('click', e => {
      const incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) return updateCartEntryQty(incBtn.dataset.cartInc, 1);
      const decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) return updateCartEntryQty(decBtn.dataset.cartDec, -1);
      const remBtn = e.target.closest('[data-cart-remove]');
      if (remBtn) return removeCartEntry(remBtn.dataset.cartRemove);
    });

    els.cartFooter.addEventListener('click', e => {
      const tipBtn = e.target.closest('[data-tip]');
      if (tipBtn) {
        state.tipPercent = Number(tipBtn.dataset.tip);
        saveState();
        updateCartUI(false);
        return;
      }
      if (e.target.closest('#confirmOrderBtn')) confirmOrder();
    });

    els.closeDishModalBtn.addEventListener('click', closeDishModal);
    els.dishModal.addEventListener('click', e => {
      if (e.target === els.dishModal) closeDishModal();
    });

    els.modeTrigger.addEventListener('click', openModeModal);
    els.closeModeModalBtn.addEventListener('click', closeModeModal);
    els.modeModal.addEventListener('click', e => {
      if (e.target === els.modeModal) closeModeModal();
    });

    els.modeModal.querySelectorAll('.mode-option').forEach(btn => {
      btn.addEventListener('click', () => {
        draftMode = btn.dataset.mode;
        syncModeModalUI();
      });
    });

    els.saveModeBtn.addEventListener('click', () => {
      state.serviceMode = draftMode;
      state.tableNumber = els.tableSelect.value;
      state.address = els.addressInput.value.trim();
      saveState();
      updateServiceLabels();
      updateCartUI(false);
      closeModeModal();
      showToast(
        state.serviceMode === 'domicilio'
          ? 'Modalidad: Domicilio'
          : state.serviceMode === 'llevar'
            ? 'Modalidad: Para llevar'
            : `Servicio actualizado: Mesa ${state.tableNumber}`
      );
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!els.dishModal.hidden) closeDishModal();
        else if (!els.modeModal.hidden) closeModeModal();
        else if (!els.cartDrawer.hidden) closeCart();
        else if (!els.searchBarWrap.hidden) {
          els.searchBarWrap.hidden = true;
          els.searchToggleBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  function init() {
    initTableSelect();
    syncPeriodTabs();
    updateServiceLabels();
    renderCategoryTabs();
    renderTagChips();
    refreshAllLists();
    updateCartUI(false);
    bindEvents();
  }

  init();
})();
