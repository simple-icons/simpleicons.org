import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'De advertentie wordt mogelijk geblokkeerd of is tijdelijk niet beschikbaar.',
		label: 'Steun Simple Icons',
		loading: 'Een klein plekje voor steun',
		support:
			'Advertenties helpen Simple Icons te ondersteunen. Bedankt voor je begrip.',
		unavailable: 'Hier zou normaal een advertentie staan',
	},
	catalog: {
		loadError:
			'De pictogrammen konden niet worden geladen. Probeer het opnieuw.',
		loading: 'Laden',
		searchError:
			'Zoeken in de pictogrammenlijst is mislukt. Probeer het opnieuw.',
	},
	cdn: {
		autoViewbox: 'viewBox aanpassen aan het pictogram',
		brandColor: 'Merkkleur',
		build: 'Maak de URL voor uw pictogram',
		buildHint: 'Pas uw pictogram aan en kopieer het resultaat in uw project.',
		color: 'Kleur in lichte modus',
		colorDescription:
			'Facultatief. Gebruik een hexadecimale waarde van 3, 4, 6 of 8 cijfers of een CSS kleurnaam. Een lege of ongeldige waarde herstelt de merkkleur.',
		colorHint:
			'Voer een hexadecimale waarde in zonder # of een CSS kleurnaam. Laat beide velden leeg om de merkkleur te gebruiken. Voer _ in om de merkkleur in één modus te gebruiken.',
		customExample: 'CSS kleurnamen',
		dark: 'Donker',
		darkColor: 'Kleur in donkere modus',
		darkDescription:
			'Optionele kleur voor prefers-color-scheme: dark. Gebruik _ voor de merkkleur in beide modus.',
		defaultExample: 'Merkkleur',
		description: 'Eén pictogram. Eén URL. Klaar om te gebruiken.',
		elsewhere: 'Andere toepassingen',
		elsewhereHint:
			'Breng merk iconen in uw dagelijkse tools. Kopieer een URL van de bouwer hierboven, of begin met een van deze voorbeelden.',
		examples: 'Een paar manieren om het te gebruiken',
		examplesHint: 'Kies een voorbeeld om het te proberen in de bouwer.',
		format: 'Codeformaat',
		github: 'Bekijk op GitHub',
		intrinsicSize: 'Standaard',
		intro:
			"Gebruik Simple Icons overal met een URL. Pas de kleuren en grootte aan voor lichte en donkere thema's. Er is geen installatie vereist.",
		invalid:
			'Gebruik alleen letters en cijfers in het pictogram-identificatienummer. Voer een positief geheel getal in voor de grootte of laat het leeg.',
		legal:
			'Lees voordat u iconen gebruikt de Simple Icons juridische disclaimer.',
		light: 'Licht',
		loadError:
			'Kan dit pictogram niet laden. Controleer de identificatie of probeer het opnieuw.',
		loading: 'Pictogram wordt geladen...',
		open: 'SVG openen',
		openScreenshot: 'Schermafdruk op volledige grootte openen',
		output: 'Gebruik dit pictogram',
		parameters: 'URL-parameters',
		parametersHint: 'Eén URL met optionele parameters.',
		previewHint:
			'Vergelijk de twee versies. De URL past de kleuren aan het systeemthema aan.',
		readme: 'Volledige documentatie',
		sameColor: 'Zoals in lichte modus',
		size: 'Grootte (px)',
		sizeDescription:
			'Facultatief. Gebruik ?size=24 om de grootte te wijzigen zonder de verhoudingen te veranderen. Combineer verschillende parameters met &.',
		sizeExample: 'Aanpassen en schalen',
		slug: 'Pictogramidentificatie (slug)',
		slugDescription:
			'De pictogram-identificatie, bijvoorbeeld simpleicons of github. Klik op de naam van een pictogram in de galerij om het te vinden.',
		slugHint:
			'Zoeken op merk of voer de pictogram-identificatie in, bijvoorbeeld simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Merkkleur · viewBox',
		terminalFit: 'viewBox aanpassen aan het pictogram',
		terminalSized: 'viewBox aanpassen aan het pictogram · 48 px',
		themeExample: 'Licht / Donker',
		traffic: {
			dataServed: 'Overgedragen gegevens',
			period: 'Afgelopen 30 dagen',
			requests: 'HTTP-aanvragen',
			uniqueVisitors: 'unieke bezoekers',
		},
		usageNavigation: 'Kies een gebruikshandleiding',
		usages: {
			kando: {
				description:
					"Pas het merk en de kleur van pictogrammen in uw radiale menu's.",
				imageAlt:
					'Kando... pictogram picker met behulp van Base64 / URL om een wit GitHub pictogram in een radiaal menu weer te geven.',
				link: 'Pictogram-themagids voor Kando',
				steps: [
					'Open de menu-editor van Kando',
					'Kies Base64 / URL uit het pictogram-thema dropdown.',
					'Plak de CDN-URL en bevestig. Vervang white door een hexwaarde of CSS-kleurnaam om de kleur van het witte GitHub-pictogram te veranderen.',
				],
				tip: "Kando bevat monochrome en gekleurde Simple Icons thema's. Gebruik een CDN URL om de kleur zelf in te stellen.",
			},
			notion: {
				description:
					"Geef pagina's, projecten en callouts een herkenbaar merk pictogram.",
				imageAlt:
					'Het venster voor een aangepast pictogram in Notion met een Simple Icons CDN-URL.',
				link: 'Paginapictogrammen in Notion',
				steps: [
					'Kies bovenaan een Notion pagina, kies Pictogram toevoegen of klik op het bestaande pictogram.',
					'Open het tabblad Afbeelding uploaden of aangepaste afbeeldingen, plak dan een CDN afbeeldingsURL in het linkveld.',
					'Bevestig de afbeelding om deze te gebruiken als het paginapictogram. Voor een afbeelding in de pagina, typ /image en gebruik dezelfde URL.',
					'Om het pictogram van een oproep te wijzigen, klikt u op het icoon en gebruikt u dezelfde afbeeldingslink.',
				],
				tip: 'Dit voorbeeld gebruikt prefers-color-scheme. Voor een vaste kleur, gebruik /simpleicons/111 voor een donker pictogram of /simpleicons/eee voor een licht pictogram.',
			},
			raycast: {
				description:
					'Zoek een pictogram en kopieer de CDN-link zonder uw toetsenbord te verlaten.',
				imageAlt:
					'De Brand Icons extensie toont een doorzoekbaar raster van merk iconen in Raycast.',
				link: 'De Raycast-extensie ophalen',
				steps: [
					'Installeer de Brand Icons – simpleicons.org uitbreiding vanaf de Raycast Store.',
					'Open Raycast en start Search Brand Icons om een merk te vinden.',
					'Open de geselecteerde pictogram acties en kopieer de cdn.simpleicons.org link. Plak het in je app of project.',
				],
				tip: 'Met de extensie kunt u ook SVG bron- en merkkleuren bekijken en kopiëren, en richtlijnen, bronnen en licenties inspecteren.',
			},
			terminal: {
				description:
					'Toont pictogrammen in iTerm2 met behulp van zijn imgcat hulpprogramma.',
				imageAlt:
					"Drie imgcat commando's tonen het Go pictogram met zijn standaard viewBox, een viewBox en een grotere grootte.",
				link: 'iTerm2 · imgcat',
				steps: [
					'Gebruik iTerm2 en krijg het imgcat script gekoppeld in zijn officiële inline-image documentatie.',
					"Voer één van de onderstaande commando's uit. Elk haalt een SVG direct uit de CDN en toont het in de terminal.",
				],
				tip: 'Gebruik aanhalingstekens rond de URL zodat de shell & interpreteert als onderdeel van de URL. Deze voorbeelden vereisen imgcat en een terminal die beelden kan weergeven.',
			},
		},
		viewboxDescription:
			'Facultatief. Gebruik ?viewbox=auto om de viewBox aan te passen aan de vorm van het pictogram in plaats van het standaard vierkant.',
		viewboxHint: 'Verwijder lege ruimte voor een consistente visuele grootte.',
	},
	controls: {
		cdnSource: 'Broncode van Simple Icons CDN',
		iconLibrarySource: 'Broncode van de Simple Icons-bibliotheek',
		legalDisclaimer: 'Wettelijke kennisgeving',
		websiteSource: 'Broncode van de website',
	},
	font: {
		about: 'Info over dit hulpprogramma',
		aboutTitle: 'Waarom een pictogram meer ruimte geven?',
		align: 'Uitlijnen',
		areaHelp:
			'Unicode reserveert drie gebieden voor privégebruik voor aangepaste tekens. Een lettertype bepaalt welk pictogram elke code wordt weergegeven.',
		ascent: 'Stokhoogte',
		auto: 'Automatische breedte',
		aware:
			'Ik paste kitty aan om de symbolen van Simple Icons Fit te meten. De maker van kitty wees me op een probleem. Via SSH ziet de shell mijn lokale lettertype niet. Als de shell één cel telt en kitty er vijf gebruikt, waar tekent de shell het versienummer dan opnieuw?',
		awareDemo: 'Ratatui demo',
		baseline: 'Basislijn',
		bmp: 'Het meertalige basisvlak bevat 6400 privécodepunten. Gebruik het voor toepassingen die slechts vier hexadecimale cijfers ondersteunen.',
		boxGuide:
			'De doos toont de breedte en uitlijning van het pictogram voor de horizontale en verticale aanpassingen.',
		building: 'Lettertype bouwen...',
		cap: 'Midden van de hoofdletters',
		capHeight: 'Hoogte van de hoofdletters',
		cell: 'Celbreedte',
		cells: 'cellen',
		codeHelp:
			"Breedte rondes naar de dichtstbijzijnde hele cel voor terminalrasters. Brede logo's krimpen om 7 cellen standaard te passen.",
		codeNote:
			'Code gebruikt hele cellen. De standaardbreedte is een halve em. Pas de celbreedte aan in de lettertypeinstellingen om bij de terminal te komen.',
		compare: 'Vergelijk',
		conflicts: 'dubbele codepunten',
		content: 'Lettertypeinhoud',
		copy: 'Pictogramteken kopiëren',
		cover: 'Naar boven afronden op hele cellen',
		custom: 'Aangepaste start...',
		customHelp:
			'Voer een hexadecimale start in binnen één gebied. De laatste code volgt uit het aantal pictograms. Selecteer een lettertype om conflicten te controleren.',
		descent: 'Staartlengte',
		doubleNote:
			'Met sommige terminals kunt u dubbelzinnige tekens op twee cellen instellen.',
		download: 'Download',
		drop: 'Sleep hier een statische TTF of OTF bestand om lettertypen te combineren. Bestanden blijven op uw apparaat staan.',
		em: '1 em',
		end: 'Einde',
		estimated: 'Geraamde waarde',
		example: 'Voorbeeld in context',
		experimental: 'Experimenteel',
		exportDetails: 'Gegevens exporteren',
		file: 'Bestand openen',
		fileError:
			'Kon dit lettertype niet lezen. Probeer een ander TTF of OTF bestand.',
		fit: 'Aanpassen aan het pictogram',
		fitHelp:
			"Breedte volgt de vorm van het pictogram. Brede logo's houden hun hoogte naast tekst.",
		fitNote:
			'De terminal kan fractionele breedtes ronden of een deel van het pictogram afsnijden.',
		fontError:
			'Kon het lettertype niet aanmaken. Controleer de lettertypeinstellingen of reset de lay-out.',
		fontFamily: 'Lettertypefamilie',
		format: 'Formaat',
		free: 'Geen conflicten met het referentielettertype.',
		grid: 'Raster',
		guide: 'Referentie Unicode',
		guides: 'Richtsnoeren',
		halfGrid: 'Raster · ½ em',
		icons: 'pictogrammen',
		iconsOnly: 'Alleen pictogrammen',
		intro:
			'Het pictogramlettertype uitlijnen met je tekstlettertype of de twee lettertypen combineren in één bestand.',
		invalid: 'Controleer de gemarkeerde lettertypeinstellingen.',
		invalidCells:
			'Voer een positief geheel getal in of laat het veld leeg voor onbeperkte breedte.',
		invalidRange:
			'Voer een hexadecimale start in die past op alle pictogrammen in één privé-gebruiksgebied.',
		keepIcons: 'Pictogrammen gebruiken',
		keepText: 'Originele tekens behouden',
		layout: 'Pictogramindeling',
		learn: 'Veelgestelde vragen over privégebruik in Unicode',
		license:
			'Controleer of de lettertypelicentie wijzigingen en uw beoogde gebruik toestaat.',
		line: 'Midden van de lijn',
		lineGap: 'Regelafstand',
		loading: 'Lettertype wordt gelezen...',
		lookupExample: 'Simple Icons Code met het standaard Unicode-bereik',
		lookupTitle: 'Wat als de slug genoeg was?',
		lookupVision:
			'De experimentele SIFM-metadata van elk geëxporteerd lettertype koppelen slugs al aan Unicode-codepunten. Ik zou graag zien dat een app de terminal om ‘go’ kan vragen en het codepunt en de aanbevolen breedte uit het geïnstalleerde lettertype terugkrijgt. Dan hoeft niemand zelf een shellscript te schrijven om het lettertype uit te lezen.',
		maxCells: 'Max. cellen per pictogram',
		measurement:
			'Systeem Monospace metrics zijn schattingen. Open een lettertypebestand voor exacte metrics.',
		merged: 'Samengevoegd lettertype',
		mergeError:
			'Kon dit lettertype niet samenvoegen. Probeer een ander statische lettertype of export pictogrammen alleen.',
		mergeWarning:
			'Voor gedeelde codepunten heeft het geselecteerde teken prioriteit. Andere codes blijven ongewijzigd.',
		metadataHelp:
			'Elk lettertype bevat Simple Icons Font Metadata (SIFM), een JSON record in de OpenType meta tabel. Het pictogrammenveld associeert elke identifier met zijn Unicode-codepunt, zelfs voor aangepaste reeksen.',
		metadataMerge:
			'Als u het originele karakter van het referentielettertype in een conflict houdt, is het bijbehorende pictogram niet in de lijst opgenomen.',
		metadataTitle: 'Zoek een pictogram met zijn identificatie',
		metrics: 'Lettertypemetrieken',
		monospace: 'Monospace-systeemlettertype',
		nearestEm: 'Het dichtst bij 1 em',
		needFont: 'Selecteer een statische TTF of OTF om samen te voegen.',
		none: 'Geen overeenkomende lettertypen',
		offsetX: 'Horizontale verschuiving',
		offsetY: 'Verticale verschuiving',
		omitted: 'Toegestaan van deze uitvoer',
		one: 'Enkele breedte (1 cel)',
		oneCell: '1 cel',
		origin:
			'Ik wilde dat het Go-logo in mijn shellprompt net zo goed leesbaar was als het versienummer ernaast. In twee cellen was het piepklein. Vijf was precies goed.',
		original: 'Simple Icons',
		originalHelp:
			'Gebruik de huidige startwaarde van Simple Icons Font voor compatibiliteit met dezelfde versie.',
		planeA:
			'Vlak 15 heeft nog eens 65.534 codepunten als een ander lettertype vlak 16 al gebruikt.',
		planeB:
			'Vlak 16 bevat 65.534 codepunten. Hier zoeken we eerst naar een vrij blok voor alle pictogrammen.',
		preview: 'Live voorbeeld',
		promptExample:
			'Dezelfde Go karakter in een shell prompt, met behulp van twee en vijf kolommen.',
		protocol: 'OSC 66 documentatie',
		provided:
			'Hij stelde voor om het lettertype een breedte te laten aanbevelen. Een app kan die bij het bouwen uit Simple Icons Code lezen, vijf cellen voor Go inplannen en die met OSC 66 aanvragen. Dat werkt in de gewone versie van kitty. Nog maar weinig terminals ondersteunen dit en op één regel geldt een limiet van zeven cellen.',
		providedDemo: 'OSC 66 demo',
		purpose:
			'Met dit hulpmiddel wil ik terminals elk pictogram de ruimte laten geven die het nodig heeft. Bij het kopiëren blijft het één teken.',
		range: 'Unicode-bereik',
		reference: 'Referentielettertype',
		regularHelp:
			'Elk icoon heeft twee cellen nodig. Gebruik het om pictogrammen in een lijst op te nemen.',
		releaseHelp:
			'Elke code is de som van de startwaarde en de positie van het pictogram in de lijst. Het toevoegen of verwijderen van pictogrammen kan volgende codes wijzigen. We zijn van plan om permanente codes toe te wijzen aan de pictogrammen. Gebruik tot dan dezelfde versie van het lettertype en de pictogramlijst.',
		releases: 'Wat gebeurt er op upgrade?',
		remapped: 'Gebruik de nieuwe karaktercodes met dit lettertype.',
		reset: 'Reset',
		restore: 'Systeemstandaard gebruiken',
		sample: 'Monsterpictogram',
		search: 'Zoeken naar geïnstalleerde lettertypen',
		seven: '7 cellen',
		shareFeedback: 'Resultaten of ideeën delen',
		size: 'Pictogramgrootte',
		start: 'Begin (hexadecimaal)',
		status: 'Alle functies op deze pagina zijn experimenteel.',
		storyCredit: 'Verteld door {}',
		style: 'Lettertypevariant',
		suggest: 'Voorgestelde start gebruiken',
		system: 'Systeemlettertypen',
		systemError:
			'Lokale lettertypen zijn niet beschikbaar. Open in plaats daarvan een TTF of OTF bestand.',
		terminalCheck: 'Controleer de compatibiliteit met OSC 66',
		terminalCompatibility: 'Terminalcompatibiliteit',
		terminalHelp: 'Code gebruiken in een terminal',
		terminalNote:
			'Vind de pictogram-identificatie in SIFM.icons en zijn glyph in cmap. Verdeel de breedte in hmtx door SIFM.cellWidth. Voor een enkele rij met OSC 66, gebruik maximaal 7 cellen per pictogram. Gebruik hetzelfde nummer voor de lay-out en de parameter w.',
		terminalProtocol:
			'Toepassingen kunnen meer cellen aanvragen met OSC 66. De terminals kitty en Contour ondersteunen dit protocol. De terminal foot ondersteunt alleen breedteverzoeken. In onze tests negeerde Rex (server 1.0.1), iTerm2 3.7.11beta2 en Ghostty 1.4.0 de volgorde en werd het pictogram niet weergegeven.',
		terminalResult:
			'Als B direct onder 7 verschijnt, is de breedte juist. Als de tweede regel AB toont, negeerde de terminal de volgorde. Gebruik in dit geval een tekstlabel.',
		terminalSupport:
			'Test de breedte en deel je terminal, versie en de kolom waarin B staat. Ontwikkel je een terminal of shell? Hoe zou je dit via SSH opvragen?',
		terminalTest:
			'Voer dit commando uit in Bash of Zsh om vijf cellen voor X te reserveren. U heeft geen pictogramlettertype nodig.',
		terminalWidths:
			'De browser gebruikt de breedtes die in het lettertype staan. Veel terminals reserveren slechts één of twee cellen per pictogram. Vergelijk het Go logo in twee en vijf cellen met dezelfde lettergrootte.',
		top: 'Stokhoogte',
		tryCode: 'Voorbeeld · Code · 7 cellen',
		tryFit: 'Voorbeeld · Fit',
		two: 'Dubbele breedte (2 cellen)',
		unitsPerEm: 'Eenheden per em',
		unlimited: 'Onbeperkt',
		unsupported:
			'Samenvoegen vereist een statische TTF of OTF zonder kleurglyphs.',
		useReference: 'Referentiemetrics toepassen',
		variantExample:
			'Go pictogram met standaardinstellingen en een halve em per cel.',
		variantHelp:
			'Elke variant begint met een andere breedte regel. Je kunt ze alle drie aanpassen.',
		versionNotice:
			'Updates kunnen veranderen welk pictogram een code wordt weergegeven.',
		warning:
			'Deze codes staan ook in het referentielettertype. Geef prioriteit aan Simple Icons voor deze tekens. De oorspronkelijke codes blijven ongewijzigd.',
		width: 'Breedte',
		widthNote:
			'Terminals kunnen elk pictogram nog steeds als één kolom behandelen.',
		x: 'Midden van kleine letters',
		xHeight: 'x-hoogte',
	},
	footer: {
		iconMissing: 'Icoon ontbreekt?',
		iconOutdated: 'Icoon verouderd?',
		line1:
			'Een {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} project onderhouden door {Simple Icons bijdragers|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Gebruik {GitHub|https://github.com/simple-icons/simple-icons} voor verzoeken, correcties en bijdragen.',
		line3:
			'Met dank aan uw donaties op {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Gemaakt met ❤️ op GitHub',
		reportOutdated: 'Verouderd icoon melden',
		submitRequest: 'Verzoek indienen',
	},
	global: {
		clearSearch: 'Zoekopdracht wissen',
		close: 'Sluiten',
		preview: 'Voorbeeld',
		retry: 'Opnieuw proberen',
		settings: 'Instellingen',
	},
	header: {
		iconPreviewer: 'Voorbeeldgenerator',
		openGraphGenerator: 'OpenGraph-generator',
	},
	magnets: {
		allIcons: 'Alle pictogrammen',
		baseBorder: 'Basis / rand',
		baseColor: 'Basiskleur',
		baseThickness: 'Basisdikte',
		bevel: 'Afgeschuind',
		blackWhite: 'Zwart-wit',
		brandWhite: 'Merk op wit',
		building: 'Model maken…',
		chooseIcon: 'Kies een pictogram',
		circle: 'Cirkel',
		circleDesc: 'Ronde basis',
		components:
			'De basis heeft {} losse delen. Maak de rand breder of kies een vierkante of ronde basis om ze te verbinden.',
		customize: 'Aanpassen en exporteren',
		diameter: 'Diameter',
		exportCredit: '3MF-export met {}',
		exportError: 'Exporteren mislukt. Probeer opnieuw.',
		exporting: 'Exporteren…',
		exportMagnet: 'Magneet exporteren',
		favorites: 'Uitgelichte pictogrammen',
		filled: 'Gesloten openingen worden gevuld met de basiskleur.',
		format3mf: '3MF · Kleurbare delen',
		formatPng: 'PNG · Transparant',
		formatStl: 'STL · Samengevoegd model',
		formatSvg: 'SVG · Vector',
		front: 'Voorkant',
		frontHint: 'Vooraanzicht · Komt overeen met geëxporteerde contouren',
		frontLabel: 'Vooraanzicht van {}-magneet',
		help: 'Uitleg',
		helpBack:
			'Plak magneetfolie op de vlakke achterkant. Het gewicht is geschat voor PLA.',
		helpExport:
			'Open 3MF als Bambu Studio-project om elk Logo part te kleuren. Controleer de printerinstellingen vóór het slicen. STL is samengevoegd en zonder kleuren.',
		helpIntro:
			'Kies een pictogram en pas vorm, grootte en kleuren aan. Standaard is de basis 3 mm en het reliëf 1 mm dik.',
		helpOutline:
			'Contour voegt een rand van 2,5 mm toe en vult gesloten openingen. Vierkante en ronde basissen ondersteunen verschuivingen in millimeters.',
		horizontal: 'Horizontale verschuiving',
		horizontalHint: 'Negatief: links · Positief: rechts',
		icon: 'Pictogram',
		iconColor: 'Pictogramkleur',
		iconCount: 'Pictogrammen: {}',
		iconScale: 'Pictogramschaal',
		longestSide: 'Langste zijde',
		magnetStyle: 'Magneetstijl',
		maintainerCredit:
			'Met ♥ gemaakt en onderhouden door {}, lid van het Simple Icons-team.',
		miter: 'Scherp',
		modelError:
			'Het model kon niet worden gemaakt. Pas de instellingen aan en probeer opnieuw.',
		name: '3D-magneten',
		next: 'Volgende pagina',
		noContours: 'Het pictogram heeft geen gesloten contouren om te bouwen.',
		orbit: 'Slepen om te draaien · Scrollen om te zoomen',
		outline: 'Contour',
		outlineDesc: 'Volgt het pictogram',
		outlineHint: 'Standaard: 2,5 mm.',
		outlineJoin: 'Hoekverbinding',
		outlineWidth: 'Randbreedte',
		overhang:
			'Het pictogram steekt buiten de basis. Verklein de schaal, pas de verschuiving aan of verander de basisvorm.',
		parts: 'Basis + {} pictogramdelen · Kleuren toewijzen in Bambu Studio',
		pathCredit: 'Paden splitsen met {}',
		pngHint: 'Transparante achtergrond · Langste zijde 2048 px',
		position: 'Pictogrampositie',
		positionHint: 'Visueel middelpunt afstellen.',
		presets: 'Voorinstellingen',
		previewLabel: '3D-voorbeeld van de magneet. Slepen om te draaien.',
		previewUnavailable:
			'3D-voorbeeld niet beschikbaar. Kies het vooraanzicht. Exporteren blijft mogelijk.',
		previous: 'Vorige pagina',
		printThickness: 'Printdikte',
		radius: 'Hoekradius',
		ready: '{} gereed',
		recenter: 'Centreren',
		reliefHeight: 'Reliëfhoogte',
		resetOffsets: 'Verschuivingen herstellen',
		resetView: 'Weergave herstellen',
		results: 'Zoekresultaten',
		round: 'Rond',
		searchIcons: 'Pictogrammen zoeken',
		size: 'Afmetingen',
		sizeShape: 'Afmetingen en vorm',
		square: 'Afgerond vierkant',
		squareDesc: 'Zachte hoeken',
		stlHint: 'Zonder kleurgegevens · Importeren in millimeters',
		svgHint: 'Ware grootte in millimeters · Basis- en pictogramcontouren',
		swap: 'Verwisselen',
		thickness: 'Dikte',
		trySearch: 'Probeer een andere merknaam',
		value: 'Waarde voor {}',
		vertical: 'Verticale verschuiving',
		verticalHint: 'Negatief: omlaag · Positief: omhoog',
		view3d: '3D-weergave',
		weight: 'Geschat gewicht',
		whiteBrand: 'Wit op merkkleur',
	},
	modal: {
		aliases: 'Alternatieve namen',
		color: 'Kleur',
		copied: '{} naar het klembord gekopieerd',
		copy: '{} kopiëren',
		download: 'Downloaden',
		guidelines: 'Merkrichtlijnen',
		license: 'Licentie',
		source: 'Bron',
		sourceAndGuidelines: 'Bron en richtlijnen',
		svgColored: 'gekleurd SVG',
		svgPath: 'Alleen pad',
		svgPlain: 'Eenkleurige SVG',
		title: 'Merk',
	},
	openGraph: {
		apply: 'Wijzigingen toepassen',
		canvas: 'Canvasinstellingen',
		clipboardUnavailable:
			'Deze browser ondersteunt het kopiëren van afbeeldingen niet. Download de afbeelding.',
		copied: 'Afbeelding naar het klembord gekopieerd',
		copy: 'Afbeelding kopiëren',
		copyError:
			'De afbeelding kon niet worden gekopieerd. Controleer de klembordrechten of download de afbeelding.',
		description: 'Maak een afbeelding om te delen met Simple Icons.',
		download: '{} downloaden',
		downloaded: 'Afbeelding gedownload',
		export: 'Afbeelding exporteren',
		exportError:
			'De afbeelding kon niet worden geëxporteerd. Probeer het opnieuw.',
		exportHint:
			'Downloads gebruiken de oorspronkelijke canvasgrootte. Afbeeldingen worden als PNG gekopieerd.',
		format: 'Bestandsindeling',
		gap: 'Afstand',
		height: 'Hoogte',
		invalidSettings:
			'Gebruik afmetingen van 128–4096 px, pictogrammen van 8–256 px en afstanden van 0–256 px. Een pictogram met marges moet op het canvas passen.',
		loading: 'Pictogrammen laden…',
		originalSize: 'Exporteren op oorspronkelijke grootte',
		preview: 'Voorbeeld',
		reset: 'Herstellen',
		shuffleIcons: 'Willekeurig sorteren',
		size: 'Pictogramgrootte',
		width: 'Breedte',
	},
	preview: {
		available: 'beschikbaar op simpleicons.org',
		brand: 'Merk',
		centered: 'Het pictogram moet gecentreerd zijn op (12, 12).',
		collinear: 'Verwijder het overbodige collineaire lijnsegment.',
		copyScreenshot: 'Voorbeeld kopiëren',
		downloadSvg: 'SVG downloaden',
		exportError:
			'De afbeelding kon niet worden geëxporteerd. Probeer het opnieuw.',
		fix: 'Repareren',
		iconCount: '{} SVG-merkpictogrammen',
		imageTitle: 'Voorbeeld van {}',
		invalidFile: 'Upload een SVG-bestand dat een pad bevat.',
		invalidPath: 'Voer een geldig SVG-pad in met een grootte groter dan nul.',
		loadError:
			'De pictogrammen konden niet worden geladen. Probeer het opnieuw.',
		moreSuggestions: 'Meer suggesties',
		negativeZero: 'Vervang negatieve nul door nul.',
		path: 'Pad',
		precision: 'Gebruik maximaal drie decimalen.',
		savePreview: 'Voorbeeld opslaan',
		show: 'Tonen',
		size: 'De langste zijde van het pictogram moet 24px zijn.',
		uploadSvg: 'SVG uploaden',
	},
	search: {
		noIconsFound: 'Geen pictogrammen gevonden',
		searchByBrand: 'Zoeken op merk...',
	},
	settings: {
		actual: 'Oorspronkelijke kleuren',
		actualTooltip:
			'Toont de oorspronkelijke kleuren van pictogrammen. Sommige zijn mogelijk moeilijk zichtbaar.',
		contrast: 'Contrast',
		contrastTooltip:
			'Past pictogramkleuren aan die te veel op de achtergrondkleur lijken.',
		language: 'Taal wijzigen',
		reset: 'Herstellen',
		themeAuto: 'Systeem kleurenschema',
		themeDark: 'Donker kleurenschema',
		themeLight: 'Licht kleurenschema',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} SVG iconen voor populaire merken',
		share: 'Deel dit',
		yourMastodonInstance: 'Je Mastodon-instantie',
	},
	thirdParties: {
		extensions: 'Extensies',
		libraries: 'Bibliotheken',
	},
};

export default translation;
