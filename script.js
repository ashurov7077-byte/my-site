// ═══ Language Switcher ═══
const translations = {
  en: {
    navHome: 'Home', navServices: 'Services', navPricing: 'Pricing',
    navReviews: 'Reviews', navContacts: 'Contacts', navCta: 'Book Now',
    heroBadge: 'Available 7 days a week',
    heroTitle: 'Cleaning Services<br>in <em>South West London</em>',
    heroDesc: 'Cleanliness and order — without the hassle. Welcome to BeeCleaning, a professional cleaning company. We\'ll take care of your home, flat, or office — giving you more time to live, relax, and enjoy.',
    heroBtn1: 'Book a Cleaning', heroBtn2: 'Our Services',
    b1: 'Experienced & trusted cleaners', b2: 'Flexible schedules', b3: 'Eco-friendly products', b4: 'Transparent pricing', b5: 'Quality guaranteed',
    areasLabel: 'WE SERVE', areasText: 'Esher · Surbiton · Chessington · Epsom · Hampton · Ewell · Sutton · Horton Court · New Malden · Worcester Park',
    svcLabel: 'SERVICES', svcTitle: 'What We Offer', svcDesc: 'A full range of professional cleaning services for homes, apartments, and businesses.',
    tabHome: 'Home & Apartment', tabOffice: 'Office & Business',
    h1t: 'Regular Cleaning', h1d: 'Maintaining cleanliness in the home according to a convenient schedule.',
    h2t: 'Deep Cleaning', h2d: 'Thorough cleaning of all rooms, hard-to-reach places, and surfaces.',
    h3t: 'End of Tenancy', h3d: 'Bringing the property to perfect condition for renting out or moving in.',
    h4t: 'After Builders', h4d: 'Thorough removal of construction dust and renovation residues.',
    h5t: 'Window Cleaning', h5d: 'Crystal-clear windows inside and outside (ground floors).',
    h6t: 'Carpet & Furniture', h6d: 'Professional carpet and upholstery cleaning.',
    h7t: 'Laundry & Ironing', h7d: 'Assistance with linen and clothing (on request).',
    h8t: 'Balcony & Garage', h8d: 'Keeping order not only inside the home but also outside.',
    o1t: 'Regular Office Cleaning', o1d: 'Scheduled office cleaning according to agreement.',
    o2t: 'Shops & Restaurants', o2d: 'Cleaning of shops, restaurants, and cafes.',
    o3t: 'After Party', o3d: 'Fast and efficient clean-up after celebrations or gatherings.',
    prcLabel: 'PRICING', prcTitle: 'Transparent Pricing', prcDesc: 'Fair and competitive rates. Contact us for a free, no-obligation quote.',
    p1t: 'Regular Cleaning', p1p: '£15', p1u: '/hour',
    p1f1: 'Weekly or fortnightly visits', p1f2: 'All cleaning products included', p1f3: 'Same trusted cleaner', p1f4: 'Flexible scheduling',
    p2t: 'Deep Cleaning', p2p: '£20', p2u: '/hour',
    p2f1: 'Thorough top-to-bottom clean', p2f2: 'Inside appliances & cabinets', p2f3: 'Hard-to-reach areas', p2f4: 'Professional equipment',
    p3t: 'End of Tenancy', p3p: 'From £180', p3u: '',
    p3f1: 'Full property clean', p3f2: 'Deposit-back guarantee', p3f3: 'Oven & fridge included', p3f4: 'Window cleaning included',
    popular: 'Popular',
    bkLabel: 'BOOKING', bkTitle: 'Book Your Cleaning', bkDesc: 'Fill out the form and we\'ll get back to you shortly.',
    fName: 'Full Name', fPhone: 'Phone Number', fEmail: 'Email', fAddress: 'Cleaning Address',
    fProperty: 'Type of Property', fpFlat: 'Flat / Apartment', fpHouse: 'House', fpOffice: 'Office', fpComm: 'Commercial', fpOther: 'Other',
    fCleaning: 'Type of Cleaning', fcDeep: 'Deep Cleaning', fcReg: 'Regular', fcBuilders: 'After Builders', fcTenancy: 'End of Tenancy', fcOther: 'Other',
    fDate: 'Preferred Date', fTime: 'Preferred Time', fNotes: 'Additional Notes',
    fPay: 'Payment Method', fpayCash: 'Cash', fpayCard: 'Bank Card',
    fSubmit: '📤 Submit Request',
    revLabel: 'REVIEWS', revTitle: 'What Our Clients Say', revDesc: 'We value every client and strive to exceed expectations.',
    r1t: '"I booked a post-renovation cleaning. The team arrived on time, cleaned every dusty corner and even did the windows. I\'m very happy with the result!"',
    r1a: '— Michael P.', r1l: 'Kingston',
    r2t: '"Fantastic job! The team cleaned our office in just three hours — everything\'s sparkling. They were careful, efficient, and very friendly. Highly recommend!"',
    r2a: '— Amanda S.', r2l: 'Esher',
    r3t: '"We ordered an End of Tenancy Cleaning before moving out. Everything was spotless — even the letting agency was impressed. Thank you so much!"',
    r3a: '— Peter K.', r3l: 'Surbiton',
    ctLabel: 'CONTACTS', ctTitle: 'Get in Touch', ctDesc: 'Have questions or want to book a cleaning? We\'ll be happy to help!',
    ctPhone: 'Phone', ctWa: 'WhatsApp', ctEmail: 'Email', ctAddr: 'Address',
    ctAddrVal: 'South West London, Surrey',
    ctLangTitle: '🌐 We speak your language', ctLangText: 'We speak English, Ukrainian, and Russian — communication is always easy and comfortable.',
    ftDesc: 'Professional cleaning company in South West London. Quality, trust, and comfort.',
    ftNav: 'Navigation', ftSvc: 'Services', ftCopy: '© 2026 BeeCleaning. All rights reserved.'
  },
  ru: {
    navHome: 'Главная', navServices: 'Услуги', navPricing: 'Цены',
    navReviews: 'Отзывы', navContacts: 'Контакты', navCta: 'Заказать',
    heroBadge: 'Работаем 7 дней в неделю',
    heroTitle: 'Клининговые услуги<br>в <em>Юго-Западном Лондоне</em>',
    heroDesc: 'Чистота и порядок — без лишних хлопот. Добро пожаловать в BeeCleaning — профессиональную клининговую компанию. Мы позаботимся о вашем доме, квартире или офисе.',
    heroBtn1: 'Заказать уборку', heroBtn2: 'Наши услуги',
    b1: 'Опытные и проверенные клинеры', b2: 'Удобное время уборки', b3: 'Экологичные средства', b4: 'Прозрачные цены', b5: 'Гарантия качества',
    areasLabel: 'МЫ РАБОТАЕМ', areasText: 'Эшер · Сурбитон · Чессингтон · Эпсом · Хэмптон · Юэлл · Саттон · Хортон-Корт · Нью-Молден · Вустер-Парк',
    svcLabel: 'УСЛУГИ', svcTitle: 'Что мы предлагаем', svcDesc: 'Полный спектр профессиональных клининговых услуг для домов, квартир и бизнеса.',
    tabHome: 'Дом и квартира', tabOffice: 'Офис и бизнес',
    h1t: 'Регулярная уборка', h1d: 'Поддерживающая чистота в доме по удобному графику.',
    h2t: 'Генеральная уборка', h2d: 'Тщательная уборка всех комнат, труднодоступных мест и поверхностей.',
    h3t: 'После аренды', h3d: 'Приведение жилья в идеальное состояние для сдачи или въезда.',
    h4t: 'После ремонта', h4d: 'Удаление строительной пыли и следов ремонта.',
    h5t: 'Мытьё окон', h5d: 'Кристально чистые окна внутри и снаружи (первые этажи).',
    h6t: 'Ковры и мебель', h6d: 'Профессиональная чистка ковров и мягкой мебели.',
    h7t: 'Стирка и глажка', h7d: 'Помощь с бельём и одеждой (по запросу).',
    h8t: 'Балконы и гаражи', h8d: 'Порядок не только в доме, но и снаружи.',
    o1t: 'Регулярная уборка офисов', o1d: 'Уборка по договорённости.',
    o2t: 'Магазины и рестораны', o2d: 'Уборка магазинов, ресторанов и кафе.',
    o3t: 'После мероприятий', o3d: 'Быстрое восстановление порядка после праздников.',
    prcLabel: 'ЦЕНЫ', prcTitle: 'Прозрачные цены', prcDesc: 'Честные и конкурентные тарифы. Свяжитесь с нами для бесплатной оценки.',
    p1t: 'Регулярная уборка', p1p: '£15', p1u: '/час',
    p1f1: 'Еженедельные визиты', p1f2: 'Все средства включены', p1f3: 'Один проверенный клинер', p1f4: 'Гибкий график',
    p2t: 'Генеральная уборка', p2p: '£20', p2u: '/час',
    p2f1: 'Тщательная уборка от и до', p2f2: 'Внутри техники и шкафов', p2f3: 'Труднодоступные места', p2f4: 'Проф. оборудование',
    p3t: 'После аренды', p3p: 'От £180', p3u: '',
    p3f1: 'Полная уборка помещения', p3f2: 'Гарантия возврата депозита', p3f3: 'Духовка и холодильник', p3f4: 'Мытьё окон включено',
    popular: 'Популярно',
    bkLabel: 'ЗАЯВКА', bkTitle: 'Заказать уборку', bkDesc: 'Заполните форму и мы свяжемся с вами в ближайшее время.',
    fName: 'ФИО', fPhone: 'Телефон', fEmail: 'Email', fAddress: 'Адрес уборки',
    fProperty: 'Тип помещения', fpFlat: 'Квартира', fpHouse: 'Частный дом', fpOffice: 'Офис', fpComm: 'Коммерческое', fpOther: 'Другое',
    fCleaning: 'Вид уборки', fcDeep: 'Генеральная', fcReg: 'Поддерживающая', fcBuilders: 'После ремонта', fcTenancy: 'После аренды', fcOther: 'Другое',
    fDate: 'Дата', fTime: 'Время', fNotes: 'Дополнительные пожелания',
    fPay: 'Способ оплаты', fpayCash: 'Наличными', fpayCard: 'Картой',
    fSubmit: '📤 Отправить заявку',
    revLabel: 'ОТЗЫВЫ', revTitle: 'Что говорят наши клиенты', revDesc: 'Мы ценим каждого клиента и стремимся превзойти ожидания.',
    r1t: '«Заказывал уборку после ремонта. Команда приехала вовремя, убрали каждый уголок и даже помыли окна. Очень доволен результатом!»',
    r1a: '— Майкл П.', r1l: 'Кингстон',
    r2t: '«Отличная работа! Команда убрала наш офис за три часа — всё блестит. Аккуратные, эффективные и очень дружелюбные. Рекомендую!»',
    r2a: '— Аманда С.', r2l: 'Эшер',
    r3t: '«Заказали End of Tenancy уборку перед выездом. Всё идеально — даже агентство впечатлилось. Большое спасибо!»',
    r3a: '— Питер К.', r3l: 'Сурбитон',
    ctLabel: 'КОНТАКТЫ', ctTitle: 'Свяжитесь с нами', ctDesc: 'Есть вопросы или хотите заказать уборку? Мы будем рады помочь!',
    ctPhone: 'Телефон', ctWa: 'WhatsApp', ctEmail: 'Email', ctAddr: 'Адрес',
    ctAddrVal: 'Юго-Западный Лондон, Суррей',
    ctLangTitle: '🌐 Мы говорим на вашем языке', ctLangText: 'Мы говорим на английском, украинском и русском языках — общение всегда просто и комфортно.',
    ftDesc: 'Профессиональная клининговая компания в Юго-Западном Лондоне. Качество, доверие, уют.',
    ftNav: 'Навигация', ftSvc: 'Услуги', ftCopy: '© 2026 BeeCleaning. Все права защищены.'
  }
};

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else if (el.tagName === 'OPTION') {
        el.textContent = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.documentElement.lang = lang;
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// ═══ Nav scroll ═══
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));

// ═══ Mobile menu ═══
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger?.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { mobileMenu.classList.remove('active'); document.body.style.overflow = ''; });
});

// ═══ Tabs ═══
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab)?.classList.add('active');
  });
});

// ═══ Scroll reveal ═══
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ═══ Smooth scroll ═══
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  });
});

// ═══ Form submit ═══
document.getElementById('bookingForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const msg = currentLang === 'ru'
    ? 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.'
    : 'Thank you! Your request has been submitted. We\'ll get back to you shortly.';
  alert(msg);
  e.target.reset();
});
