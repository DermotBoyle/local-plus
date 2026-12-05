// LOCAL+ translations. English lives in the HTML; this file holds Spanish and Catalan.
// Mark text with data-i18n="key" (innerHTML is swapped) and attributes with
// data-i18n-attr="attr:key;attr2:key2". Missing keys fall back to English.
(function () {
  const LANGS = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'ca', name: 'Català' },
  ];

  const T = {
    es: {
      // shared
      home_label: 'Inicio de Local+',
      nav_label: 'Principal',
      menu_label: 'Menú',
      lang_label: 'Idioma',
      nav_box: 'La caja',
      nav_how: 'Cómo funciona',
      nav_tours: 'Rutas de compra',
      nav_tours_new: 'Rutas de compra <span class="new">Nuevo</span>',
      email_ph: 'tu@email.com',
      img_still: 'Bodegón de productos',
      img_homeware: 'Objetos de casa apilados',
      img_bottles: 'Botellas y tarros',
      img_mugs: 'Tazas',
      img_stools: 'Tres taburetes',
      img_basket: 'Bodegón con cesta de mercado',
      foot_reach: 'Escríbenos con cualquier pregunta o sugerencia.',
      foot_studio: 'Estudio Local+',
      foot_dir: 'Cómo llegar',
      foot_contact: 'Tel.: your number<br>Email: hello@yourdomain.com<br>Redes: @yourhandle',
      foot_huge: '¡Nos vemos allí!',

      // index
      index_title: 'LOCAL+ · Productos locales por menos, Barcelona',
      index_desc: 'Una caja al mes con cosas hechas a un paseo de tu casa en Barcelona, por menos de lo que cobra el súper. Y rutas de compra por los mejores puestos del barrio.',
      head_cta_box: 'Crear mi caja',
      hero_h1: 'Pruébame.<br>Local+',
      hero_lede: 'Una caja al mes con cosas buenas hechas a un paseo de tu casa, por menos de lo que cobra el súper. Y luego te enseñamos dónde conseguir más.',
      hero_cta: 'Crear mi primera caja',
      hero_link: 'Mira qué lleva <span aria-hidden="true">↓</span>',
      micro_free: 'Apuntarse es gratis',
      micro_nopay: 'Sin pagar nada ahora',
      micro_cancel: 'Pausa o cancela cuando quieras',
      tag_batch: 'lote pequeño · 70 g',
      join_h2: 'Todo va<br>de ti.',
      join_sub: 'Unos toques rápidos y montamos tu primera caja a tu medida.',
      q_freq: '¿Cada cuánto compras en tiendas del barrio?<small>(1 – Casi nunca · 5 – Cada semana)</small>',
      q_box: '¿Con qué llenamos tu caja?',
      chk_food: 'Comida y bebida',
      chk_home: 'Casa y cuidado personal',
      chk_gifts: 'Regalos y pequeñas creaciones',
      q_question: '¿Alguna pregunta para nuestro equipo? ¡Cuéntanos!',
      q_email: '¿Dónde te enviamos los detalles de tu caja?',
      join_submit: 'Guardar mi plaza',
      join_fine: 'Gratis. Sin pagar nada ahora. Solo te escribiremos sobre tu caja.',
      join_done_label: 'Registro completado',
      join_done_h: 'Ya estás dentro.',
      join_done_p: 'Te escribiremos antes de que salga tu primera caja.',
      join_done_tour: 'Reservar una ruta <span aria-hidden="true">→</span>',
      join_done_edit: 'Cambiar mis respuestas',
      toast_join: '¡Enviado! Tu plaza está guardada. Revisa tu correo.',
      box_h2: 'En cada caja',
      box_p: 'Elegido a mano cada mes por gente que compra en este barrio cada semana.',
      c1_h: 'Hecho cerca',
      c1_p: 'Por gente a la que puedes ir a conocer.',
      c2_h: 'Hecho para durar',
      c2_p: 'Cosas que no tendrás que cambiar el mes que viene.',
      c3_h: 'Precios para el día a día',
      c3_p: 'Menos que en la tienda, porque no hay intermediarios.',
      how_h2: 'Qué te<br>espera',
      how_intro: 'Una caja al mes. Así funciona:',
      e1_t: 'Cuéntanos qué te gusta',
      e1_p1: 'Un minuto y unos toques. ¿Café o vermut? ¿Cocina o baño? ¿Dulce o salado? Y todo lo que no puedas tomar.',
      e1_p2: 'Montamos tu caja con tus respuestas, no con lo que sobre en un almacén.',
      e2_t: 'Tu caja llega cada mes',
      e2_p1: 'Te la llevamos la primera semana del mes, o pásate a recogerla al estudio de la calle Alcolea y saluda.',
      e2_p2: 'Cada producto lleva una tarjeta: quién lo hizo, dónde comprar más y cuánto cuesta allí. Normalmente, menos de lo que piensas.',
      e3_t: 'Quédate lo que te encanta, cambia lo que no',
      e3_p1: '¿Te encantó el aceite? Te decimos qué puesto lo vende a granel, más barato. ¿No es lo tuyo? Puntúalo con un toque y no volverá.',
      e3_p2: 'Sáltate un mes o cancela cuando quieras. Sin formularios ni llamadas.',
      e4_t: 'Reserva una ruta de compras y conoce a quien lo hace<small>Ver la ruta</small>',

      // tours
      tours_title: 'LOCAL+ · Rutas de compra en Sants, Barcelona',
      tours_desc: 'Dos horas por Sants con nuestro equipo, por los mercados y tiendas donde el barrio compra comida, jabón y café por menos que en el súper.',
      head_cta_book: 'Reservar plaza',
      t_h1: 'Compra como<br>los de aquí.',
      t_lede: 'Dos horas por Sants con alguien de nuestro equipo. Visitamos los puestos y las tiendas de barrio donde la gente de aquí compra de verdad su comida, su jabón y su café, normalmente por menos que en el súper.',
      t_cta: 'Reservar mi plaza',
      t_link: 'Ver la ruta <span aria-hidden="true">↓</span>',
      t_f1: 'Sábados, 10:00',
      t_f2: 'Unas 2 horas',
      t_f3: 'Hasta 6 personas',
      t_tag: '€ MENOS<small>que en el súper</small>',
      why_h2: '¿Por qué ir?',
      why_p: 'El secreto mejor guardado del súper: no lo necesitas tanto como crees.',
      k1_h: 'Es más barato',
      k1_p: 'Aceite por litros, arroz por kilos y detergente a granel. Pagas lo de dentro, no la marca de la caja.',
      k2_h: 'Es mejor',
      k2_p: 'Recogido esta semana, horneado esta mañana, hecho a pocas calles. Cuando lo pruebas, cuesta volver a la versión envuelta en plástico.',
      k3_h: 'Conoces a la gente',
      k3_p: 'Paradistas que te guardan algo, te dicen qué está bueno hoy y te hacen precio cuando ya eres habitual.',
      route_h2: 'La ruta',
      s1_h: 'Quedamos en el estudio',
      s1_p: 'Calle Alcolea 50c. El café corre de nuestra cuenta. Te preguntamos qué sueles comprar y cuánto gastas, para que la mañana gire en torno a tu lista de la compra, no la nuestra.',
      s2_h: 'El mercado',
      s2_p: 'El Mercat de Sants como lo usan los habituales: a qué puesto ir para cada cosa, cómo saber qué es de temporada (es lo barato) y cómo comprar solo lo que necesitas.',
      s3_h: 'La tienda a granel',
      s3_p: 'Aceite, pasta, legumbres, frutos secos y productos de limpieza al peso. Trae un tarro o te prestamos uno. El tique sorprende a casi todo el mundo.',
      s4_h: 'Quien lo hace',
      s4_p: 'Un obrador, un taller o un pequeño productor de la caja de este mes. Conoce a la persona que hay detrás y prueba antes de comprar.',
      s5_h: 'Vuelta al estudio',
      s5_p: 'Una cata y tu propio mapa con cada parada, con lo que pagamos al lado de lo que cobra el súper. Te lo quedas.',
      faq_h2: 'Conviene<br>saber',
      f1_q: '¿Cuánto cuesta?',
      f1_a: '15 € por persona, y gratis si tienes la caja. Casi todo el mundo lo recupera en su primera compra.',
      f2_q: '¿Tengo que comprar algo?',
      f2_a: 'No. Ven con la bolsa vacía o con la lista llena, como prefieras. No cobramos comisión a ninguna tienda.',
      f3_q: '¿Cuánto se camina?',
      f3_a: 'Unos 2 km por calles llanas, con paradas. Si necesitas un recorrido sin escalones, dínoslo y lo adaptamos.',
      f4_q: '¿Y si llueve?',
      f4_a: 'Los mercados están cubiertos, así que vamos igual. Si prefieres no venir, cambia tu plaza a otro sábado sin coste.',
      book_h2: 'Resérvate<br>el sábado.',
      book_sub: 'Elige fecha y te lo confirmamos por email. Sin pagar nada ahora.',
      b_name: 'Tu nombre',
      b_email: 'Email',
      b_when: '¿Cuándo te va bien?',
      b_when1: 'Este sábado',
      b_when2: 'El sábado siguiente',
      b_when3: 'Me da igual',
      b_people: '¿Cuántos sois?',
      b_lang: 'Idioma',
      b_list: '¿Algo de tu lista de la compra que debamos tener en cuenta?',
      b_list_ph: 'Café, pan sin gluten, lavavajillas más barato…',
      b_submit: 'Reservar mi plaza',
      b_fine: 'Sin pagar nada ahora. Puedes cambiar o cancelar gratis.',
      book_done_label: 'Solicitud de reserva enviada',
      book_done_h: 'Nos vemos el sábado.',
      book_done_p: 'Te confirmaremos la fecha por email. Tú trae la bolsa, nosotros el café.',
      book_done_box: 'Crear mi primera caja <span aria-hidden="true">→</span>',
      book_done_edit: 'Cambiar mi reserva',
      toast_book: '¡Enviado! Te confirmaremos la ruta por email.',
    },

    ca: {
      // shared
      home_label: 'Inici de Local+',
      nav_label: 'Principal',
      menu_label: 'Menú',
      lang_label: 'Idioma',
      nav_box: 'La caixa',
      nav_how: 'Com funciona',
      nav_tours: 'Rutes de compra',
      nav_tours_new: 'Rutes de compra <span class="new">Nou</span>',
      email_ph: 'tu@correu.com',
      img_still: 'Bodegó de productes',
      img_homeware: 'Objectes de casa apilats',
      img_bottles: 'Ampolles i pots',
      img_mugs: 'Tasses',
      img_stools: 'Tres tamborets',
      img_basket: 'Bodegó amb cistell de mercat',
      foot_reach: 'Escriu-nos per a qualsevol pregunta o suggeriment.',
      foot_studio: 'Estudi Local+',
      foot_dir: 'Com arribar-hi',
      foot_contact: 'Tel.: your number<br>Correu: hello@yourdomain.com<br>Xarxes: @yourhandle',
      foot_huge: 'Ens hi veiem!',

      // index
      index_title: 'LOCAL+ · Productes locals per menys, Barcelona',
      index_desc: 'Una caixa al mes amb coses fetes a quatre passes de casa teva a Barcelona, per menys del que cobra el súper. I rutes de compra per les millors parades del barri.',
      head_cta_box: 'Fer la meva caixa',
      hero_h1: "Prova'm.<br>Local+",
      hero_lede: "Una caixa al mes amb coses bones fetes a quatre passes de casa teva, per menys del que cobra el súper. Després t'ensenyem on trobar-ne més.",
      hero_cta: 'Fer la meva primera caixa',
      hero_link: 'Mira què porta <span aria-hidden="true">↓</span>',
      micro_free: "Apuntar-s'hi és gratis",
      micro_nopay: 'Sense pagar res ara',
      micro_cancel: "Pausa o cancel·la quan vulguis",
      tag_batch: 'lot petit · 70 g',
      join_h2: 'Tot va<br>de tu.',
      join_sub: 'Uns quants tocs ràpids i muntem la teva primera caixa a mida.',
      q_freq: 'Cada quant compres a les botigues del barri?<small>(1 – Gairebé mai · 5 – Cada setmana)</small>',
      q_box: "Amb què t'omplim la caixa?",
      chk_food: 'Menjar i beguda',
      chk_home: 'Casa i cura personal',
      chk_gifts: 'Regals i petites creacions',
      q_question: "Tens alguna pregunta per al nostre equip? Explica'ns-la!",
      q_email: "On t'enviem els detalls de la caixa?",
      join_submit: 'Reservar la meva plaça',
      join_fine: "Gratis. Sense pagar res ara. Només t'escriurem sobre la teva caixa.",
      join_done_label: 'Registre completat',
      join_done_h: 'Ja ets dins.',
      join_done_p: "T'escriurem abans que surti la teva primera caixa.",
      join_done_tour: 'Reservar una ruta <span aria-hidden="true">→</span>',
      join_done_edit: 'Canviar les meves respostes',
      toast_join: 'Enviat! Ja tens la plaça reservada. Mira el correu.',
      box_h2: 'A cada caixa',
      box_p: 'Triat a mà cada mes per gent que compra en aquest barri cada setmana.',
      c1_h: 'Fet a prop',
      c1_p: 'Per gent que pots anar a conèixer.',
      c2_h: 'Fet per durar',
      c2_p: 'Coses que no hauràs de canviar el mes que ve.',
      c3_h: 'Preus per al dia a dia',
      c3_p: 'Menys que a la botiga, perquè no hi ha intermediaris.',
      how_h2: "Què<br>t'espera",
      how_intro: 'Una caixa al mes. Funciona així:',
      e1_t: "Explica'ns què t'agrada",
      e1_p1: 'Un minut i uns quants tocs. Cafè o vermut? Cuina o bany? Dolç o salat? I tot el que no puguis prendre.',
      e1_p2: 'Muntem la teva caixa amb les teves respostes, no amb el que sobri en un magatzem.',
      e2_t: 'La teva caixa arriba cada mes',
      e2_p1: "Te la portem la primera setmana del mes, o passa a recollir-la a l'estudi del carrer Alcolea i saluda'ns.",
      e2_p2: "Cada producte porta una targeta: qui l'ha fet, on comprar-ne més i quant hi costa. Normalment, menys del que et penses.",
      e3_t: "Queda't el que t'encanta, canvia el que no",
      e3_p1: "T'ha encantat l'oli? Et diem quina parada el ven a granel, més barat. No t'ha agradat? Puntua'l amb un toc i no tornarà.",
      e3_p2: "Salta't un mes o cancel·la quan vulguis. Sense formularis ni trucades.",
      e4_t: 'Reserva una ruta de compra i coneix qui ho fa<small>Veure la ruta</small>',

      // tours
      tours_title: 'LOCAL+ · Rutes de compra a Sants, Barcelona',
      tours_desc: 'Dues hores per Sants amb el nostre equip, pels mercats i botigues on el barri compra menjar, sabó i cafè per menys que al súper.',
      head_cta_book: 'Reservar plaça',
      t_h1: "Compra com<br>els d'aquí.",
      t_lede: "Dues hores per Sants amb algú del nostre equip. Visitem les parades i les botigues de barri on la gent d'aquí compra de debò el menjar, el sabó i el cafè, normalment per menys que al súper.",
      t_cta: 'Reservar la meva plaça',
      t_link: 'Veure la ruta <span aria-hidden="true">↓</span>',
      t_f1: 'Dissabtes, 10:00',
      t_f2: 'Unes 2 hores',
      t_f3: 'Fins a 6 persones',
      t_tag: '€ MENYS<small>que al súper</small>',
      why_h2: 'Per què anar-hi?',
      why_p: 'El secret més ben guardat del súper: no el necessites tant com et penses.',
      k1_h: 'És més barat',
      k1_p: 'Oli per litres, arròs per quilos i detergent a granel. Pagues el que hi ha dins, no la marca de la capsa.',
      k2_h: 'És millor',
      k2_p: 'Collit aquesta setmana, fet aquest matí, a pocs carrers. Quan ho tastes, costa tornar a la versió embolicada en plàstic.',
      k3_h: 'Coneixes la gent',
      k3_p: "Paradistes que et guarden alguna cosa, et diuen què és bo avui i et fan bon preu quan ja hi vas sovint.",
      route_h2: 'La ruta',
      s1_h: "Quedem a l'estudi",
      s1_p: 'Carrer Alcolea 50c. El cafè el paguem nosaltres. Et preguntem què sols comprar i quant gastes, perquè el matí giri al voltant de la teva llista de la compra, no la nostra.',
      s2_h: 'El mercat',
      s2_p: 'El Mercat de Sants com el fan servir els habituals: a quina parada anar per a cada cosa, com saber què és de temporada (és el més barat) i com comprar només el que necessites.',
      s3_h: 'La botiga a granel',
      s3_p: "Oli, pasta, llegums, fruits secs i productes de neteja a pes. Porta un pot o te'n deixem un. El tiquet sorprèn gairebé tothom.",
      s4_h: 'Qui ho fa',
      s4_p: "Un obrador, un taller o un petit productor de la caixa d'aquest mes. Coneix la persona que hi ha al darrere i tasta abans de comprar.",
      s5_h: "Tornada a l'estudi",
      s5_p: 'Un tast i el teu propi mapa amb cada parada, amb el que hem pagat al costat del que cobra el súper. És per a tu.',
      faq_h2: 'Bo de<br>saber',
      f1_q: 'Quant costa?',
      f1_a: '15 € per persona, i gratis si tens la caixa. Gairebé tothom ho recupera a la primera compra.',
      f2_q: 'He de comprar alguna cosa?',
      f2_a: 'No. Vine amb la bossa buida o amb la llista plena, com prefereixis. No cobrem comissió a cap botiga.',
      f3_q: 'Quant es camina?',
      f3_a: "Uns 2 km per carrers plans, amb parades. Si necessites un recorregut sense graons, digues-nos-ho i l'adaptem.",
      f4_q: 'I si plou?',
      f4_a: 'Els mercats són coberts, així que hi anem igualment. Si prefereixes no venir, canvia la plaça a un altre dissabte sense cost.',
      book_h2: "Reserva't<br>el dissabte.",
      book_sub: "Tria una data i t'ho confirmem per correu. Sense pagar res ara.",
      b_name: 'El teu nom',
      b_email: 'Correu electrònic',
      b_when: 'Quan et va bé?',
      b_when1: 'Aquest dissabte',
      b_when2: 'El dissabte següent',
      b_when3: "M'és igual",
      b_people: 'Quants sou?',
      b_lang: 'Idioma',
      b_list: 'Hi ha alguna cosa de la teva llista de la compra que hàgim de tenir en compte?',
      b_list_ph: 'Cafè, pa sense gluten, rentaplats més barat…',
      b_submit: 'Reservar la meva plaça',
      b_fine: 'Sense pagar res ara. Pots canviar o cancel·lar gratis.',
      book_done_label: 'Sol·licitud de reserva enviada',
      book_done_h: 'Ens veiem dissabte.',
      book_done_p: 'Et confirmarem la data per correu. Tu porta la bossa, nosaltres el cafè.',
      book_done_box: 'Fer la meva primera caixa <span aria-hidden="true">→</span>',
      book_done_edit: 'Canviar la reserva',
      toast_book: 'Enviat! Et confirmarem la ruta per correu.',
    },
  };

  const KEY = 'localplus-lang';
  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} },
  };

  // Remember the English originals so switching back needs no second copy.
  const origHTML = new Map();
  const origAttr = new Map();
  document.querySelectorAll('[data-i18n]').forEach(el => origHTML.set(el, el.innerHTML));
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const pairs = el.dataset.i18nAttr.split(';').map(p => p.split(':').map(s => s.trim()));
    origAttr.set(el, pairs.map(([attr, key]) => ({ attr, key, en: el.getAttribute(attr) })));
  });

  function pickInitial() {
    // A ?lang=es / ?lang=ca / ?lang=en link wins, and is remembered.
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.some(l => l.code === fromUrl)) { store.set(fromUrl); return fromUrl; }
    const saved = store.get();
    if (LANGS.some(l => l.code === saved)) return saved;
    for (const l of navigator.languages || [navigator.language || 'en']) {
      const c = String(l).toLowerCase().slice(0, 2);
      if (c === 'ca' || c === 'es' || c === 'en') return c;
    }
    return 'en';
  }

  let current = 'en';
  function apply(lang) {
    current = lang;
    const dict = T[lang] || {};
    document.documentElement.lang = lang;
    origHTML.forEach((en, el) => {
      const v = lang === 'en' ? en : dict[el.dataset.i18n];
      el.innerHTML = v != null ? v : en;
    });
    origAttr.forEach((list, el) => list.forEach(({ attr, key, en }) => {
      const v = lang === 'en' ? en : dict[key];
      el.setAttribute(attr, v != null ? v : en);
    }));
    // Default the tour form's language to the page language.
    const radio = document.querySelector(`form input[name="lang"][value="${lang}"]`);
    if (radio) radio.checked = true;
    if (picker) {
      picker.querySelector('.cur').textContent = lang.toUpperCase();
      picker.querySelector('.lang-btn').setAttribute('aria-label', `${dict.lang_label || 'Language'}: ${LANGS.find(l => l.code === lang).name}`);
      picker.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.lang === lang)));
    }
  }

  // Language picker, placed at the right of the header.
  let picker = null;
  const slot = document.querySelector('.head-cta');
  if (slot) {
    picker = document.createElement('div');
    picker.className = 'lang';
    picker.innerHTML =
      '<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false">' +
        '<svg class="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>' +
        '<span class="cur">EN</span>' +
        '<svg class="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3.5l3 3 3-3"/></svg>' +
      '</button>' +
      '<ul class="lang-menu" role="menu">' +
        LANGS.map(l => `<li role="none"><button type="button" role="menuitemradio" aria-checked="false" data-lang="${l.code}" lang="${l.code}"><span class="code">${l.code.toUpperCase()}</span>${l.name}</button></li>`).join('') +
      '</ul>';
    slot.prepend(picker);

    const btn = picker.querySelector('.lang-btn');
    const setOpen = open => {
      picker.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) picker.querySelector(`[data-lang="${current}"]`).focus();
    };
    btn.addEventListener('click', () => setOpen(!picker.classList.contains('open')));
    picker.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
      store.set(b.dataset.lang);
      apply(b.dataset.lang);
      setOpen(false);
      btn.focus();
    }));
    document.addEventListener('click', e => { if (!picker.contains(e.target)) setOpen(false); });
    picker.addEventListener('keydown', e => {
      if (e.key === 'Escape') { setOpen(false); btn.focus(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = [...picker.querySelectorAll('[data-lang]')];
        const i = items.indexOf(document.activeElement);
        if (i === -1) return;
        e.preventDefault();
        items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus();
      }
    });
  }

  apply(pickInitial());
})();
