import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description: 'Annonsen kan være blokkert eller midlertidig utilgjengelig.',
		label: 'Støtt Simple Icons',
		loading: 'Litt plass til støtte',
		support: 'Annonser bidrar til å støtte Simple Icons. Takk for forståelsen.',
		unavailable: 'Her ville det vanligvis vært en annonse',
	},
	catalog: {
		loadError: 'Kunne ikke laste ikonene. Prøv igjen.',
		loading: 'Laster',
		searchError: 'Kunne ikke søke i ikonlisten. Prøv igjen.',
	},
	cdn: {
		autoViewbox: 'Tilpass viewBox til ikonet',
		brandColor: 'Merkefarge',
		build: 'Opprett URL-adressen for ikonet ditt',
		buildHint: 'Tilpass ikonet og kopier resultatet til prosjektet.',
		color: 'Farge i lys modus',
		colorDescription:
			'Valgfritt. Bruk en heksadesimal verdi på 3, 4, 6 eller 8 siffer eller et CSS-fargenavn. En tom eller ugyldig verdi gjenoppretter merkefargen.',
		colorHint:
			'Angi en heksadesimal verdi uten # eller et CSS fargenavn. La begge feltene være tomme for å bruke merkefargen. Skriv inn _ for å bruke merkefargen i én modus.',
		customExample: 'CSS fargenavn',
		dark: 'Mørk',
		darkColor: 'Farge i mørk modus',
		darkDescription:
			'Valgfri farge for prefers-color-scheme: dark. Bruk _ for merkefargen i enten modus.',
		defaultExample: 'Merkefarge',
		description: 'Ett ikon. En URL. Klar til bruk.',
		elsewhere: 'Andre bruksområder',
		elsewhereHint:
			'Ta med merkevareikon i hverdagsverktøyene dine. Kopier en URL fra byggmesteren ovenfor, eller start med et av disse eksemplene.',
		examples: 'Noen måter å bruke det på',
		examplesHint: 'Velg et eksempel for å prøve det i byggmesteren.',
		format: 'Kodeformat',
		github: 'Vis på GitHub',
		intrinsicSize: 'Standard',
		intro:
			'Bruk Simple Icons hvor som helst med en URL. Tilpass farger og størrelse for lyse og mørke temaer. Ingen installasjon er nødvendig.',
		invalid:
			'Bruk bare bokstaver og tall i ikonidentifikatoren. Skriv inn et positivt heltall for størrelsen eller la det stå tomt.',
		legal:
			'Før du bruker ikoner, kan du lese Simple Icons lovlig ansvarsfraskrivelse.',
		light: 'Lys',
		loadError:
			'Klarte ikke laste dette ikonet. Sjekk identifikatoren eller prøv igjen.',
		loading: 'Laster inn ikon...',
		open: 'Åpne SVG',
		openScreenshot: 'Åpne skjermbilde i full størrelse',
		output: 'Bruk dette ikonet',
		parameters: 'URL-parametre',
		parametersHint: 'En URL med valgfrie parametere.',
		previewHint:
			'Sammenlign de to versjonene. URLen tilpasser fargene til systemtemaet.',
		readme: 'Full dokumentasjon',
		sameColor: 'Som i lys modus',
		size: 'Størrelse (px)',
		sizeDescription:
			'Valgfritt. Bruk ?size=24 til å endre størrelsen uten å endre andelene. Kombiner flere parametre med &.',
		sizeExample: 'Tilpass og endre størrelse',
		slug: 'Ikonidentifikator (slug)',
		slugDescription:
			'Ikonidentifikatoren, for eksempel simpleicons eller github. Klikk på navnet på et ikon i galleriet for å finne det.',
		slugHint:
			'Søk etter merkevare eller skriv inn ikonidentifikatoren, for eksempel simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Merkefarge · viewBox',
		terminalFit: 'Tilpass viewBox til ikonet',
		terminalSized: 'Tilpass viewBox til ikonet · 48 px',
		themeExample: 'Lys / Mørk',
		traffic: {
			dataServed: 'Dataoverføring',
			period: 'Siste 30 dager',
			requests: 'HTTP-forespørsler',
			uniqueVisitors: 'unike besøkende',
		},
		usageNavigation: 'Velg en brukerveiledning',
		usages: {
			kando: {
				description: 'Tilpass merket og fargen på ikoner i radialmenyene.',
				imageAlt:
					'Kandos ikonvelger ved hjelp av Base64 / URL til å vise et hvitt GitHub-ikon i en radialmeny.',
				link: 'Kandos ikontemaguide',
				steps: [
					'Åpne Kandos menyredigering, velg et menyelement og åpne ikonvelgeren.',
					'Velg Base64 / URL fra rullegardinen i ikontemaet.',
					'Lim inn CDN-adressen og bekreft. Bytt ut white med en heksadesimalverdi eller et CSS-fargenavn for å endre fargen på det hvite GitHub-ikonet.',
				],
				tip: 'Kando inkluderer monokrom og fargede Simple Icons temaer. Bruk en CDN URL til å angi fargen selv.',
			},
			notion: {
				description:
					'Gi sider, prosjekter og callouts et gjenkjennelig merkeikon.',
				imageAlt:
					'Notions egendefinerte ikon-dialog med en Simple Icons CDN-URL i bildelink-feltet.',
				link: 'Notions sideikonguide',
				steps: [
					'Øverst på en Notion-side velger du Legg til ikon eller klikker på det eksisterende sideikonet.',
					'Åpne bildeopplastings- eller egendefinert bildefane, og lim deretter inn en CDN-bildeadresse i lenkefeltet.',
					'Bekreft bildet til å bruke det som sideikonet. Skriv inn /image og bruk samme URL.',
					'Hvis du vil endre ikonet for en oppkalling, klikker du på ikonet og bruker den samme bildelenken.',
				],
				tip: 'Dette eksemplet bruker prefers-color-scheme. For en fast farge, bruk /simpleicons/111 for et mørkt ikon eller /simpleicons/eee for et lysikon.',
			},
			raycast: {
				description:
					'Finn et ikon og kopier dens CDN-kobling uten å forlate tastaturet.',
				imageAlt:
					'Brand Icons-utvidelsen viser et søkbart rutenett av merkeikoner i Raycast.',
				link: 'Få Raycast-utvidelsen',
				steps: [
					'Installer Brand Icons – simpleicons.org-utvidelsen fra Raycast Store.',
					'Åpne Raycast og kjør Search Brand Icons for å finne et merke.',
					'Åpne det valgte ikonets handlinger og kopier dens cdn.simpleicons.org link. Lim den inn i appen eller prosjektet.',
				],
				tip: 'Utvidelsen lar deg også vise og kopiere SVG kilde- og merkefarger, og inspisere retningslinjer, kilder og lisenser.',
			},
			terminal: {
				description: 'Vis ikoner i iTerm2 ved hjelp av sin imgcat verktøy.',
				imageAlt:
					'Tre imgcat-kommandoer som viser Go-ikonet med sin standard viewBox, en montert viewBox og en større størrelse.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Bruk iTerm2 og få imgcat-skriptet koblet i sin offisielle inline-bildedokumentasjon.',
					'Kjør en av kommandoene nedenfor. Hver henter en SVG direkte fra CDN og viser den i terminalen.',
				],
				tip: 'Bruk sitatmerker rundt URL-adressen slik at skallet tolker & som en del av URLen. Disse eksemplene krever imgcat og en terminal som kan vise bilder.',
			},
		},
		viewboxDescription:
			'Valgfritt. Bruk ?viewbox=auto for å tilpasse viewBox til figuren på ikonet i stedet for standard kvadrat.',
		viewboxHint: 'Fjern tomrom for en konsistent visuell størrelse.',
	},
	controls: {
		cdnSource: 'Kildekode for Simple Icons CDN',
		iconLibrarySource: 'Kildekode for Simple Icons-biblioteket',
		legalDisclaimer: 'Juridisk ansvarsfraskrivelse',
		websiteSource: 'Kildekode for nettstedet',
	},
	font: {
		about: 'Om dette verktøyet',
		aboutTitle: 'Hvorfor gi et ikon mer plass?',
		align: 'Justering',
		areaHelp:
			'Unicode reserverer tre private-bruk områder for tilpassede tegn. En font bestemmer hvilket ikon hver kode viser.',
		ascent: 'Overlengde',
		auto: 'Automatisk bredde',
		aware:
			'Jeg endret kitty slik at den målte tegnformene i Simple Icons Fit. Utvikleren av kitty pekte på et problem. Via SSH ser ikke skallet den lokale skrifttypen min. Hvis skallet teller én celle og kitty bruker fem, hvor skal skallet tegne versjonsnummeret på nytt?',
		awareDemo: 'Ratatui demo',
		baseline: 'Grunnlinje',
		bmp: 'Det grunnleggende flerspråklige flyet inneholder 6400 private kodepunkter. Bruk det for programmer som bare støtter fire heksadesimale siffer.',
		boxGuide:
			'Boksen viser bredden og justeringen av ikonet før horisontale og vertikale justeringer.',
		building: 'Bygge font...',
		cap: 'Midten av store bokstaver',
		capHeight: 'Høyde på store bokstaver',
		cell: 'Cellbredde',
		cells: 'celler',
		codeHelp:
			'Bredde runder til nærmeste hele celle for terminalnett. Bredde logoer krympe for å passe 7 celler som standard.',
		codeNote:
			'Code bruker hele celler. Standardbredden er en halv e. Juster cellebredden i skriftinnstillingene for å matche terminalen.',
		compare: 'Sammenligne',
		conflicts: 'Dupliserte kodepunkter',
		content: 'Skriftinnhold',
		copy: 'Kopier ikontegn',
		cover: 'Rund opp til hele celler',
		custom: 'Egendefinert start...',
		customHelp:
			'Skriv inn en HEXAL start i ett område. Den siste koden følger av ikonet tall. Velg en skrifttype for å sjekke etter konflikter.',
		descent: 'Underlengde',
		doubleNote: 'Noen terminaler lar deg sette tvetydige tegn til to celler.',
		download: 'Last ned',
		drop: 'Dra en statisk TTF eller OTF-fil her for å kombinere skrifttyper. Filene forblir på enheten din.',
		em: '1 em',
		end: 'Slutt',
		estimated: 'Estimert verdi',
		example: 'Eksempel i sammenheng',
		experimental: 'Eksperimentell',
		exportDetails: 'Eksporter detaljer',
		file: 'Åpne fil',
		fileError:
			'Kunne ikke lese denne skriften. Prøv en annen TTF eller OTF fil.',
		fit: 'Tilpass til ikonet',
		fitHelp:
			'Bredde følger ikonets form. Bredde logoer holder høyden ved siden av tekst.',
		fitNote:
			'Terminalen kan avrunde fraksjonelle bredder eller kutte av deler av ikonet.',
		fontError:
			'Kunne ikke opprette skriften. Kontrollere skriftinnstillingene eller tilbakestille layouten.',
		fontFamily: 'Skriftfamilie',
		format: 'Format',
		free: 'Ingen konflikter med referanseskrifttypen.',
		grid: 'Rutenett',
		guide: 'Unicode referanse',
		guides: 'Veiledningslinjer',
		halfGrid: 'Rutenett · ½ em',
		icons: 'ikoner',
		iconsOnly: 'Bare ikoner',
		intro:
			'Juster ikonskrifttypen med tekstskriften din eller kombiner de to skriftene i en enkelt fil.',
		invalid: 'Sjekk de uthevede skriftinnstillingene.',
		invalidCells:
			'Skriv inn et positivt heltall eller la feltet være tomt for ubegrenset bredde.',
		invalidRange:
			'Skriv inn en heksadesimal start som passer til alle ikoner i ett område for privat bruk.',
		keepIcons: 'Bruk ikoner i stedet',
		keepText: 'Behold opprinnelige tegn',
		layout: 'Ikonutforming',
		learn: 'Unicode privat bruk FAQ',
		license:
			'Kontroller at fontlisensen tillater endring og din tiltenkte bruk.',
		line: 'Senter for linjen',
		lineGap: 'Linjeavstand',
		loading: 'Lese skriften...',
		lookupExample: 'Simple Icons Code med standardområdet for Unicode',
		lookupTitle: 'Hva om det var nok med en slug?',
		lookupVision:
			'De eksperimentelle SIFM-metadataene i hver eksporterte skrift kobler allerede hver slug til et Unicode-kodepunkt. Jeg ønsker at en app skal kunne spørre terminalen om «go» og få kodepunktet og anbefalt bredde fra den installerte skrifttypen. Da slipper brukeren å skrive et eget skallskript for å lese filen.',
		maxCells: 'Maks celler per ikon',
		measurement:
			'Systemmonokrom metrikk er estimater. Åpne en fontfil for eksakte metrikk.',
		merged: 'Flettet skrift',
		mergeError:
			'Kunne ikke slå sammen denne skriften. Prøv en annen statisk skrift eller eksport ikoner.',
		mergeWarning:
			'For delte kodepunkter har det valgte tegnet prioritet. Andre koder er uendret.',
		metadataHelp:
			'Hver skrift inneholder Simple Icons Font Metadata (SIFM), en JSON-post i OpenType-metatabellen. Ikonfeltet forbinder hver identifikator med sin Unicode kodepunkt, selv for egendefinerte område.',
		metadataMerge:
			'Hvis du beholder det opprinnelige tegnet på referanseskriften i en konflikt, er det tilsvarende ikonet ikke inkludert i listen.',
		metadataTitle: 'Finn et ikon ved hjelp av dets identifikator',
		metrics: 'Skriftmål',
		monospace: 'Systemskrift med fast bredde',
		nearestEm: 'Nærmeste 1 em',
		needFont: 'Velg en statisk TTF eller OTF for å slå sammen.',
		none: 'Ingen samsvarende skrifter',
		offsetX: 'Vannrett forskyvning',
		offsetY: 'Vertikal forskyvning',
		omitted: 'Utsendt fra denne eksporten',
		one: 'Enkelt bredde (1 celle)',
		oneCell: '1 celle',
		origin:
			'Jeg ville at Go-logoen i ledeteksten skulle være like lett å lese som versjonsnummeret ved siden av. I to celler var den knøttliten. Fem passet perfekt.',
		original: 'Simple Icons',
		originalHelp:
			'Bruk gjeldende startverdi av Simple Icons Font for kompatibilitet med samme versjon.',
		planeA:
			'Plan 15 har ytterligere 65 534 kodepunkter hvis en annen skrift allerede bruker plan 16.',
		planeB:
			'Plan 16 har 65 534 kodepunkter. Vi leter først her etter en ledig blokk for alle ikonene.',
		preview: 'Direkte forhåndsvisning',
		promptExample:
			'Det samme Go-tegnet i en skallprompt, ved hjelp av to og fem kolonner.',
		protocol: 'OSC 66 dokumentasjon',
		provided:
			'Han foreslo at skrifttypen kunne anbefale en bredde. Når appen bygges, kan den lese bredden fra Simple Icons Code, sette av fem celler til Go og be om dem med OSC 66. Det fungerer i uendret kitty. Få terminaler støtter dette, og grensen på én linje er sju celler.',
		providedDemo: 'OSC 66 demo',
		purpose:
			'Jeg laget dette verktøyet for at flere terminaler skal kunne gi hvert ikon all plassen det trenger. Når du kopierer ikonet, er det fortsatt ett tegn.',
		range: 'Unicode rekkevidde',
		reference: 'Referanseskrift',
		regularHelp:
			'Hvert ikon tar to celler. Bruk den til å slå opp ikoner i en liste.',
		releaseHelp:
			'Hver kode er summen av startverdien og plasseringen av ikonet i listen. Legge til eller fjerne ikoner kan endre påfølgende koder. Vi planlegger å tildele permanente koder til ikonene. Bruk den samme versjonen av skriften og ikonlisten.',
		releases: 'Hva skjer med oppgradering?',
		remapped: 'Bruk de nye tegnkodene med denne skriften.',
		reset: 'Nullstill',
		restore: 'Bruk systemstandard',
		sample: 'Prøveikon',
		search: 'Søk installerte skrifttyper',
		seven: '7 celler',
		shareFeedback: 'Del resultater eller ideer',
		size: 'Ikonstørrelse',
		start: 'Start (heksadecimal)',
		status: 'Alle funksjonene på denne siden er eksperimentelle.',
		storyCredit: 'Fortalt av {}',
		style: 'Skriftvariant',
		suggest: 'Bruk foreslått start',
		system: 'Systemfonter',
		systemError:
			'Lokale skrifter er utilgjengelige. Åpne en TTF eller OTF-fil i stedet.',
		terminalCheck: 'Sjekk kompatibilitet med OSC 66',
		terminalCompatibility: 'Terminalkompatibilitet',
		terminalHelp: 'Bruk Code i en terminal',
		terminalNote:
			'Finn ikonidentifikatoren i SIFM.icons og dens glyf i cmap. Del bredden i hmtx med SIFM.cellWidth. For en enkelt rad med OSC 66, bruk på det meste 7 celler per ikon. Bruk det samme nummeret for utformingen og parameteren w.',
		terminalProtocol:
			'Søknader kan be om flere celler med OSC 66. Terminalene kitty og Contour støtter denne protokollen. Terminalen foot støtter kun breddeforespørsler. I våre tester ignorerte Rex (server 1.0.1), iTerm2 3.7.11beta2 og Ghostty 1.4.0 sekvensen og viste ikke ikonet.',
		terminalResult:
			'Hvis B vises rett under 7, er bredden riktig. Hvis den andre linjen viser AB, ignorerer terminalen sekvensen. I dette tilfellet bruker du en tekstetikett.',
		terminalSupport:
			'Test bredden og fortell hvilken terminal og versjon du bruker, og hvilken kolonne B havner i. Utvikler du en terminal eller et skall? Hvordan ville du gjort oppslaget via SSH?',
		terminalTest:
			'Kjør denne kommandoen i Bash eller Zsh for å reservere fem celler til X. Du trenger ikke en ikonskrift.',
		terminalWidths:
			'Nettleseren bruker breddene som er spesifisert i skriften. Mange terminaler reserverer bare én eller to celler per ikon. Sammenlign Go logoen i to og fem celler med samme skriftstørrelse.',
		top: 'Overlengde',
		tryCode: 'Forhåndsvisning · Code · 7 celler',
		tryFit: 'Forhåndsvisning · Fit',
		two: 'Dobbel bredde (2 celler)',
		unitsPerEm: 'Enheter per em',
		unlimited: 'Ubegrenset',
		unsupported: 'Merging krever en statisk TTF eller OTF uten farge glyfer.',
		useReference: 'Bruk referansemålinger',
		variantExample:
			'Go ikon med standardinnstillinger og en halv em per celle.',
		variantHelp:
			'Hver variant starter med en annen bredderegel. Du kan tilpasse alle tre.',
		versionNotice: 'Oppdateringer kan endre hvilket ikon en kode viser.',
		warning:
			'Disse kodene finnes også i referanseskriften. Gi prioritet til Simple Icons for disse tegnene. De opprinnelige kodene forblir uendret.',
		width: 'Bredde',
		widthNote: 'Terminaler kan fortsatt behandle hvert ikon som én kolonne.',
		x: 'Senter av små bokstaver',
		xHeight: 'x-høyde',
	},
	footer: {
		iconMissing: 'Mangler ikon?',
		iconOutdated: 'Ikon utdatert?',
		line1:
			'Et {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md}-prosjekt vedlikeholdt av {Simple Icons-bidragsytere|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Bruk {GitHub|https://github.com/simple-icons/simple-icons} for forespørsler, rettelser og bidrag.',
		line3:
			'Vennlig støttet av dine donasjoner på {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Laget med ❤️ på GitHub',
		reportOutdated: 'Rapporter utdatert ikon',
		submitRequest: 'Send inn en forespørsel',
	},
	global: {
		clearSearch: 'Tøm søk',
		close: 'Lukk',
		preview: 'Forhåndsvisning',
		retry: 'Prøv igjen',
		settings: 'Innstillinger',
	},
	header: {
		iconPreviewer: 'Forhåndsvisningsgenerator',
		openGraphGenerator: 'OpenGraph-generator',
	},
	magnets: {
		allIcons: 'Alle ikoner',
		baseBorder: 'Base / kant',
		baseColor: 'Basefarge',
		baseThickness: 'Basetykkelse',
		bevel: 'Avfasede',
		blackWhite: 'Svart-hvitt',
		brandWhite: 'Merke på hvitt',
		building: 'Bygger…',
		chooseIcon: 'Velg et ikon',
		circle: 'Sirkel',
		circleDesc: 'Rund base',
		components:
			'Basen har {} separate deler. Øk kanten eller velg en firkantet eller rund base for å forbinde dem.',
		customize: 'Tilpass og eksporter',
		diameter: 'Diameter',
		exportCredit: '3MF-eksport med {}',
		exportError: 'Eksporten mislyktes. Prøv igjen.',
		exporting: 'Eksporterer…',
		exportMagnet: 'Eksporter magnet',
		favorites: 'Utvalgte ikoner',
		filled: 'Lukkede mellomrom fylles med basefargen.',
		format3mf: '3MF · Fargebare deler',
		formatPng: 'PNG · Gjennomsiktig',
		formatStl: 'STL · Sammenslått modell',
		formatSvg: 'SVG · Vektor',
		front: 'Forfra',
		frontHint: 'Forfra · Samsvarer med eksporterte konturer',
		frontLabel: '{}-magnet sett forfra',
		help: 'Slik fungerer det',
		helpBack:
			'Fest magnetfolie på den flate baksiden. Vekten er anslått for PLA.',
		helpExport:
			'Åpne 3MF som et Bambu Studio-prosjekt for å fargelegge hver Logo part. Kontroller skriverinnstillingene før oppdeling. STL er sammenslått uten farger.',
		helpIntro:
			'Velg et ikon og juster form, størrelse og farger. Basen er som standard 3 mm tykk med 1 mm relieff.',
		helpOutline:
			'Kontur legger til en kant på 2,5 mm og fyller lukkede mellomrom. Firkantede og runde baser støtter ikonforskyvning i millimeter.',
		horizontal: 'Horisontal forskyvning',
		horizontalHint: 'Negativt: venstre · Positivt: høyre',
		icon: 'Ikon',
		iconColor: 'Ikonfarge',
		iconCount: 'Ikoner: {}',
		iconScale: 'Ikonskala',
		longestSide: 'Lengste side',
		magnetStyle: 'Magnetstil',
		maintainerCredit:
			'Laget og vedlikeholdt med ♥ av {}, medlem av Simple Icons-teamet.',
		miter: 'Spisse',
		modelError:
			'Kunne ikke bygge modellen. Juster innstillingene og prøv igjen.',
		name: '3D-magneter',
		next: 'Neste side',
		noContours: 'Ikonet har ingen lukkede konturer å bygge.',
		orbit: 'Dra for å rotere · Rull for å zoome',
		outline: 'Kontur',
		outlineDesc: 'Følger ikonet',
		outlineHint: 'Standard: 2,5 mm.',
		outlineJoin: 'Hjørneskjøt',
		outlineWidth: 'Kantbredde',
		overhang:
			'Ikonet går utenfor basen. Reduser skalaen, juster forskyvningen eller endre baseformen.',
		parts: 'Base + {} ikondeler · Tildel farger i Bambu Studio',
		pathCredit: 'Baneoppdeling med {}',
		pngHint: 'Gjennomsiktig bakgrunn · Lengste side 2048 px',
		position: 'Ikonplassering',
		positionHint: 'Finjuster det visuelle midtpunktet.',
		presets: 'Forhåndsvalg',
		previewLabel: '3D-forhåndsvisning av magneten. Dra for å rotere.',
		previewUnavailable:
			'3D-forhåndsvisning er utilgjengelig. Bytt til frontvisning. Du kan fortsatt eksportere.',
		previous: 'Forrige side',
		printThickness: 'Utskriftstykkelse',
		radius: 'Hjørneradius',
		ready: '{} klar',
		recenter: 'Sentrer',
		reliefHeight: 'Relieffhøyde',
		resetOffsets: 'Nullstill forskyvninger',
		resetView: 'Tilbakestill visning',
		results: 'Søkeresultater',
		round: 'Runde',
		searchIcons: 'Søk etter ikoner',
		size: 'Størrelse',
		sizeShape: 'Størrelse og form',
		square: 'Avrundet firkant',
		squareDesc: 'Myke hjørner',
		stlHint: 'Uten fargedata · Importer i millimeter',
		svgHint: 'Faktisk størrelse i millimeter · Base- og ikonkonturer',
		swap: 'Bytt',
		thickness: 'Tykkelse',
		trySearch: 'Prøv et annet merkenavn',
		value: 'Verdi for {}',
		vertical: 'Vertikal forskyvning',
		verticalHint: 'Negativt: ned · Positivt: opp',
		view3d: '3D-visning',
		weight: 'Anslått vekt',
		whiteBrand: 'Hvitt på merkefarge',
	},
	modal: {
		aliases: 'Alternative navn',
		color: 'Farge',
		copied: '{} kopiert til utklippstavlen',
		copy: 'Kopier {}',
		download: 'Last ned',
		guidelines: 'Merkeretningslinjer',
		license: 'Lisens',
		source: 'Kilde',
		sourceAndGuidelines: 'Kilde og retningslinjer',
		svgColored: 'farget SVG',
		svgPath: 'Bare bane',
		svgPlain: 'Ensfarget SVG',
		title: 'Merke',
	},
	openGraph: {
		apply: 'Bruk endringer',
		canvas: 'Innstillinger for lerret',
		clipboardUnavailable:
			'Denne nettleseren støtter ikke kopiering av bilder. Last ned bildet.',
		copied: 'Bildet er kopiert til utklippstavlen',
		copy: 'Kopier bilde',
		copyError:
			'Kunne ikke kopiere bildet. Sjekk tillatelsene for utklippstavlen eller last det ned.',
		description: 'Lag et bilde for deling med Simple Icons.',
		download: 'Last ned {}',
		downloaded: 'Bildet er lastet ned',
		export: 'Eksporter bilde',
		exportError: 'Kunne ikke eksportere bildet. Prøv igjen.',
		exportHint:
			'Nedlastinger bruker lerretets opprinnelige størrelse. Bilder kopieres som PNG.',
		format: 'Filformat',
		gap: 'Avstand',
		height: 'Høyde',
		invalidSettings:
			'Bruk mål på 128–4096 px, ikoner på 8–256 px og avstand på 0–256 px. Ikonet med marger må få plass på lerretet.',
		loading: 'Laster ikoner…',
		originalSize: 'Eksporteres i opprinnelig størrelse',
		preview: 'Forhåndsvisning',
		reset: 'Tilbakestill',
		shuffleIcons: 'Sorter tilfeldig',
		size: 'Ikonstørrelse',
		width: 'Bredde',
	},
	preview: {
		available: 'tilgjengelig på simpleicons.org',
		brand: 'Merke',
		centered: 'Ikonet må være sentrert ved (12, 12).',
		collinear: 'Fjern det overflødige kollineære linjesegmentet.',
		copyScreenshot: 'Kopier forhåndsvisning',
		downloadSvg: 'Last ned SVG',
		exportError: 'Kunne ikke eksportere bildet. Prøv igjen.',
		fix: 'Fiks',
		iconCount: '{} merkevareikoner i SVG-format',
		imageTitle: 'Forhåndsvisning av {}',
		invalidFile: 'Last opp en SVG-fil som inneholder en bane.',
		invalidPath: 'Skriv inn en gyldig SVG-bane med størrelse større enn null.',
		loadError: 'Kunne ikke laste ikonene. Prøv igjen.',
		moreSuggestions: 'Flere forslag',
		negativeZero: 'Erstatt negativ null med null.',
		path: 'Sti',
		precision: 'Bruk maksimalt tre desimaler.',
		savePreview: 'Lagre forhåndsvisning',
		show: 'Vis',
		size: 'Den lengste siden av ikonet må være 24px.',
		uploadSvg: 'Last opp SVG',
	},
	search: {
		noIconsFound: 'Ingen ikoner funnet',
		searchByBrand: 'Søk etter merke...',
	},
	settings: {
		actual: 'Opprinnelige farger',
		actualTooltip:
			'Viser ikonenes opprinnelige farger. Noen kan være vanskelige å se.',
		contrast: 'Kontrast',
		contrastTooltip: 'Justerer ikonfarger som ligger for nær bakgrunnsfargen.',
		language: 'Bytt språk',
		reset: 'Tilbakestill',
		themeAuto: 'Systemets fargetema',
		themeDark: 'Mørkt fargetema',
		themeLight: 'Lyst fargetema',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} SVG ikoner for populære merker',
		share: 'Del dette',
		yourMastodonInstance: 'Din Mastodon-instans',
	},
	thirdParties: {
		extensions: 'Utvidelser',
		libraries: 'Biblioteker',
	},
};

export default translation;
