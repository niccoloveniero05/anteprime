// BOZZA DA FAR APPROVARE A NUNZIO (e da far guardare a chi segue la parte legale) prima di accendere il servizio vero sul
// dominio: testi e traduzioni sono proposte.
// Informativa della prova al polso e al dito: pagina #/privacy-prova (la disegna pagInfoProva in js/app.js), aperta dal link
// del consenso nella finestra della prova (js/polso.js, TESTI.*.info). L3 22/12 (voce 33, parti 2 e 3): scritta partendo da
// progetti/01-prova-al-polso/NOTE-INFORMATIVA.md, solo coi fatti scritti lì. Vale per il servizio vero, NON per il ponte di
// prova. Se cambiano il servizio (servizio-pages/functions/api/prova.js) o js/polso.js, va ricontrollata con la nota.
// Mai scrivere «non la conserva nessuno», «la foto si cancella subito» o «il risultato resta solo nel telefono» (nota, sezione 4).
// Nei .js del sito mai spazi speciali (U+00A0, U+202F): Defender cancella il file.
// Forma: titolo, intro, parti = [[titoletto, [paragrafi]]], fine = [prima del link, testo del link, dopo il link] (link alla
// privacy del negozio, la stessa del piede).
window.INFO_PROVA = {
  es: {
    titolo: 'Prueba virtual: tu foto',
    intro: 'Con la prueba virtual ves el reloj en tu muñeca, o el anillo en tu dedo, sobre tu propia foto. Esto es lo que pasa con la foto, en pocas palabras.',
    parti: [
      ['Antes del envío', [
        'La foto sale de tu teléfono solo cuando tocas «Crear mi prueba», después de dar tu consentimiento.',
        'Antes de salir, el teléfono la reduce y le quita los datos ocultos de la foto, por ejemplo la ubicación GPS. La web no guarda la foto original: si la has elegido de la galería, sigue en tu galería como antes.'
      ]],
      ['Adónde va la foto', [
        'Pasa por nuestro servicio en Cloudflare, que la envía a OpenAI para crear la imagen. Nosotros no la guardamos: nuestro servicio no la escribe en ningún sitio.',
        'En cada prueba, OpenAI recibe la foto dos veces: para un control rápido (¿hay una muñeca, o una mano, en la foto?) y para crear la imagen, junto con las fotos de la pieza. Si cambias el color de la chaqueta, recibe también el resultado de la primera prueba.',
        'OpenAI es una empresa de Estados Unidos, así que la foto puede tratarse fuera de la Unión Europea. OpenAI puede conservar la foto y el resultado hasta 30 días en sus registros contra abusos (más tiempo solo si lo exige la ley o para proteger sus servicios u otras personas) y no los usa para entrenar sus modelos.'
      ]],
      ['El resultado', [
        'El resultado lo recibes solo tú, en tu teléfono, además de los registros de OpenAI que acabamos de explicar. La web le añade la marca «LUXURY LABEL · MADRID». Con «Guardar la foto» lo guardas o lo compartes, solo si tú lo pides.'
      ]],
      ['Tus pruebas', [
        'La web guarda en tu teléfono, en la memoria del navegador, tus 4 últimas pruebas en tamaño pequeño, con el nombre de la pieza y la hora. No van a ningún servidor.',
        'Cada prueba se borra sola a los 30 días: ocurre la primera vez que vuelves a abrir la web después de esos 30 días. Si no vuelves a abrirla, se quedan en el teléfono hasta que borres los datos de la web en el navegador, algo que puedes hacer cuando quieras.',
        'El teléfono recuerda también que marcaste la casilla del consentimiento: puedes desmarcarla cuando quieras.'
      ]],
      ['Límites y casilla antirrobot', [
        'Para evitar abusos contamos las pruebas. Por cada dirección de internet guardamos solo un código obtenido de la dirección, nunca la dirección tal cual, con el número de pruebas del día: el código caduca a las 26 horas y se borra con la primera prueba que llega después.',
        'La casilla antirrobot es Turnstile, de Cloudflare: para reconocer los robots trata datos técnicos como la dirección IP, el navegador y la web de origen. Según Cloudflare, estos datos sirven solo para frenar los robots, no para identificarte ni para crear un perfil tuyo.'
      ]]
    ],
    fine: ['Para todo lo demás, consulta la ', 'política de privacidad', ' de la web.']
  },
  en: {
    titolo: 'Virtual try-on: your photo',
    intro: 'With the virtual try-on you see the watch on your wrist, or the ring on your finger, in your own photo. Here is what happens to the photo, in a few words.',
    parti: [
      ['Before it is sent', [
        'The photo leaves your phone only when you tap “Create my try-on”, after giving your consent.',
        'Before it leaves, the phone makes it smaller and removes the hidden data of the photo, such as the GPS location. The site does not keep the original photo: if you chose it from your gallery, it stays in your gallery as before.'
      ]],
      ['Where the photo goes', [
        'It goes through our service on Cloudflare, which sends it to OpenAI to create the image. We do not keep it: our service does not write it anywhere.',
        'For each try-on, OpenAI receives the photo twice: for a quick check (is there a wrist, or a hand, in the photo?) and to create the image, together with the photos of the piece. If you change the jacket colour, it also receives the result of the first try-on.',
        'OpenAI is a United States company, so the photo may be processed outside the European Union. OpenAI may keep the photo and the result for up to 30 days in its abuse monitoring logs (longer only if the law requires it or to protect its services or other people) and does not use them to train its models.'
      ]],
      ['The result', [
        'Only you receive the result, on your phone, apart from the OpenAI logs explained above. The site adds the “LUXURY LABEL · MADRID” mark. With “Save the photo” you save or share it, only if you ask to.'
      ]],
      ['Your try-ons', [
        'The site keeps your last 4 try-ons on your phone, in small size, in the browser memory, with the name of the piece and the time. They do not go to any server.',
        'Each try-on deletes itself after 30 days: this happens the first time you open the site again after those 30 days. If you do not open it again, they stay on your phone until you clear the site data in your browser, which you can do whenever you like.',
        'The phone also remembers that you ticked the consent box: you can untick it whenever you like.'
      ]],
      ['Limits and anti-robot box', [
        'To prevent abuse we count the try-ons. For each internet address we keep only a code derived from the address, never the address itself, with the number of try-ons of the day: the code expires after 26 hours and is deleted with the first try-on that arrives after that.',
        'The anti-robot box is Cloudflare Turnstile: to recognise robots it processes technical data such as the IP address, the browser and the site you come from. According to Cloudflare, this data is used only to stop robots, not to identify or profile you.'
      ]]
    ],
    fine: ['For everything else, see the site\'s ', 'privacy policy', '.']
  },
  it: {
    titolo: 'Prova virtuale: la tua foto',
    intro: 'Con la prova virtuale vedi l\'orologio al polso, o l\'anello al dito, sulla tua foto. Ecco che cosa succede alla foto, in poche parole.',
    parti: [
      ['Prima dell\'invio', [
        'La foto parte dal tuo telefono solo quando tocchi «Crea la mia prova», dopo aver dato il consenso.',
        'Prima di partire, il telefono la rimpicciolisce e toglie i dati nascosti della foto, per esempio la posizione GPS. Il sito non salva la foto originale: se l\'hai presa dalla galleria, resta nella tua galleria come prima.'
      ]],
      ['Dove va la foto', [
        'Passa dal nostro servizio su Cloudflare, che la manda a OpenAI per creare l\'immagine. Noi non la salviamo: il nostro servizio non la scrive da nessuna parte.',
        'Per ogni prova OpenAI riceve la foto due volte: per un controllo veloce (nella foto c\'è un polso, o una mano?) e per creare l\'immagine, insieme alle foto del pezzo. Se cambi il colore della giacca, riceve anche il risultato della prima prova.',
        'OpenAI è una società degli Stati Uniti, quindi la foto può essere trattata fuori dall\'Unione europea. OpenAI può tenere la foto e il risultato fino a 30 giorni nei suoi registri contro gli abusi (di più solo se lo chiede la legge o per proteggere i suoi servizi o altre persone) e non li usa per addestrare i suoi modelli.'
      ]],
      ['Il risultato', [
        'Il risultato lo ricevi solo tu, sul tuo telefono, oltre ai registri di OpenAI appena spiegati. Il sito ci mette il marchio «LUXURY LABEL · MADRID». Con «Salva la foto» lo salvi o lo condividi, solo se lo chiedi tu.'
      ]],
      ['Le tue prove', [
        'Il sito tiene nel tuo telefono, nella memoria del browser, le tue ultime 4 prove in piccolo, con il nome del pezzo e l\'ora. Non vanno su nessun server.',
        'Ogni prova si cancella da sola dopo 30 giorni: succede la prima volta che riapri il sito dopo i 30 giorni. Se non lo riapri, restano nel telefono finché non cancelli i dati del sito dal browser, cosa che puoi fare quando vuoi.',
        'Il telefono ricorda anche la spunta del consenso: puoi toglierla quando vuoi.'
      ]],
      ['Limiti e casella anti-robot', [
        'Per evitare abusi contiamo le prove. Per ogni indirizzo internet salviamo solo un codice ricavato dall\'indirizzo, mai l\'indirizzo in chiaro, con il numero di prove del giorno: il codice scade dopo 26 ore e si cancella alla prima prova che arriva dopo.',
        'La casella anti-robot è Turnstile di Cloudflare: per riconoscere i robot tratta dati tecnici come l\'indirizzo IP, il browser e il sito di provenienza. Secondo Cloudflare questi dati servono solo a fermare i robot, non a identificarti o a profilarti.'
      ]]
    ],
    fine: ['Per tutto il resto vale l\'', 'informativa sulla privacy', ' del sito.']
  },
  fr: {
    titolo: 'Essayage virtuel : votre photo',
    intro: 'Avec l\'essayage virtuel, vous voyez la montre à votre poignet, ou la bague à votre doigt, sur votre propre photo. Voici ce qui arrive à la photo, en quelques mots.',
    parti: [
      ['Avant l\'envoi', [
        'La photo quitte votre téléphone seulement quand vous touchez « Créer mon essai », après avoir donné votre accord.',
        'Avant l\'envoi, le téléphone la réduit et retire les données cachées de la photo, par exemple la position GPS. Le site ne garde pas la photo d\'origine : si vous l\'avez choisie dans la galerie, elle y reste comme avant.'
      ]],
      ['Où va la photo', [
        'Elle passe par notre service sur Cloudflare, qui l\'envoie à OpenAI pour créer l\'image. Nous ne la conservons pas : notre service ne l\'écrit nulle part.',
        'Pour chaque essai, OpenAI reçoit la photo deux fois : pour un contrôle rapide (y a-t-il un poignet, ou une main, sur la photo ?) et pour créer l\'image, avec les photos de la pièce. Si vous changez la couleur de la veste, il reçoit aussi le résultat du premier essai.',
        'OpenAI est une société des États-Unis : la photo peut donc être traitée hors de l\'Union européenne. OpenAI peut conserver la photo et le résultat jusqu\'à 30 jours dans ses registres contre les abus (plus longtemps seulement si la loi l\'exige ou pour protéger ses services ou d\'autres personnes) et ne les utilise pas pour entraîner ses modèles.'
      ]],
      ['Le résultat', [
        'Le résultat n\'arrive qu\'à vous, sur votre téléphone, en plus des registres d\'OpenAI expliqués ci-dessus. Le site y ajoute la marque « LUXURY LABEL · MADRID ». Avec « Enregistrer la photo », vous l\'enregistrez ou le partagez, seulement si vous le demandez.'
      ]],
      ['Vos essais', [
        'Le site garde sur votre téléphone, dans la mémoire du navigateur, vos 4 derniers essais en petit, avec le nom de la pièce et l\'heure. Ils ne vont sur aucun serveur.',
        'Chaque essai s\'efface tout seul après 30 jours : cela se produit la première fois que vous rouvrez le site après ces 30 jours. Si vous ne le rouvrez pas, ils restent sur le téléphone jusqu\'à ce que vous effaciez les données du site dans le navigateur, ce que vous pouvez faire à tout moment.',
        'Le téléphone se souvient aussi que vous avez coché la case du consentement : vous pouvez la décocher quand vous voulez.'
      ]],
      ['Limites et case anti-robot', [
        'Pour éviter les abus, nous comptons les essais. Pour chaque adresse internet, nous gardons seulement un code tiré de l\'adresse, jamais l\'adresse en clair, avec le nombre d\'essais du jour : le code expire après 26 heures et s\'efface au premier essai qui arrive ensuite.',
        'La case anti-robot est Turnstile, de Cloudflare : pour reconnaître les robots, elle traite des données techniques comme l\'adresse IP, le navigateur et le site d\'origine. Selon Cloudflare, ces données servent seulement à arrêter les robots, pas à vous identifier ni à établir votre profil.'
      ]]
    ],
    fine: ['Pour tout le reste, consultez la ', 'politique de confidentialité', ' du site.']
  }
};
