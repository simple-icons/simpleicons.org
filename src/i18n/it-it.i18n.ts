import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'Potrebbe essere bloccato da un blocco pubblicità o temporaneamente non disponibile.',
		label: 'Sostieni Simple Icons',
		loading: 'Un piccolo spazio per il sostegno',
		support:
			'Gli annunci aiutano a sostenere Simple Icons. Grazie per la comprensione.',
		unavailable: 'Qui normalmente apparirebbe un annuncio',
	},
	catalog: {
		loadError: 'Impossibile caricare le icone. Riprova.',
		loading: 'Caricamento',
		searchError: 'Impossibile cercare nell’elenco delle icone. Riprova.',
	},
	cdn: {
		autoViewbox: 'Adatta il viewBox all’icona',
		brandColor: 'Colore del marchio',
		build: "Crea l'URL per la tua icona",
		buildHint:
			'Personalizza la tua icona e copia il risultato nel tuo progetto.',
		color: 'Colore in modalità chiara',
		colorDescription:
			'Facoltativo. Utilizzare un valore esadecimale di 3, 4, 6 o 8 cifre o un nome di colore CSS. Un valore vuoto o non valido ripristina il colore del marchio.',
		colorHint:
			'Inserire un valore esadecimale senza # o un nome di colore CSS. Lasciare entrambi i campi vuoti per utilizzare il colore del marchio. Inserire _ per utilizzare il colore del marchio in una modalità.',
		customExample: 'CSS nomi di colore',
		dark: 'Scuro',
		darkColor: 'Colore in modalità scura',
		darkDescription:
			'Colore opzionale per prefers-color-scheme: dark. Utilizzare _ per il colore del marchio in entrambe le modalità.',
		defaultExample: 'Colore del marchio',
		description: "Un'icona. Un URL. Pronti all'uso.",
		elsewhere: 'Altri usi',
		elsewhereHint:
			'Portare icone di marca nei vostri strumenti di tutti i giorni. Copiare un URL dal costruttore di cui sopra, o iniziare con uno di questi esempi.',
		examples: 'Alcuni modi per usarlo',
		examplesHint: 'Scegli un esempio per provarlo nel costruttore.',
		format: 'Formato del codice',
		github: 'Visualizza su GitHub',
		intrinsicSize: 'Predefinito',
		intro:
			'Utilizzare Simple Icons ovunque con un URL. Personalizza i colori e le dimensioni per temi chiari e scuri. Non è richiesta alcuna installazione.',
		invalid:
			"Utilizzare solo lettere e numeri nell'identificatore dell'icona. Inserisci un intero positivo per le dimensioni o lascialo vuoto.",
		legal:
			'Prima di utilizzare le icone, si prega di leggere il disclaimer legale Simple Icons.',
		light: 'Chiaro',
		loadError:
			"Non può caricare questa icona. Controllare l'identificatore o riprovare.",
		loading: 'Icona di caricamento...',
		open: 'Aprire SVG',
		openScreenshot: 'Aprire lo screenshot a dimensione intera',
		output: 'Utilizzare questa icona',
		parameters: "parametri dell'URL",
		parametersHint: 'Un URL con parametri opzionali.',
		previewHint:
			"Confronta le due versioni. L'URL adatta i colori al tema del sistema.",
		readme: 'Documentazione completa',
		sameColor: 'Come in modalità chiara',
		size: 'Dimensioni (px)',
		sizeDescription:
			'Facoltativo. Utilizzare ?size=24 per modificare le dimensioni senza cambiare le proporzioni. Combina diversi parametri con &.',
		sizeExample: 'Adatta e ridimensiona',
		slug: 'Identificatore di icona (slug)',
		slugDescription:
			"L'identificatore dell'icona, per esempio simpleicons o github. Clicca sul nome di un'icona nella galleria per trovarla.",
		slugHint:
			"Cerca per marca o inserisci l'identificatore dell'icona, ad esempio simpleicons.",
		terminal: 'Terminale',
		terminalBasic: 'Colore del marchio · viewBox',
		terminalFit: 'Adatta il viewBox all’icona',
		terminalSized: 'Adatta il viewBox all’icona · 48 px',
		themeExample: 'Chiaro / Scuro',
		traffic: {
			dataServed: 'Dati trasferiti',
			period: 'Ultimi 30 giorni',
			requests: 'richieste HTTP',
			uniqueVisitors: 'visitatori unici',
		},
		usageNavigation: "Scegli una guida d'uso",
		usages: {
			kando: {
				description:
					'Personalizza il marchio e il colore delle icone nei menu radiali.',
				imageAlt:
					"Il raccoglitore icona di Kando utilizzando Base64 / URL per visualizzare un'icona bianca GitHub in un menu radiale.",
				link: 'Guida tema icona di Kando',
				steps: [
					"Aprire l'editor di menu Kando, selezionare una voce di menu e aprire il raccoglitore icona.",
					'Scegliere Base64 / URL dal menu a tendina.',
					'Incolla l’URL del CDN e conferma. Per modificare il colore dell’icona bianca di GitHub, sostituisci white con un valore esadecimale o un nome di colore CSS.',
				],
				tip: 'Kando include temi monocromatici e colorati Simple Icons. Utilizzare un URL CDN per impostare il colore da soli.',
			},
			notion: {
				description:
					"Dare pagine, progetti e callouts un'icona di marca riconoscibile.",
				imageAlt:
					'La finestra di dialogo personalizzato-icon di Notion con un URL Simple Icons CDN nel campo image-link.',
				link: 'Guida icona della pagina di Notion',
				steps: [
					"Nella parte superiore di una pagina Notion, scegliere Aggiungi icona o fare clic sull'icona della pagina esistente.",
					"Aprire il caricamento dell'immagine o la scheda di immagine personalizzata, quindi incollare un URL dell'immagine CDN nel campo del collegamento.",
					"Confermare l'immagine per utilizzarla come icona della pagina. Per un'immagine all'interno della pagina, digitare /image e utilizzare lo stesso URL.",
					"Per modificare l'icona di un callout, fare clic sull'icona e utilizzare lo stesso link immagine.",
				],
				tip: "Questo esempio utilizza prefers-color-scheme. Per un colore fisso, utilizzare /simpleicons/111 per un'icona scura o /simpleicons/eee per un'icona leggera.",
			},
			raycast: {
				description:
					"Trova un'icona e copia il suo link CDN senza lasciare la tastiera.",
				imageAlt:
					"L'estensione Brand Icons che mostra una griglia ricercabile di icone di marca in Raycast.",
				link: "Ottieni l'estensione Raycast",
				steps: [
					"Installare l'estensione Brand Icons – simpleicons.org dalla Raycast Store.",
					'Aprire Raycast e eseguire Search Brand Icons per trovare un marchio.',
					"Aprire le azioni dell'icona selezionata e copiare il link cdn.simpleicons.org. Incollalo nella tua app o progetto.",
				],
				tip: "L'estensione consente anche di visualizzare e copiare i colori della fonte e del marchio SVG, e ispezionare le linee guida, le fonti e le licenze.",
			},
			terminal: {
				description:
					'Visualizza icone in linea in iTerm2 utilizzando la sua utility imgcat.',
				imageAlt:
					"Tre comandi imgcat che visualizzano l'icona Go con il suo viewBox predefinito, un viewBox montato e una dimensione più grande.",
				link: 'iTerm2 · imgcat',
				steps: [
					'Utilizzare iTerm2 e ottenere lo script imgcat collegato nella sua documentazione ufficiale di inline-image.',
					'Eseguire uno dei comandi qui sotto. Ogni fetches una SVG direttamente dalla CDN e lo visualizza nel terminale.',
				],
				tip: "Utilizzare i segni di quotazione intorno all'URL in modo che la shell interpreti & come parte dell'URL. Questi esempi richiedono imgcat e un terminale in grado di visualizzare le immagini.",
			},
		},
		viewboxDescription:
			"Facoltativo. Utilizzare ?viewbox=auto per adattare lo viewBox alla forma dell'icona al posto del quadrato predefinito.",
		viewboxHint:
			'Rimuovere lo spazio vuoto per una dimensione visiva coerente.',
	},
	controls: {
		cdnSource: 'Codice sorgente di Simple Icons CDN',
		iconLibrarySource: 'Codice sorgente della libreria Simple Icons',
		legalDisclaimer: 'Avviso legale',
		websiteSource: 'Codice sorgente del sito web',
	},
	font: {
		about: 'A proposito di questo strumento',
		aboutTitle: 'Perché dare più spazio a un’icona?',
		align: 'Allineamento',
		areaHelp:
			'Unicode si riserva tre aree di uso privato per caratteri personalizzati. Un carattere decide quale icona visualizza ciascun codice.',
		ascent: 'Ascendente',
		auto: 'Larghezza automatica',
		aware:
			'Ho modificato kitty per misurare i glifi di Simple Icons Fit. L’autore di kitty ha fatto notare un problema. Via SSH la shell remota non vede il mio font locale. Se conta una cella e kitty ne usa cinque, dove ridisegnerà la versione?',
		awareDemo: 'Ratatui demo',
		baseline: 'Linea di base',
		bmp: 'Il piano multilingue di base contiene punti di codice privato 6400. Usalo per applicazioni che supportano solo quattro cifre esadecimali.',
		boxGuide:
			"La scatola mostra la larghezza e l'allineamento dell'icona prima delle regolazioni orizzontali e verticali.",
		building: 'Costruire font...',
		cap: 'Centro delle maiuscole',
		capHeight: 'Altezza delle maiuscole',
		cell: 'Larghezza della cella',
		cells: 'celle',
		codeHelp:
			"Volate verso l'intera cella più vicina per le reti terminali. Larghi loghi si restringono a 7 celle per impostazione predefinita.",
		codeNote:
			'Code utilizza celle intere. La larghezza di default è di mezzo em. Regolare la larghezza della cella nelle impostazioni del carattere per corrispondere al terminale.',
		compare: 'Confronta',
		conflicts: 'duplicare i punti di codice',
		content: 'Contenuto del carattere',
		copy: 'Copia icona carattere',
		cover: 'Arrotondare fino a celle intere',
		custom: 'Inizio personalizzato...',
		customHelp:
			"Inserire un inizio esadecimale all'interno di una zona. L'ultimo codice segue dal conteggio dell'icona. Selezionare un carattere per verificare i conflitti.",
		descent: 'Discendente',
		doubleNote:
			'Alcuni terminali consentono di impostare caratteri ambigui a due celle.',
		download: 'Scarica',
		drop: 'Trascinare un file TTF o OTF statico qui per combinare i font. I file rimangono sul dispositivo.',
		em: '1 em',
		end: 'Fine',
		estimated: 'Valore stimato',
		example: 'Esempio in contesto',
		experimental: 'Sperimentale',
		exportDetails: "Informazioni sull'esportazione",
		file: 'File aperto',
		fileError:
			'Non poteva leggere questo carattere. Prova un altro file TTF o OTF.',
		fit: "Adapt all'icona",
		fitHelp:
			'La larghezza segue la forma dell’icona. I loghi ampi tengono la loro altezza accanto al testo.',
		fitNote:
			"Il terminale può rotondere larghezze frazionarie o tagliare parte dell'icona.",
		fontError:
			'Non poteva generare il carattere. Controllare le impostazioni del carattere o ripristinare il layout.',
		fontFamily: 'Famiglia di caratteri',
		format: 'Formato',
		free: 'Nessun conflitto con il carattere di riferimento.',
		grid: 'Griglia',
		guide: 'Riferimento Unicode',
		guides: 'Linee guida',
		halfGrid: 'Griglia · ½ em',
		icons: 'icone',
		iconsOnly: 'Solo le icone',
		intro:
			'Allineare il carattere icona con il carattere di testo o combinare i due caratteri in un unico file.',
		invalid: 'Controllare le impostazioni del carattere evidenziate.',
		invalidCells:
			'Inserire un intero positivo o lasciare il campo vuoto per larghezza illimitata.',
		invalidRange:
			'Inserire un inizio esadecimale che si adatta a tutte le icone in una zona di uso privato.',
		keepIcons: 'Utilizzare le icone invece',
		keepText: 'Mantenere caratteri originali',
		layout: 'Disposizione delle icone',
		learn: "FAQ sull'uso privato di Unicode",
		license:
			"Controllare che la licenza del carattere consente modifiche e l'uso previsto.",
		line: 'Centro della linea',
		lineGap: 'Interlinea',
		loading: 'Leggere il carattere...',
		lookupExample: 'Simple Icons Code con l’intervallo Unicode predefinito',
		lookupTitle: 'E se bastasse lo slug?',
		lookupVision:
			'I metadati sperimentali SIFM di ogni font esportato associano già gli slug ai punti di codice Unicode. Vorrei che bastasse chiedere «go» al terminale per ottenere dal font installato il punto di codice e la larghezza consigliata. Nessuno dovrebbe scrivere uno script della shell per leggere un font.',
		maxCells: 'Celle max per icona',
		measurement:
			'Le metriche monospaziali di sistema sono stime. Aprire un file di carattere per metriche esatte.',
		merged: 'Font unito',
		mergeError:
			'Non potrebbe fondere questo carattere. Provare un carattere statico diverso o esportare icone solo.',
		mergeWarning:
			'Per i punti di codice condivisi, il carattere selezionato prende la priorità. Altri codici rimangono invariati.',
		metadataHelp:
			'Ogni carattere contiene Simple Icons Font Metadata (SIFM), un record JSON nella tabella di meta OpenType. Il campo icone associa ogni identificatore al suo codice Unicode, anche per intervalli personalizzati.',
		metadataMerge:
			"Se si mantiene il carattere originale del carattere di riferimento in un conflitto, l'icona corrispondente non è inclusa nell'elenco.",
		metadataTitle: "Trova un'icona dal suo identificatore",
		metrics: 'Metriche del font',
		monospace: 'Font a spaziatura fissa di sistema',
		nearestEm: 'Più vicino a 1 em',
		needFont: 'Selezionare una TTF statica o OTF per fondersi.',
		none: 'Nessun carattere corrispondente',
		offsetX: 'offset orizzontale',
		offsetY: 'Compensazione verticale',
		omitted: 'Omesso da questa esportazione',
		one: 'Larghezza singola (1 cella)',
		oneCell: '1 cella',
		origin:
			'Volevo che il logo Go nel prompt della shell fosse leggibile quanto la versione accanto. In due celle era minuscolo. Cinque erano perfette.',
		original: 'Simple Icons',
		originalHelp:
			'Utilizzare il valore di partenza corrente di Simple Icons Font per la compatibilità con la stessa versione.',
		planeA:
			'Il piano 15 offre altri 65.534 punti di codice se il piano 16 è già in uso.',
		planeB:
			'Il piano 16 ha 65.534 punti di codice. Qui cerchiamo prima un blocco libero per tutte le icone.',
		preview: 'Anteprima in tempo reale',
		promptExample:
			'Lo stesso carattere Go in un prompt shell, utilizzando due e cinque colonne.',
		protocol: 'Documentazione OSC 66',
		provided:
			'Ha suggerito di lasciare che il font consigli una larghezza. In fase di compilazione l’app può leggerla da Simple Icons Code, prevedere cinque celle per Go e richiederle con OSC 66. Funziona con kitty senza modifiche. Pochi terminali supportano OSC 66 e su una riga il limite è di sette celle.',
		providedDemo: 'OSC 66 demo',
		purpose:
			'Ho creato questo strumento per aiutare i terminali a dare a ogni icona lo spazio necessario, mantenendo un solo carattere quando la si copia.',
		range: 'Gamma Unicode',
		reference: 'Font di riferimento',
		regularHelp:
			'Ogni icona prende due celle. Usalo per allineare le icone in un elenco.',
		releaseHelp:
			"Ogni codice è la somma del valore di partenza e la posizione dell'icona nell'elenco. L'aggiunta o la rimozione di icone può cambiare i codici successivi. Organizziamo di assegnare codici permanenti alle icone. Fino ad allora, utilizzare la stessa versione del carattere e l'elenco icona.",
		releases: "Cosa succede nell'aggiornamento?",
		remapped: 'Utilizzare i nuovi codici di carattere con questo carattere.',
		reset: 'Ripristino',
		restore: 'Utilizzare il sistema predefinito',
		sample: 'icona del campione',
		search: 'Cerca font installati',
		seven: '7 celle',
		shareFeedback: 'Condividi risultati o idee',
		size: 'Dimensione icona',
		start: 'Inizio (esadecimale)',
		status: 'Tutte le funzioni di questa pagina sono sperimentali.',
		storyCredit: 'Storia raccontata da {}',
		style: 'Variante del font',
		suggest: "Utilizzare l'inizio suggerito",
		system: 'Fonti di sistema',
		systemError:
			'I caratteri locali non sono disponibili. Aprire invece un file TTF o OTF.',
		terminalCheck: 'Controllare la compatibilità con OSC 66',
		terminalCompatibility: 'Compatibilità del terminale',
		terminalHelp: 'Utilizzo di Code in un terminale',
		terminalNote:
			"Trova l'identificatore dell'icona in SIFM.icons e il suo glifo in cmap. Dividere la larghezza in hmtx da SIFM.cellWidth. Per una singola riga con OSC 66, utilizzare al massimo 7 celle per icona. Utilizzare lo stesso numero per il layout e il parametro w.",
		terminalProtocol:
			"Le applicazioni possono richiedere più celle con OSC 66. I terminali kitty e Contour supportano questo protocollo. Il terminale foot supporta solo le richieste di larghezza. Nei nostri test, Rex (server 1.0.1), iTerm2 3.7.11beta2 e Ghostty 1.4.0 ignoravano la sequenza e non mostravano l'icona.",
		terminalResult:
			"Se B appare direttamente sotto 7, la larghezza è corretta. Se la seconda linea visualizza AB, il terminale ignorava la sequenza. In questo caso utilizzare un'etichetta di testo.",
		terminalSupport:
			'Prova la larghezza e indica terminale, versione e colonna della B. Se sviluppi un terminale o una shell, come implementeresti la ricerca via SSH?',
		terminalTest:
			'Eseguire questo comando in Bash o Zsh per riservare cinque celle per X. Non hai bisogno di un carattere icona.',
		terminalWidths:
			'Il browser utilizza le larghezze specificate nel carattere. Molti terminali si riservano solo una o due celle per icona. Confronta il logo Go in due e cinque celle con la stessa dimensione del carattere.',
		top: 'Ascendente',
		tryCode: 'Anteprima · Code · 7 celle',
		tryFit: 'Anteprima · Fit',
		two: 'Doppia larghezza (2 celle)',
		unitsPerEm: 'Unità per em',
		unlimited: 'Illimitata',
		unsupported:
			'La fusione richiede una statica TTF o OTF senza glifi di colore.',
		useReference: 'Applicare le metriche di riferimento',
		variantExample:
			'Icona Go con impostazioni predefinite e mezzo em per cella.',
		variantHelp:
			'Ogni variante inizia con una regola di larghezza diversa. Puoi personalizzare tutti e tre.',
		versionNotice:
			'Gli aggiornamenti possono cambiare quale icona visualizza un codice.',
		warning:
			'Questi codici esistono anche nel carattere di riferimento. Dare priorità a Simple Icons per questi personaggi. I codici originali rimangono invariati.',
		width: 'Larghezza',
		widthNote:
			'I terminali possono ancora trattare ogni icona come una colonna.',
		x: 'Centro di lettere minuscole',
		xHeight: 'x-height',
	},
	footer: {
		iconMissing: "Manca un'icona?",
		iconOutdated: 'Icona obsoleta?',
		line1:
			'Un progetto {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} mantenuto da {contributori di Simple Icons|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Usa {GitHub|https://github.com/simple-icons/simple-icons} per richieste, correzioni e contributi.',
		line3:
			'Grazie alle vostre donazioni su {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Fatto con ❤️ su GitHub',
		reportOutdated: "Segnala un'icona obsoleta",
		submitRequest: 'Invia una richiesta',
	},
	global: {
		clearSearch: 'Cancella ricerca',
		close: 'Chiudi',
		preview: 'Anteprima',
		retry: 'Riprova',
		settings: 'Impostazioni',
	},
	header: {
		iconPreviewer: 'Generatore di anteprime',
		openGraphGenerator: 'Generatore OpenGraph',
	},
	magnets: {
		allIcons: 'Tutte le icone',
		baseBorder: 'Base / bordo',
		baseColor: 'Colore della base',
		baseThickness: 'Spessore della base',
		bevel: 'Smussati',
		blackWhite: 'Bianco e nero',
		brandWhite: 'Marca su bianco',
		building: 'Generazione…',
		chooseIcon: 'Scegli un’icona',
		circle: 'Cerchio',
		circleDesc: 'Base circolare',
		components:
			'La base ha {} parti separate. Aumenta il bordo o scegli una base quadrata o circolare per unirle.',
		customize: 'Personalizza ed esporta',
		diameter: 'Diametro',
		exportCredit: 'Esportazione 3MF con {}',
		exportError: 'Esportazione non riuscita. Riprova.',
		exporting: 'Esportazione…',
		exportMagnet: 'Esporta magnete',
		favorites: 'Icone in evidenza',
		filled: 'Gli spazi chiusi vengono riempiti con il colore della base.',
		format3mf: '3MF · Parti colorabili',
		formatPng: 'PNG · Trasparente',
		formatStl: 'STL · Modello unito',
		formatSvg: 'SVG · Vettoriale',
		front: 'Frontale',
		frontHint: 'Vista frontale · Corrisponde ai contorni esportati',
		frontLabel: 'Vista frontale del magnete {}',
		help: 'Come funziona',
		helpBack:
			'Incolla un foglio magnetico sul retro piatto. Il peso è stimato per PLA.',
		helpExport:
			'Apri il 3MF come progetto Bambu Studio per colorare ogni Logo part. Controlla la stampante prima dello slicing. STL è unito e senza colori.',
		helpIntro:
			'Scegli un’icona e modifica forma, dimensioni e colori. La base predefinita è di 3 mm e il rilievo di 1 mm.',
		helpOutline:
			'Il contorno aggiunge un bordo di 2,5 mm e riempie gli spazi chiusi. Le basi quadrate e circolari permettono spostamenti in millimetri.',
		horizontal: 'Spostamento orizzontale',
		horizontalHint: 'Negativo: sinistra · Positivo: destra',
		icon: 'Icona',
		iconColor: 'Colore dell’icona',
		iconCount: 'Icone: {}',
		iconScale: 'Scala dell’icona',
		longestSide: 'Lato più lungo',
		magnetStyle: 'Stile del magnete',
		maintainerCredit:
			'Creato e mantenuto con ♥ da {}, membro del team Simple Icons.',
		miter: 'A punta',
		modelError:
			'Impossibile generare il modello. Regola le impostazioni e riprova.',
		name: 'Magneti 3D',
		next: 'Pagina successiva',
		noContours: 'L’icona non contiene contorni chiusi utilizzabili.',
		orbit: 'Trascina per ruotare · Scorri per ingrandire',
		outline: 'Contorno',
		outlineDesc: 'Segue l’icona',
		outlineHint: 'Predefinito: 2,5 mm.',
		outlineJoin: 'Giunzione degli angoli',
		outlineWidth: 'Larghezza del bordo',
		overhang:
			'L’icona supera la base. Riduci la scala, regola lo spostamento o cambia la forma della base.',
		parts: 'Base + {} parti dell’icona · Assegna i colori in Bambu Studio',
		pathCredit: 'Suddivisione dei tracciati con {}',
		pngHint: 'Sfondo trasparente · Lato maggiore di 2048 px',
		position: 'Posizione dell’icona',
		positionHint: 'Regola il centro visivo.',
		presets: 'Preimpostazioni',
		previewLabel: 'Anteprima 3D del magnete. Trascina per ruotare.',
		previewUnavailable:
			'Anteprima 3D non disponibile. Passa alla vista frontale. Puoi comunque esportare.',
		previous: 'Pagina precedente',
		printThickness: 'Spessore di stampa',
		radius: 'Raggio degli angoli',
		ready: '{} pronto',
		recenter: 'Centra',
		reliefHeight: 'Altezza del rilievo',
		resetOffsets: 'Azzera spostamenti',
		resetView: 'Ripristina vista',
		results: 'Risultati',
		round: 'Arrotondati',
		searchIcons: 'Cerca icone',
		size: 'Dimensioni',
		sizeShape: 'Dimensioni e forma',
		square: 'Quadrato arrotondato',
		squareDesc: 'Angoli morbidi',
		stlHint: 'Senza colori · Importa in millimetri',
		svgHint: 'Dimensioni reali in millimetri · Contorni di base e icona',
		swap: 'Scambia',
		thickness: 'Spessore',
		trySearch: 'Prova un altro nome di marca',
		value: 'Valore di {}',
		vertical: 'Spostamento verticale',
		verticalHint: 'Negativo: basso · Positivo: alto',
		view3d: 'Vista 3D',
		weight: 'Peso stimato',
		whiteBrand: 'Bianco sul colore della marca',
	},
	modal: {
		aliases: 'Nomi alternativi',
		color: 'Colore',
		copied: '{} copiato negli appunti',
		copy: 'Copia {}',
		download: 'Scarica',
		guidelines: 'Linee guida',
		license: 'Licenza',
		source: 'Fonte',
		sourceAndGuidelines: 'Fonte e linee guida',
		svgColored: 'Scarica SVG colorato',
		svgPath: 'Solo tracciato',
		svgPlain: 'SVG monocromatico',
		title: 'Marca',
	},
	openGraph: {
		apply: 'Applica modifiche',
		canvas: 'Impostazioni dell’area di disegno',
		clipboardUnavailable:
			'Questo browser non consente di copiare immagini. Scarica l’immagine.',
		copied: 'Immagine copiata negli appunti',
		copy: 'Copia immagine',
		copyError:
			'Impossibile copiare l’immagine. Controlla i permessi degli appunti o scaricala.',
		description: 'Crea un’immagine da condividere con Simple Icons.',
		download: 'Scarica {}',
		downloaded: 'Immagine scaricata',
		export: 'Esporta immagine',
		exportError: 'Impossibile esportare l’immagine. Riprova.',
		exportHint:
			'I download usano le dimensioni originali dell’area di disegno. Le immagini vengono copiate come PNG.',
		format: 'Formato del file',
		gap: 'Spaziatura',
		height: 'Altezza',
		invalidSettings:
			'Usa dimensioni di 128–4096 px, icone di 8–256 px e spaziature di 0–256 px. L’icona con i suoi margini deve rientrare nell’area di disegno.',
		loading: 'Caricamento delle icone…',
		originalSize: 'Esportazione alle dimensioni originali',
		preview: 'Anteprima',
		reset: 'Ripristina',
		shuffleIcons: 'Ordina casualmente',
		size: 'Dimensione delle icone',
		width: 'Larghezza',
	},
	preview: {
		available: 'disponibili su simpleicons.org',
		brand: 'Marca',
		centered: 'L’icona deve essere centrata in (12, 12).',
		collinear: 'Rimuovi il segmento collineare ridondante.',
		copyScreenshot: 'Copia anteprima',
		downloadSvg: 'Scarica SVG',
		exportError: 'Impossibile esportare l’immagine. Riprova.',
		fix: 'Correggi',
		iconCount: '{} icone di marchi in SVG',
		imageTitle: 'Anteprima di {}',
		invalidFile: 'Carica un file SVG contenente un tracciato.',
		invalidPath:
			'Inserisci un tracciato SVG valido con dimensioni diverse da zero.',
		loadError: 'Impossibile caricare le icone. Riprova.',
		moreSuggestions: 'Altri suggerimenti',
		negativeZero: 'Sostituisci lo zero negativo con zero.',
		path: 'Tracciato',
		precision: 'Usa al massimo tre cifre decimali.',
		savePreview: 'Salva anteprima',
		show: 'Mostra',
		size: 'Il lato più lungo dell’icona deve misurare 24px.',
		uploadSvg: 'Carica SVG',
	},
	search: {
		noIconsFound: 'Nessuna icona trovata',
		searchByBrand: 'Ricerca per marchio...',
	},
	settings: {
		actual: 'Colori originali',
		actualTooltip:
			'Mostra i colori originali delle icone. Alcuni potrebbero essere poco visibili.',
		contrast: 'Contrasto',
		contrastTooltip:
			'Regola i colori delle icone troppo simili a quello dello sfondo.',
		language: 'Cambia lingua',
		reset: 'Ripristina',
		themeAuto: 'Combinazione di colori del sistema',
		themeDark: 'Tema scuro',
		themeLight: 'Tema leggero',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} icone SVG per i marchi più popolari',
		share: 'Condividi questo',
		yourMastodonInstance: 'La tua istanza Mastodon',
	},
	thirdParties: {
		extensions: 'Estensioni',
		libraries: 'Librerie',
	},
};

export default translation;
