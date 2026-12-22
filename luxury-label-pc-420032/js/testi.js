// Testi del sito nuovo (19/12/2026), parte 1: barra, testata, menu, ricerca. Spagnolo per primo; garanzia «1 año» dal sito di oggi, da confermare con Nunzio.
window.TESTI = {
  es: {
    barra: ['Autenticidad verificada', 'Garantía 1 año', 'Visita en boutique', 'Envío asegurado'],
    nav: { relojes: 'Relojes', joyas: 'Joyas', vender: 'Vender o cambiar', taller: 'Taller', boutique: 'La boutique' },
    fasce: ['Hasta 3.000 €', '3.000 – 7.000 €', '7.000 – 12.000 €', 'Más de 12.000 €'],
    fasceJ: ['Hasta 1.000 €', '1.000 – 1.500 €', '1.500 – 2.000 €', 'Más de 2.000 €'],
    novita: 'Novedades', evidenza: 'Destacados', tutti: 'Ver todos ({n})',
    anelli: 'Anillos', collane: 'Collares', orecchini: 'Pendientes', bracciali: 'Pulseras',
    visita: 'Pedir cita',
    scopri: 'Descúbrelo', fil: { filtraOrdina: 'Filtrar y ordenar', titolo: 'Filtrar y ordenar', ordina: 'Ordenar por', ord: { ril: 'Relevancia', pa: 'Precio: de menor a mayor', pd: 'Precio: de mayor a menor', an: 'Año: más recientes' }, risN: '{n} resultados', disp: 'Solo disponibles', marca: 'Marca', modello: 'Modelo', misura: 'Tamaño de la caja', materiale: 'Material', cond: 'Estado', fs: 'Caja y papeles', fsSi: 'Con caja y papeles', anno: 'Año', prezzo: 'Precio', min: 'Precio mínimo', max: 'Precio máximo', azzera: 'Borrar', mostra: 'Mostrar {n} resultados', mat: { acciaio: 'Acero', 'acciaio-oro': 'Acero y oro', oro: 'Oro' } },
    rif: 'Ref.', stato: { nuevo: 'Nuevo, sin estrenar', 'como-nuevo': 'Como nuevo', 'sin-marcas': 'Muy buen estado', 'con-marcas': 'Buen estado', usado: 'Signos de uso visibles' },
    cercaPh: 'Marca, modelo o referencia', nessuno: 'Ningún resultado para «{q}».',
    waCerca: 'Hola, busco este reloj: ', waVisita: 'Hola, quiero pedir cita en la boutique.',
    // R2 22/12 (voce 40): tolte anche le chiavi anima, animaTesto e fotoBoutique (note di anteprima per Nunzio, non usate), in tutte e 4 le lingue
    // R4-1 22/12 (controllo R3, punto 8): tolte le chiavi occhiello, titolo (il vecchio titolo d'apertura: quello vero è hero in testi-base.js),
    // b1, b2, marche, tutteMarche, perPrezzo, categorie, preferiti, frequenti, risultati, nonTrovi, loCerchiamo e scrivici, non più usate, in tutte
    // e 4 le lingue. Restano anelli, collane, orecchini e bracciali: sono i titoli di #/joyas?tipo=... (app.js, TIPI)
    // L5 22/12 (voce 40): tolta la chiave prossimamente (nota di anteprima per Nunzio, non più usata), in tutte e 4 le lingue
    foto: 'Foto',
    titoloPagina: 'Luxury Label · Relojes y joyas de lujo en Madrid',
    a11y: { menu: 'Menú', cerca: 'Buscar', chiudi: 'Cerrar', borsa: 'Carrito', wa: 'WhatsApp', lingua: 'Idioma', home: 'Inicio' }
  },
  it: {
    barra: ['Autenticità verificata', 'Garanzia 1 anno', 'Visita in boutique', 'Spedizione assicurata'],
    nav: { relojes: 'Orologi', joyas: 'Gioielli', vender: 'Vendi o permuta', taller: 'Laboratorio', boutique: 'La boutique' },
    fasce: ['Fino a 3.000 €', '3.000 – 7.000 €', '7.000 – 12.000 €', 'Oltre 12.000 €'],
    fasceJ: ['Fino a 1.000 €', '1.000 – 1.500 €', '1.500 – 2.000 €', 'Oltre 2.000 €'],
    novita: 'Novità', evidenza: 'In evidenza', tutti: 'Vedi tutti ({n})',
    anelli: 'Anelli', collane: 'Collane', orecchini: 'Orecchini', bracciali: 'Bracciali',
    visita: 'Prenota un appuntamento',
    scopri: 'Scoprilo', fil: { filtraOrdina: 'Filtra e ordina', titolo: 'Filtra e ordina', ordina: 'Ordina per', ord: { ril: 'Rilevanza', pa: 'Prezzo crescente', pd: 'Prezzo decrescente', an: 'Anno: più recenti' }, risN: '{n} risultati', disp: 'Solo disponibili', marca: 'Marca', modello: 'Modello', misura: 'Misura della cassa', materiale: 'Materiale', cond: 'Condizione', fs: 'Scatola e documenti', fsSi: 'Con scatola e documenti', anno: 'Anno', prezzo: 'Prezzo', min: 'Prezzo più basso', max: 'Prezzo più alto', azzera: 'Azzera', mostra: 'Mostra {n} risultati', mat: { acciaio: 'Acciaio', 'acciaio-oro': 'Acciaio e oro', oro: 'Oro' } },
    rif: 'Rif.', stato: { nuevo: 'Nuovo, mai indossato', 'como-nuevo': 'Come nuovo', 'sin-marcas': 'Ottime condizioni', 'con-marcas': 'Buone condizioni', usado: 'Segni d\'uso visibili' },
    cercaPh: 'Marca, modello o referenza', nessuno: 'Nessun risultato per «{q}».',
    waCerca: 'Ciao, cerco questo orologio: ', waVisita: 'Ciao, vorrei prenotare un appuntamento in boutique.',
    foto: 'Foto',
    titoloPagina: 'Luxury Label · Orologi e gioielli di lusso a Madrid',
    a11y: { menu: 'Menu', cerca: 'Cerca', chiudi: 'Chiudi', borsa: 'Carrello', wa: 'WhatsApp', lingua: 'Lingua', home: 'Home' }
  },
  en: {
    barra: ['Authenticity verified', '1-year warranty', 'Visit the boutique', 'Insured shipping'],
    nav: { relojes: 'Watches', joyas: 'Jewellery', vender: 'Sell or trade', taller: 'Workshop', boutique: 'The boutique' },
    fasce: ['Up to €3,000', '€3,000 – 7,000', '€7,000 – 12,000', 'Over €12,000'],
    fasceJ: ['Up to €1,000', '€1,000 – 1,500', '€1,500 – 2,000', 'Over €2,000'],
    novita: 'New in', evidenza: 'Featured', tutti: 'See all ({n})',
    anelli: 'Rings', collane: 'Necklaces', orecchini: 'Earrings', bracciali: 'Bracelets',
    visita: 'Book an appointment',
    scopri: 'Discover', fil: { filtraOrdina: 'Filter and sort', titolo: 'Filter and sort', ordina: 'Sort by', ord: { ril: 'Relevance', pa: 'Price: low to high', pd: 'Price: high to low', an: 'Year: newest' }, risN: '{n} results', disp: 'Available only', marca: 'Brand', modello: 'Model', misura: 'Case size', materiale: 'Material', cond: 'Condition', fs: 'Box and papers', fsSi: 'With box and papers', anno: 'Year', prezzo: 'Price', min: 'Min price', max: 'Max price', azzera: 'Clear', mostra: 'Show {n} results', mat: { acciaio: 'Steel', 'acciaio-oro': 'Steel and gold', oro: 'Gold' } },
    rif: 'Ref.', stato: { nuevo: 'New, unworn', 'como-nuevo': 'Like new', 'sin-marcas': 'Very good', 'con-marcas': 'Good', usado: 'Visible signs of wear' },
    cercaPh: 'Brand, model or reference', nessuno: 'No results for “{q}”.',
    waCerca: 'Hello, I am looking for this watch: ', waVisita: 'Hello, I would like to book an appointment at the boutique.',
    foto: 'Photo',
    titoloPagina: 'Luxury Label · Luxury watches and jewellery in Madrid',
    a11y: { menu: 'Menu', cerca: 'Search', chiudi: 'Close', borsa: 'Cart', wa: 'WhatsApp', lingua: 'Language', home: 'Home' }
  },
  fr: {
    barra: ['Authenticité vérifiée', 'Garantie 1 an', 'Visite en boutique', 'Envoi assuré'],
    nav: { relojes: 'Montres', joyas: 'Bijoux', vender: 'Vendre ou échanger', taller: 'Atelier', boutique: 'La boutique' },
    fasce: ['Jusqu\'à 3 000 €', '3 000 – 7 000 €', '7 000 – 12 000 €', 'Plus de 12 000 €'],
    fasceJ: ['Jusqu\'à 1 000 €', '1 000 – 1 500 €', '1 500 – 2 000 €', 'Plus de 2 000 €'],
    novita: 'Nouveautés', evidenza: 'Sélection', tutti: 'Tout voir ({n})',
    anelli: 'Bagues', collane: 'Colliers', orecchini: 'Boucles d\'oreilles', bracciali: 'Bracelets',
    visita: 'Prendre rendez-vous',
    scopri: 'Découvrir', fil: { filtraOrdina: 'Filtrer et trier', titolo: 'Filtrer et trier', ordina: 'Trier par', ord: { ril: 'Pertinence', pa: 'Prix croissant', pd: 'Prix décroissant', an: 'Année : plus récentes' }, risN: '{n} résultats', disp: 'Disponibles uniquement', marca: 'Marque', modello: 'Modèle', misura: 'Taille du boîtier', materiale: 'Matière', cond: 'État', fs: 'Boîte et papiers', fsSi: 'Avec boîte et papiers', anno: 'Année', prezzo: 'Prix', min: 'Prix minimum', max: 'Prix maximum', azzera: 'Effacer', mostra: 'Afficher {n} résultats', mat: { acciaio: 'Acier', 'acciaio-oro': 'Acier et or', oro: 'Or' } },
    rif: 'Réf.', stato: { nuevo: 'Neuf, jamais porté', 'como-nuevo': 'Comme neuf', 'sin-marcas': 'Très bon état', 'con-marcas': 'Bon état', usado: 'Traces d\'usure visibles' },
    cercaPh: 'Marque, modèle ou référence', nessuno: 'Aucun résultat pour « {q} ».',
    waCerca: 'Bonjour, je cherche cette montre : ', waVisita: 'Bonjour, je souhaite prendre rendez-vous en boutique.',
    foto: 'Photo',
    titoloPagina: 'Luxury Label · Montres et bijoux de luxe à Madrid',
    a11y: { menu: 'Menu', cerca: 'Rechercher', chiudi: 'Fermer', borsa: 'Panier', wa: 'WhatsApp', lingua: 'Langue', home: 'Accueil' }
  }
};
