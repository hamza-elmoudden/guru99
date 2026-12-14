import type { Locale } from "./i18n";

/** Long-form text of the home page guide (components/GuideSection.tsx). Keep the four languages in step. */
type Guide = {
  label: string;
  title: string;
  intro: string;
  blocks: { title: string; text: string[] }[];
};

export const GUIDE: Record<Locale, Guide> = {
  en: {
    label: "Guide",
    title: "How IPTV Works and How to Get Started",
    intro:
      "IPTV stands for Internet Protocol Television. Instead of receiving channels through a cable or a satellite dish, your device receives them over your internet connection. You choose what to watch in an app, and the same subscription gives you live channels, films, series and sport. This guide explains what you need, how to set it up and how to get a stable picture.",
    blocks: [
      {
        title: "What you need",
        text: [
          "You need three things: an internet connection, a device and a player app. The device can be a Smart TV from Samsung, LG, Philips or Sony, an Android TV, an Amazon Fire TV Stick, an Android box, a Formuler or MAG box, an Apple TV, a smartphone, a tablet or a computer. You do not need a dish, a decoder from a cable company or a technician.",
          "For HD we recommend a connection of at least 10 Mbps, for Full HD at least 15 Mbps and for 4K at least 25 Mbps. If several people in your home watch at the same time or download large files, allow for extra speed, because everyone shares the same connection.",
        ],
      },
      {
        title: "Setting up your device",
        text: [
          "After payment you receive your login details or an M3U link by email or WhatsApp, usually within 5 to 30 minutes. Install a player app on your device: IPTV Smarters Pro, TiviMate, IBO Player, Smart IPTV or any other M3U player. Then add your subscription in the app.",
          "Apps that accept a login ask for a username, a password and a server address. Apps that use a playlist ask for the M3U link instead. Copy these exactly as you received them, including every letter and number. Once the list has loaded, the channels are grouped into categories, so you can save your favourites and find them quickly the next time.",
        ],
      },
      {
        title: "TV guide and catch-up",
        text: [
          "The Electronic Program Guide (EPG) shows what is on now and what comes next, just like the guide on a traditional television. Catch-up lets you watch programmes you missed from the past seven days, which is useful for the evening news, a match played while you were at work or an episode you did not have time for.",
          "Films and series are available on demand. Pick a title, start it when it suits you, pause it and continue later. Many titles offer subtitles or audio in more than one language.",
        ],
      },
      {
        title: "Getting a stable picture",
        text: [
          "Most buffering comes from the home network rather than from the channel itself. A wired Ethernet cable between your router and your device gives the most stable result. If you use Wi-Fi, choose the 5 GHz network and keep the router as close to the television as you can.",
          "If the picture still stops, restart the router and the device, close other apps and check that your player app is up to date. Should the problem continue, contact our support team with the name of your device, the app you use and the channel concerned, so we can help you faster.",
        ],
      },
      {
        title: "Test first, then choose a plan",
        text: [
          "You can ask for a free 24-hour trial before you pay. It lets you check the channels and the picture quality on your own device and your own connection, and no payment details are required. Send the form on the contact page and we will send you your trial login.",
          "When you are happy, choose a plan of 1, 3, 6 or 12 months. You pay once for the period you pick. A shorter plan is a simple way to get to know the service, while a longer plan costs less per month. Our support team answers 24/7 in English, French, Dutch and German.",
        ],
      },
    ],
  },
  fr: {
    label: "Guide",
    title: "Comment fonctionne l'IPTV et comment bien démarrer",
    intro:
      "IPTV signifie télévision par protocole Internet. Au lieu de recevoir les chaînes par le câble ou par une antenne satellite, votre appareil les reçoit via votre connexion Internet. Vous choisissez ce que vous voulez regarder dans une application, et un même abonnement vous donne accès aux chaînes en direct, aux films, aux séries et au sport. Ce guide explique ce qu'il vous faut, comment tout installer et comment obtenir une image stable.",
    blocks: [
      {
        title: "Ce qu'il vous faut",
        text: [
          "Trois éléments suffisent : une connexion Internet, un appareil et une application de lecture. L'appareil peut être une Smart TV Samsung, LG, Philips ou Sony, une Android TV, une clé Amazon Fire TV Stick, une box Android, une box Formuler ou MAG, une Apple TV, un smartphone, une tablette ou un ordinateur. Vous n'avez besoin ni d'antenne, ni de décodeur d'un câblo-opérateur, ni de technicien.",
          "Pour la HD, nous recommandons un débit d'au moins 10 Mbit/s, pour la Full HD au moins 15 Mbit/s et pour la 4K au moins 25 Mbit/s. Si plusieurs personnes chez vous regardent en même temps ou téléchargent de gros fichiers, prévoyez une marge, car tout le monde partage la même connexion.",
        ],
      },
      {
        title: "Configurer votre appareil",
        text: [
          "Après le paiement, vous recevez vos identifiants ou un lien M3U par e-mail ou WhatsApp, généralement en 5 à 30 minutes. Installez une application de lecture sur votre appareil : IPTV Smarters Pro, TiviMate, IBO Player, Smart IPTV ou tout autre lecteur M3U. Ajoutez ensuite votre abonnement dans l'application.",
          "Les applications avec identification demandent un nom d'utilisateur, un mot de passe et une adresse de serveur. Les applications basées sur une liste de lecture demandent plutôt le lien M3U. Recopiez ces informations exactement telles que vous les avez reçues, lettre par lettre et chiffre par chiffre. Une fois la liste chargée, les chaînes sont classées par catégories : enregistrez vos favoris pour les retrouver rapidement la fois suivante.",
        ],
      },
      {
        title: "Guide TV et replay",
        text: [
          "Le guide électronique des programmes (EPG) indique ce qui passe en ce moment et ce qui suit, comme le guide d'un téléviseur classique. Le replay vous permet de revoir les programmes manqués des sept derniers jours, ce qui est pratique pour le journal du soir, un match joué pendant que vous étiez au travail ou un épisode que vous n'avez pas eu le temps de regarder.",
          "Les films et les séries sont disponibles à la demande. Choisissez un titre, lancez-le quand cela vous convient, mettez-le en pause et reprenez plus tard. De nombreux titres proposent des sous-titres ou des pistes audio en plusieurs langues.",
        ],
      },
      {
        title: "Obtenir une image stable",
        text: [
          "La plupart des coupures viennent du réseau domestique plutôt que de la chaîne elle-même. Un câble Ethernet entre votre routeur et votre appareil donne le résultat le plus stable. Si vous utilisez le Wi-Fi, choisissez le réseau 5 GHz et placez le routeur aussi près que possible du téléviseur.",
          "Si l'image s'arrête encore, redémarrez le routeur et l'appareil, fermez les autres applications et vérifiez que votre lecteur est à jour. Si le problème persiste, contactez notre assistance en indiquant le nom de votre appareil, l'application utilisée et la chaîne concernée, afin que nous puissions vous aider plus vite.",
        ],
      },
      {
        title: "Testez d'abord, puis choisissez une formule",
        text: [
          "Vous pouvez demander un essai gratuit de 24 heures avant de payer. Il vous permet de vérifier les chaînes et la qualité d'image sur votre propre appareil et avec votre propre connexion, sans aucune information de paiement. Envoyez le formulaire de la page contact et nous vous transmettrons vos identifiants d'essai.",
          "Lorsque vous êtes satisfait, choisissez une formule de 1, 3, 6 ou 12 mois. Vous payez une seule fois pour la durée choisie. Une formule courte est un moyen simple de découvrir le service, tandis qu'une formule longue coûte moins cher par mois. Notre assistance répond 24 h/24 et 7 j/7 en anglais, en français, en néerlandais et en allemand.",
        ],
      },
    ],
  },
  nl: {
    label: "Handleiding",
    title: "Hoe IPTV werkt en hoe je begint",
    intro:
      "IPTV staat voor Internet Protocol Television. In plaats van zenders te ontvangen via de kabel of een schotel, ontvangt je toestel ze via je internetverbinding. Je kiest in een app wat je wilt kijken, en met hetzelfde abonnement krijg je live zenders, films, series en sport. In deze handleiding lees je wat je nodig hebt, hoe je alles instelt en hoe je een stabiel beeld krijgt.",
    blocks: [
      {
        title: "Wat je nodig hebt",
        text: [
          "Je hebt drie dingen nodig: een internetverbinding, een toestel en een speler-app. Dat toestel kan een smart-tv van Samsung, LG, Philips of Sony zijn, een Android TV, een Amazon Fire TV Stick, een Android-box, een Formuler- of MAG-box, een Apple TV, een smartphone, een tablet of een computer. Je hebt geen schotel, geen decoder van een kabelbedrijf en geen technicus nodig.",
          "Voor HD raden we een verbinding van minstens 10 Mbps aan, voor Full HD minstens 15 Mbps en voor 4K minstens 25 Mbps. Kijken er bij jou thuis meerdere mensen tegelijk of worden er grote bestanden gedownload, houd dan wat extra snelheid over, want iedereen deelt dezelfde verbinding.",
        ],
      },
      {
        title: "Je toestel instellen",
        text: [
          "Na betaling ontvang je je inloggegevens of een M3U-link via e-mail of WhatsApp, meestal binnen 5 tot 30 minuten. Installeer een speler-app op je toestel: IPTV Smarters Pro, TiviMate, IBO Player, Smart IPTV of een andere M3U-speler. Voeg daarna je abonnement toe in de app.",
          "Apps met een login vragen een gebruikersnaam, een wachtwoord en een serveradres. Apps die met een afspeellijst werken, vragen in plaats daarvan de M3U-link. Neem deze gegevens precies over zoals je ze hebt ontvangen, met elke letter en elk cijfer. Zodra de lijst geladen is, staan de zenders in categorieën, zodat je je favorieten kunt bewaren en de volgende keer snel terugvindt.",
        ],
      },
      {
        title: "Tv-gids en terugkijken",
        text: [
          "De elektronische programmagids (EPG) toont wat er nu op is en wat daarna komt, net als de gids op een gewone televisie. Met catch-up kijk je programma's terug die je in de afgelopen zeven dagen hebt gemist. Handig voor het avondnieuws, een wedstrijd die werd gespeeld terwijl je aan het werk was of een aflevering waar je geen tijd voor had.",
          "Films en series zijn op aanvraag beschikbaar. Kies een titel, start wanneer het jou uitkomt, zet op pauze en kijk later verder. Veel titels bieden ondertitels of audio in meer dan één taal.",
        ],
      },
      {
        title: "Een stabiel beeld krijgen",
        text: [
          "De meeste haperingen komen door het thuisnetwerk en niet door de zender zelf. Een ethernetkabel tussen je router en je toestel geeft het stabielste resultaat. Gebruik je wifi, kies dan het 5 GHz-netwerk en zet de router zo dicht mogelijk bij de televisie.",
          "Blijft het beeld toch stilvallen, herstart dan de router en het toestel, sluit andere apps en controleer of je speler-app up-to-date is. Houdt het probleem aan, neem dan contact op met onze support en vermeld de naam van je toestel, de app die je gebruikt en de zender in kwestie, zodat we je sneller kunnen helpen.",
        ],
      },
      {
        title: "Eerst testen, dan een abonnement kiezen",
        text: [
          "Voor je betaalt kun je een gratis proefperiode van 24 uur aanvragen. Zo controleer je de zenders en de beeldkwaliteit op je eigen toestel en met je eigen verbinding, zonder betaalgegevens in te vullen. Verstuur het formulier op de contactpagina en we sturen je de proeflogin.",
          "Ben je tevreden, kies dan een abonnement van 1, 3, 6 of 12 maanden. Je betaalt één keer voor de gekozen periode. Een korte looptijd is een eenvoudige manier om de dienst te leren kennen, een langere looptijd kost minder per maand. Onze support antwoordt 24/7 in het Engels, Frans, Nederlands en Duits.",
        ],
      },
    ],
  },
  de: {
    label: "Ratgeber",
    title: "So funktioniert IPTV und so starten Sie",
    intro:
      "IPTV steht für Internet Protocol Television. Statt die Sender über Kabel oder eine Satellitenschüssel zu empfangen, erhält Ihr Gerät sie über Ihre Internetverbindung. Sie wählen in einer App aus, was Sie sehen möchten, und mit demselben Abo erhalten Sie Live-Sender, Filme, Serien und Sport. Dieser Ratgeber erklärt, was Sie benötigen, wie Sie alles einrichten und wie Sie ein stabiles Bild bekommen.",
    blocks: [
      {
        title: "Das benötigen Sie",
        text: [
          "Sie brauchen drei Dinge: eine Internetverbindung, ein Gerät und eine Player-App. Das Gerät kann ein Smart-TV von Samsung, LG, Philips oder Sony sein, ein Android TV, ein Amazon Fire TV Stick, eine Android-Box, eine Formuler- oder MAG-Box, ein Apple TV, ein Smartphone, ein Tablet oder ein Computer. Eine Schüssel, ein Decoder vom Kabelanbieter oder ein Techniker sind nicht nötig.",
          "Für HD empfehlen wir mindestens 10 Mbit/s, für Full HD mindestens 15 Mbit/s und für 4K mindestens 25 Mbit/s. Wenn in Ihrem Haushalt mehrere Personen gleichzeitig schauen oder große Dateien herunterladen, planen Sie etwas Reserve ein, denn alle teilen sich dieselbe Verbindung.",
        ],
      },
      {
        title: "Ihr Gerät einrichten",
        text: [
          "Nach der Zahlung erhalten Sie Ihre Zugangsdaten oder einen M3U-Link per E-Mail oder WhatsApp, meist innerhalb von 5 bis 30 Minuten. Installieren Sie eine Player-App auf Ihrem Gerät: IPTV Smarters Pro, TiviMate, IBO Player, Smart IPTV oder einen anderen M3U-Player. Fügen Sie dann Ihr Abo in der App hinzu.",
          "Apps mit Anmeldung fragen nach Benutzername, Passwort und Serveradresse. Apps, die mit einer Wiedergabeliste arbeiten, verlangen stattdessen den M3U-Link. Übernehmen Sie die Angaben genau so, wie Sie sie erhalten haben, mit jedem Buchstaben und jeder Ziffer. Sobald die Liste geladen ist, sind die Sender in Kategorien sortiert, sodass Sie Favoriten speichern und beim nächsten Mal schnell wiederfinden.",
        ],
      },
      {
        title: "Programmführer und Catch-up",
        text: [
          "Der elektronische Programmführer (EPG) zeigt, was gerade läuft und was als Nächstes kommt, wie bei einem klassischen Fernseher. Mit Catch-up sehen Sie verpasste Sendungen der letzten sieben Tage nach. Das ist praktisch für die Abendnachrichten, ein Spiel während Ihrer Arbeitszeit oder eine Folge, für die Sie keine Zeit hatten.",
          "Filme und Serien stehen auf Abruf bereit. Wählen Sie einen Titel, starten Sie ihn, wann es Ihnen passt, pausieren Sie und schauen Sie später weiter. Viele Titel bieten Untertitel oder Tonspuren in mehreren Sprachen.",
        ],
      },
      {
        title: "Ein stabiles Bild erhalten",
        text: [
          "Die meisten Aussetzer entstehen im Heimnetz und nicht beim Sender selbst. Ein Ethernet-Kabel zwischen Router und Gerät liefert das stabilste Ergebnis. Wenn Sie WLAN nutzen, wählen Sie das 5-GHz-Netz und stellen Sie den Router möglichst nah an den Fernseher.",
          "Stockt das Bild weiterhin, starten Sie Router und Gerät neu, schließen Sie andere Apps und prüfen Sie, ob Ihre Player-App aktuell ist. Bleibt das Problem bestehen, wenden Sie sich an unseren Support und nennen Sie Ihr Gerät, die verwendete App und den betroffenen Sender, damit wir schneller helfen können.",
        ],
      },
      {
        title: "Erst testen, dann ein Paket wählen",
        text: [
          "Vor dem Bezahlen können Sie einen kostenlosen 24-Stunden-Test anfordern. So prüfen Sie Sender und Bildqualität auf Ihrem eigenen Gerät und mit Ihrer eigenen Verbindung, ganz ohne Zahlungsdaten. Senden Sie das Formular auf der Kontaktseite ab, und wir schicken Ihnen Ihren Testzugang.",
          "Wenn Sie zufrieden sind, wählen Sie ein Paket über 1, 3, 6 oder 12 Monate. Sie zahlen einmalig für den gewählten Zeitraum. Ein kurzes Paket ist ein einfacher Weg, den Dienst kennenzulernen, ein längeres kostet pro Monat weniger. Unser Support antwortet rund um die Uhr auf Englisch, Französisch, Niederländisch und Deutsch.",
        ],
      },
    ],
  },
};
