import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description: 'Annonsen kan vara blockerad eller tillfälligt otillgänglig.',
		label: 'Stöd Simple Icons',
		loading: 'Lite utrymme för stöd',
		support:
			'Annonser hjälper till att stödja Simple Icons. Tack för din förståelse.',
		unavailable: 'Här skulle det vanligtvis visas en annons',
	},
	catalog: {
		loadError: 'Ikonerna kunde inte läsas in. Försök igen.',
		loading: 'Laddar',
		searchError: 'Det gick inte att söka i ikonlistan. Försök igen.',
	},
	cdn: {
		autoViewbox: 'Anpassa viewBox till ikonen',
		brandColor: 'Varumärkesfärg',
		build: 'Skapa URL för din ikon',
		buildHint: 'Anpassa din ikon och kopiera resultatet till ditt projekt.',
		color: 'Färg i ljust läge',
		colorDescription:
			'Valfritt. Använd ett hexadecimalvärde på 3, 4, 6 eller 8 siffror eller ett CSS-färgnamn. Ett tomt eller ogiltigt värde återställer varumärkesfärgen.',
		colorHint:
			'Ange ett hexadecimalvärde utan # eller ett CSS-färgnamn. Lämna båda fälten tomma för att använda varumärkesfärgen. Ange _ för att använda varumärkesfärgen i ett läge.',
		customExample: 'CSS färgnamn',
		dark: 'Mörkt',
		darkColor: 'Färg i mörkt läge',
		darkDescription:
			'Valfri färg för prefers-color-scheme: dark. Använd _ för varumärkesfärgen i båda lägena.',
		defaultExample: 'Varumärkesfärg',
		description: 'En ikon. En URL. Redo att använda.',
		elsewhere: 'Övriga användningar',
		elsewhereHint:
			'Ta med varumärkesikoner i dina dagliga verktyg. Kopiera en URL från byggaren ovan, eller börja med ett av dessa exempel.',
		examples: 'Några sätt att använda den',
		examplesHint: 'Välj ett exempel för att prova det i byggaren.',
		format: 'Kodformat',
		github: 'Visa på GitHub',
		intrinsicSize: 'Standard',
		intro:
			'Använd Simple Icons var som helst med en URL. Anpassa färgerna och storleken för ljusa och mörka teman. Ingen installation krävs.',
		invalid:
			'Använd endast bokstäver och siffror i ikonidentifieraren. Ange ett positivt heltal för storleken eller lämna den tom.',
		legal:
			'Innan du använder ikoner, läs Simple Icons juridisk ansvarsfriskrivning.',
		light: 'Ljust',
		loadError:
			'Kan inte ladda denna ikon. Kontrollera identifieraren eller försök igen.',
		loading: 'Loading icon...',
		open: 'Öppna SVG',
		openScreenshot: 'Öppna full-size skärmdump',
		output: 'Använd denna ikon',
		parameters: 'URL-parametrar',
		parametersHint: 'En URL med valfria parametrar.',
		previewHint:
			'Jämför de två versionerna. URL anpassar färgerna till systemtemat.',
		readme: 'Full dokumentation',
		sameColor: 'Som i ljust läge',
		size: 'Storlek (px)',
		sizeDescription:
			'Valfritt. Använd ?size=24 för att ändra storleken utan att ändra proportionerna. Kombinera flera parametrar med &.',
		sizeExample: 'Anpassa och ändra storlek',
		slug: 'Ikonidentifierare (slug)',
		slugDescription:
			'Ikonidentifieraren, till exempel simpleicons eller github. Klicka på namnet på en ikon i galleriet för att hitta den.',
		slugHint:
			'Sök efter varumärke eller ange ikonidentifieraren, till exempel simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Varumärkesfärg · viewBox',
		terminalFit: 'Anpassa viewBox till ikonen',
		terminalSized: 'Anpassa viewBox till ikonen · 48 px',
		themeExample: 'Ljust / Mörkt',
		traffic: {
			dataServed: 'Data som överförs',
			period: 'Sista 30 dagarna',
			requests: 'HTTP förfrågningar',
			uniqueVisitors: 'unika besökare',
		},
		usageNavigation: 'Välj en användningsguide',
		usages: {
			kando: {
				description:
					'Anpassa varumärket och färgen på ikoner i dina radiella menyer.',
				imageAlt:
					'Kando: s ikonplockare med Base64 / URL för att visa en vit GitHub-ikon i en radialmeny.',
				link: 'Kando:s ikontemaguide',
				steps: [
					'Öppna Kando meny redaktör, välj en meny objekt, och öppna sin ikon plockare.',
					'Välj Base64 / URL från ikon-tema nedgång.',
					'Klistra in CDN-adressen och bekräfta. Byt ut white mot ett hexvärde eller ett CSS-färgnamn för att ändra färgen på den vita GitHub-ikonen.',
				],
				tip: 'Kando innehåller monokrom och färgade Simple Icons-teman. Använd en CDN URL för att ställa in färgen själv.',
			},
			notion: {
				description:
					'Ge sidor, projekt och callouts en igenkännlig varumärkesikon.',
				imageAlt:
					'Notion: s skräddarsydda dialog med en Simple Icons CDN-URL i bildlänken.',
				link: 'Notions sida ikonguide',
				steps: [
					'Högst upp på en Notion sida, välj Lägg till ikon eller klicka på den befintliga sidan ikonen.',
					'Öppna bilduppladdningen eller anpassad bildflik, klistra sedan in en CDN bildURL i länkfältet.',
					'Bekräfta bilden för att använda den som sidoikonen. För en bild på sidan, skriv /image och använd samma URL.',
					'För att ändra ikonen för en callout, klicka på ikonen och använd samma bildlänk.',
				],
				tip: 'Detta exempel använder prefers-color-scheme. För en fast färg, använd /simpleicons/111 för en mörk ikon eller /simpleicons/eee för en ljusikon.',
			},
			raycast: {
				description:
					'Hitta en ikon och kopiera CDN-länken utan att lämna tangentbordet.',
				imageAlt:
					'Brand Icons-förlängningen visar ett sökbart nät av varumärkesikoner i Raycast.',
				link: 'Få Raycast-förlängningen',
				steps: [
					'Installera Brand Icons – simpleicons.org-förlängningen från Raycast Store.',
					'Öppna Raycast och kör Search Brand Icons för att hitta ett varumärke.',
					'Öppna den valda ikonens åtgärder och kopiera cdn.simpleicons.org-länken. Klistra in den i din app eller projekt.',
				],
				tip: 'Förlängningen låter dig också se och kopiera SVG-källan och varumärkesfärgerna och inspektera riktlinjer, källor och licenser.',
			},
			terminal: {
				description:
					'Visa ikoner inline i iTerm2 med hjälp av dess imgcat verktyg.',
				imageAlt:
					'Tre imgcat kommandon som visar Go-ikonen med dess standard viewBox, en monterad viewBox och en större storlek.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Använd iTerm2 och få imgcat-skriptet kopplat i sin officiella inline-bilddokumentation.',
					'Kör ett av kommandona nedan. Varje fetch en SVG direkt från CDN och visar den i terminalen.',
				],
				tip: 'Använd citatmärken runt webbadressen så att skalet tolkar & som en del av webbadressen. Dessa exempel kräver imgcat och en terminal som kan visa bilder.',
			},
		},
		viewboxDescription:
			'Valfritt. Använd ?viewbox=auto för att anpassa viewBox till ikonens form istället för standardtorget.',
		viewboxHint: 'Ta bort tomt utrymme för en konsekvent visuell storlek.',
	},
	controls: {
		cdnSource: 'Källkod för Simple Icons CDN',
		iconLibrarySource: 'Källkod för Simple Icons-biblioteket',
		legalDisclaimer: 'Juridisk ansvarsfriskrivning',
		websiteSource: 'Webbplatsens källkod',
	},
	font: {
		about: 'Om detta verktyg',
		aboutTitle: 'Varför ge en ikon mer rum?',
		align: 'Inriktning',
		areaHelp:
			'Unicode förbehåller sig tre privata användningsområden för anpassade karaktärer. Ett teckensnitt bestämmer vilken ikon varje kod visas.',
		ascent: 'Uppstapel',
		auto: 'Automatisk bredd',
		aware:
			'Jag ändrade kitty så att den mätte varje teckenform i Simple Icons Fit. Skaparen av kitty påpekade ett problem. Via SSH ser skalet inte mitt lokala teckensnitt. Om skalet räknar en cell och kitty använder fem, var ska skalet då rita om versionsnumret?',
		awareDemo: 'Ratatui demo',
		baseline: 'Baslinje',
		bmp: 'Det grundläggande flerspråkiga planet innehåller 6400 privata kodpunkter. Använd den för applikationer som bara stöder fyra hexadecimala siffror.',
		boxGuide:
			'Lådan visar bredden och anpassningen av ikonen före de horisontella och vertikala justeringarna.',
		building: 'Bygga typsnitt...',
		cap: 'Mitten av versaler',
		capHeight: 'Versalhöjd',
		cell: 'Cellbredd',
		cells: 'celler',
		codeHelp:
			'Bredd rundor till närmaste hela cellen för terminalnät. Breda logotyper krymper för att passa 7 celler som standard.',
		codeNote:
			'Code använder hela celler. Standardbredden är en halv em. Justera cellbredden i teckeninställningarna för att matcha terminalen.',
		compare: 'Jämför',
		conflicts: 'duplicera kodpunkter',
		content: 'Typsnittsinnehåll',
		copy: 'Kopiera ikon karaktär',
		cover: 'Runda upp till hela celler',
		custom: 'Anpassad start...',
		customHelp:
			'Ange en hexadecimal start inom ett område. Den sista koden följer av ikonräkningen. Välj ett teckensnitt för att kontrollera konflikter.',
		descent: 'Nedstapel',
		doubleNote:
			'Vissa terminaler låter dig ställa in tvetydiga tecken till två celler.',
		download: 'Ladda ner',
		drop: 'Dra en statisk TTF eller OTF-fil här för att kombinera teckensnitt. Filer finns kvar på din enhet.',
		em: '1 em',
		end: 'Slutet',
		estimated: 'Estimerat värde',
		example: 'Exempel i sammanhanget',
		experimental: 'Experimentell',
		exportDetails: 'Exportera detaljer',
		file: 'Öppen fil',
		fileError:
			'Kunde inte läsa detta teckensnitt. Prova en annan TTF eller OTF-fil.',
		fit: 'Anpassa till ikonen',
		fitHelp:
			'Bredd följer ikonens form. Breda logotyper håller sin höjd bredvid texten.',
		fitNote:
			'Terminalen kan runda fraktionella bredder eller skära av en del av ikonen.',
		fontError:
			'Kunde inte generera teckensnittet. Kontrollera teckeninställningarna eller återställa layouten.',
		fontFamily: 'Typsnittsfamilj',
		format: 'Format',
		free: 'Inga konflikter med referens teckensnittet.',
		grid: 'Rutnät',
		guide: 'Unicode referens',
		guides: 'Stödlinjer',
		halfGrid: 'Rutnät · ½ em',
		icons: 'ikoner',
		iconsOnly: 'Ikoner endast',
		intro:
			'Anpassa ikon teckensnittet med din text teckensnitt eller kombinera de två typsnitten i en enda fil.',
		invalid: 'Kontrollera de markerade teckensnittsinställningarna.',
		invalidCells:
			'Ange ett positivt heltal eller lämna fältet tomt för obegränsad bredd.',
		invalidRange:
			'Ange en hexadecimal start som passar alla ikoner i ett privat bruk område.',
		keepIcons: 'Använd ikoner istället',
		keepText: 'Håll originalkaraktärer',
		layout: 'Ikonlayout',
		learn: 'Unicode privatanvändning FAQ',
		license:
			'Kontrollera att typsnittslicensen tillåter ändringar och din avsedda användning.',
		line: 'Centrum för linje',
		lineGap: 'Radavstånd',
		loading: 'Läsa typsnittet...',
		lookupExample: 'Simple Icons Code med standardintervallet för Unicode',
		lookupTitle: 'Tänk om det räckte med en slug?',
		lookupVision:
			'Experimentella SIFM-metadata i varje exporterad fil kopplar redan varje slug till en Unicode-kodpunkt. Jag vill att en app ska kunna fråga terminalen efter ”go” och få kodpunkten och den rekommenderade bredden från det installerade teckensnittet. Då slipper användaren skriva ett eget skalskript för att läsa filen.',
		maxCells: 'Max celler per ikon',
		measurement:
			'System Monospace mätvärden är uppskattningar. Öppna en teckenfil för exakta mätvärden.',
		merged: 'Sammanfogad font',
		mergeError:
			'Kunde inte sammanfoga detta teckensnitt. Prova en annan statisk typsnitt eller export ikoner.',
		mergeWarning:
			'För delade kodpunkter prioriteras den valda karaktären. Andra koder förblir oförändrade.',
		metadataHelp:
			'Varje typsnitt innehåller Simple Icons Font Metadata (SIFM), en JSON-post i OpenType-metabordet. Ikonfältet associerar varje identifierare med sin Unicode-kodpunkt, även för anpassade intervall.',
		metadataMerge:
			'Om du håller den ursprungliga karaktären av referens teckensnittet i en konflikt, är motsvarande ikon inte ingår i listan.',
		metadataTitle: 'Hitta en ikon genom dess identifierare',
		metrics: 'Typsnittsmått',
		monospace: 'Systemets typsnitt med fast bredd',
		nearestEm: 'Närmast 1 em',
		needFont: 'Välj en statisk TTF eller OTF för att slå samman.',
		none: 'Inga matchande teckensnitt',
		offsetX: 'Horisontell kompensation',
		offsetY: 'Vertikal kompensation',
		omitted: 'Omitterad från denna export',
		one: 'Enkel bredd (1 cell)',
		oneCell: '1 cell',
		origin:
			'Jag ville att Go-logotypen i min skalprompt skulle vara lika lätt att läsa som versionsnumret bredvid. I två celler var den pytteliten. Fem var lagom.',
		original: 'Simple Icons',
		originalHelp:
			'Använd det aktuella startvärdet av Simple Icons Font för kompatibilitet med samma version.',
		planeA:
			'Plan 15 har ytterligare 65 534 kodpunkter om ett annat typsnitt redan använder plan 16.',
		planeB:
			'Plan 16 har 65 534 kodpunkter. Här söker vi först efter ett ledigt block för alla ikoner.',
		preview: 'Direktförhandsvisning',
		promptExample:
			'Samma Go-karaktär i ett skalprompt, med två och fem kolumner.',
		protocol: 'OSC 66 dokumentation',
		provided:
			'Han föreslog att teckensnittet skulle rekommendera en bredd. När appen byggs kan den läsa bredden från Simple Icons Code, räkna med fem celler för Go och begära dem med OSC 66. Det fungerar i oförändrad kitty. Få terminaler stöder detta och gränsen på en rad är sju celler.',
		providedDemo: 'OSC 66 demo',
		purpose:
			'Jag byggde verktyget för att fler terminaler ska kunna ge varje ikon så mycket plats den behöver och ändå låta den kopieras som ett enda tecken.',
		range: 'Unicode-serien',
		reference: 'Referenstypsnitt',
		regularHelp:
			'Varje ikon tar två celler. Använd den för att rada upp ikoner i en lista.',
		releaseHelp:
			'Varje kod är summan av startvärdet och ikonens position i listan. Lägga till eller ta bort ikoner kan ändra efterföljande koder. Vi planerar att tilldela permanenta koder till ikonerna. Till dess använder du samma version av teckensnittet och ikonlistan.',
		releases: 'Vad händer med uppgradering?',
		remapped: 'Använd de nya karaktärskoderna med detta teckensnitt.',
		reset: 'Återställ',
		restore: 'Använd system standard',
		sample: 'Prova ikon',
		search: 'Sök installerade teckensnitt',
		seven: '7 celler',
		shareFeedback: 'Dela resultat eller idéer',
		size: 'Ikonstorlek',
		start: 'Börja (hexadecimal)',
		status: 'Alla funktioner på denna sida är experimentella.',
		storyCredit: 'Berättat av {}',
		style: 'Typsnittsvariant',
		suggest: 'Använd föreslagen start',
		system: 'Systemfonter',
		systemError:
			'Lokala teckensnitt är otillgängliga. Öppna en TTF eller OTF-fil istället.',
		terminalCheck: 'Kontrollera kompatibilitet med OSC 66',
		terminalCompatibility: 'Terminal kompatibilitet',
		terminalHelp: 'Använda Code i en terminal',
		terminalNote:
			'Hitta ikonidentifieraren i SIFM.icons och dess glyf i cmap. Dela bredden i hmtx av SIFM.cellWidth. För en enda rad med OSC 66, använd på de flesta 7 celler per ikon. Använd samma nummer för layouten och parametern w.',
		terminalProtocol:
			'Ansökningar kan begära fler celler med OSC 66. Terminalerna kitty och Contour stöder detta protokoll. Terminalen foot stöder endast breddförfrågningar. I våra tester ignorerade Rex (server 1.0.1), iTerm2 3.7.11beta2 och Ghostty 1.4.0 sekvensen och visade inte ikonen.',
		terminalResult:
			'Om B visas direkt under 7, är bredden korrekt. Om den andra raden visar AB ignorerade terminalen sekvensen. I detta fall använda en textetikett.',
		terminalSupport:
			'Testa bredden och berätta vilken terminal och version du använder och i vilken kolumn B hamnar. Utvecklar du en terminal eller ett skal? Hur skulle du göra uppslaget via SSH?',
		terminalTest:
			'Kör detta kommando i Bash eller Zsh för att reservera fem celler för X. Du behöver inte en ikon teckensnitt.',
		terminalWidths:
			'Webbläsaren använder de bredder som anges i teckensnittet. Många terminaler reserverar endast en eller två celler per ikon. Jämför Go-logotypen i två och fem celler med samma teckenstorlek.',
		top: 'Uppstapel',
		tryCode: 'Förhandsgranskning · Code · 7 celler',
		tryFit: 'Förhandsgranskning · Fit',
		two: 'Dubbelbredd (2 celler)',
		unitsPerEm: 'Enheter per em',
		unlimited: 'Obegränsad',
		unsupported:
			'Sammanslagning kräver en statisk TTF eller OTF utan färgglyfer.',
		useReference: 'Applicera referensvärden',
		variantExample:
			'Go ikon med standardinställningar och en halv em per cell.',
		variantHelp:
			'Varje variant börjar med en annan breddregel. Du kan anpassa alla tre.',
		versionNotice: 'Uppdateringar kan ändra vilken ikon en kod visas.',
		warning:
			'Dessa koder finns också i referens teckensnittet. Prioritera Simple Icons för dessa tecken. De ursprungliga koderna förblir oförändrade.',
		width: 'Bredd',
		widthNote: 'Terminaler kan fortfarande behandla varje ikon som en kolumn.',
		x: 'Mitten av gemener',
		xHeight: 'x-höjd',
	},
	footer: {
		iconMissing: 'Saknas en ikon?',
		iconOutdated: 'Ikon är föråldrad?',
		line1:
			'Ett {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md}-projekt som underhålls av {Simple Icons-bidragsgivare|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Använd {GitHub|https://github.com/simple-icons/simple-icons} för förfrågningar, rättelser och bidrag.',
		line3:
			'Vänligt stödd av dina donationer på {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Gjord med ❤️ på GitHub',
		reportOutdated: 'Rapportera föråldrad ikon',
		submitRequest: 'Skicka in en förfrågan',
	},
	global: {
		clearSearch: 'Rensa sökning',
		close: 'Stäng',
		preview: 'Förhandsgranskning',
		retry: 'Försök igen',
		settings: 'Inställningar',
	},
	header: {
		iconPreviewer: 'Förhandsvisningsgenerator',
		openGraphGenerator: 'OpenGraph-generator',
	},
	magnets: {
		allIcons: 'Alla ikoner',
		baseBorder: 'Bas / kant',
		baseColor: 'Basfärg',
		baseThickness: 'Bastjocklek',
		bevel: 'Fasade',
		blackWhite: 'Svartvitt',
		brandWhite: 'Varumärke på vitt',
		building: 'Skapar…',
		chooseIcon: 'Välj en ikon',
		circle: 'Cirkel',
		circleDesc: 'Rund bas',
		components:
			'Basen har {} separata delar. Öka kanten eller välj en fyrkantig eller rund bas för att förena dem.',
		customize: 'Anpassa och exportera',
		diameter: 'Diameter',
		exportCredit: '3MF-export med {}',
		exportError: 'Exporten misslyckades. Försök igen.',
		exporting: 'Exporterar…',
		exportMagnet: 'Exportera magnet',
		favorites: 'Utvalda ikoner',
		filled: 'Slutna mellanrum fylls med basfärgen.',
		format3mf: '3MF · Färgbara delar',
		formatPng: 'PNG · Transparent',
		formatStl: 'STL · Sammanslagen modell',
		formatSvg: 'SVG · Vektor',
		front: 'Framifrån',
		frontHint: 'Framifrån · Matchar exporterade konturer',
		frontLabel: '{}-magnet framifrån',
		help: 'Så fungerar det',
		helpBack:
			'Fäst magnetfolie på den plana baksidan. Vikten uppskattas för PLA.',
		helpExport:
			'Öppna 3MF som ett Bambu Studio-projekt för att färgsätta varje Logo part. Kontrollera skrivarinställningarna före skivning. STL är sammanslagen utan färger.',
		helpIntro:
			'Välj en ikon och justera form, storlek och färger. Basen är som standard 3 mm tjock med 1 mm relief.',
		helpOutline:
			'Kontur lägger till en kant på 2,5 mm och fyller slutna mellanrum. Fyrkantiga och runda baser tillåter ikonförskjutning i millimeter.',
		horizontal: 'Horisontell förskjutning',
		horizontalHint: 'Negativt: vänster · Positivt: höger',
		icon: 'Ikon',
		iconColor: 'Ikonfärg',
		iconCount: 'Ikoner: {}',
		iconScale: 'Ikonskala',
		longestSide: 'Längsta sidan',
		magnetStyle: 'Magnetstil',
		maintainerCredit:
			'Skapat och underhållet med ♥ av {}, medlem i Simple Icons-teamet.',
		miter: 'Spetsiga',
		modelError:
			'Kunde inte skapa modellen. Justera inställningarna och försök igen.',
		name: '3D-magneter',
		next: 'Nästa sida',
		noContours: 'Ikonen saknar slutna konturer att bygga.',
		orbit: 'Dra för att rotera · Rulla för att zooma',
		outline: 'Kontur',
		outlineDesc: 'Följer ikonen',
		outlineHint: 'Standard: 2,5 mm.',
		outlineJoin: 'Hörnfog',
		outlineWidth: 'Kantbredd',
		overhang:
			'Ikonen går utanför basen. Minska skalan, justera förskjutningen eller byt basform.',
		parts: 'Bas + {} ikondelar · Välj färger i Bambu Studio',
		pathCredit: 'Banuppdelning med {}',
		pngHint: 'Transparent bakgrund · Längsta sidan 2048 px',
		position: 'Ikonposition',
		positionHint: 'Finjustera det visuella centrumet.',
		presets: 'Förval',
		previewLabel: '3D-förhandsvisning av magneten. Dra för att rotera.',
		previewUnavailable:
			'3D-förhandsvisningen är inte tillgänglig. Byt till framvy. Du kan fortfarande exportera.',
		previous: 'Föregående sida',
		printThickness: 'Utskriftstjocklek',
		radius: 'Hörnradie',
		ready: '{} klar',
		recenter: 'Centrera',
		reliefHeight: 'Reliefhöjd',
		resetOffsets: 'Återställ förskjutningar',
		resetView: 'Återställ vy',
		results: 'Sökresultat',
		round: 'Runda',
		searchIcons: 'Sök ikoner',
		size: 'Storlek',
		sizeShape: 'Storlek och form',
		square: 'Rundad kvadrat',
		squareDesc: 'Mjuka hörn',
		stlHint: 'Utan färgdata · Importera i millimeter',
		svgHint: 'Verklig storlek i millimeter · Bas- och ikonkonturer',
		swap: 'Byt',
		thickness: 'Tjocklek',
		trySearch: 'Prova ett annat varumärke',
		value: 'Värde för {}',
		vertical: 'Vertikal förskjutning',
		verticalHint: 'Negativt: nedåt · Positivt: uppåt',
		view3d: '3D-vy',
		weight: 'Beräknad vikt',
		whiteBrand: 'Vitt på varumärkesfärg',
	},
	modal: {
		aliases: 'Alternativa namn',
		color: 'Färg',
		copied: '{} kopierat till urklipp',
		copy: 'Kopiera {}',
		download: 'Ladda ner',
		guidelines: 'Varumärkesriktlinjer',
		license: 'Licens',
		source: 'Källa',
		sourceAndGuidelines: 'Källa och riktlinjer',
		svgColored: 'färgad SVG',
		svgPath: 'Endast sökväg',
		svgPlain: 'Enfärgad SVG',
		title: 'Varumärke',
	},
	openGraph: {
		apply: 'Tillämpa ändringar',
		canvas: 'Inställningar för arbetsytan',
		clipboardUnavailable:
			'Den här webbläsaren stöder inte kopiering av bilder. Ladda ner bilden.',
		copied: 'Bilden har kopierats till urklipp',
		copy: 'Kopiera bild',
		copyError:
			'Bilden kunde inte kopieras. Kontrollera behörigheterna för urklipp eller ladda ner bilden.',
		description: 'Skapa en bild att dela med Simple Icons.',
		download: 'Ladda ner {}',
		downloaded: 'Bilden har laddats ner',
		export: 'Exportera bild',
		exportError: 'Bilden kunde inte exporteras. Försök igen.',
		exportHint:
			'Nedladdningar använder arbetsytans ursprungliga storlek. Bilder kopieras som PNG.',
		format: 'Filformat',
		gap: 'Avstånd',
		height: 'Höjd',
		invalidSettings:
			'Använd mått på 128–4096 px, ikoner på 8–256 px och avstånd på 0–256 px. Ikonen med marginaler måste rymmas på arbetsytan.',
		loading: 'Läser in ikoner…',
		originalSize: 'Exporteras i ursprunglig storlek',
		preview: 'Förhandsvisning',
		reset: 'Återställ',
		shuffleIcons: 'Sortera slumpmässigt',
		size: 'Ikonstorlek',
		width: 'Bredd',
	},
	preview: {
		available: 'finns på simpleicons.org',
		brand: 'Varumärke',
		centered: 'Ikonen måste vara centrerad vid (12, 12).',
		collinear: 'Ta bort det överflödiga kollineära linjesegmentet.',
		copyScreenshot: 'Kopiera förhandsvisning',
		downloadSvg: 'Ladda ner SVG',
		exportError: 'Bilden kunde inte exporteras. Försök igen.',
		fix: 'Fixa',
		iconCount: '{} varumärkesikoner i SVG-format',
		imageTitle: 'Förhandsvisning av {}',
		invalidFile: 'Ladda upp en SVG-fil som innehåller en sökväg.',
		invalidPath: 'Ange en giltig SVG-sökväg med en storlek större än noll.',
		loadError: 'Ikonerna kunde inte läsas in. Försök igen.',
		moreSuggestions: 'Fler förslag',
		negativeZero: 'Ersätt negativ nolla med noll.',
		path: 'Sökväg',
		precision: 'Använd högst tre decimaler.',
		savePreview: 'Spara förhandsvisning',
		show: 'Visa',
		size: 'Ikonens längsta sida måste vara 24px.',
		uploadSvg: 'Ladda upp SVG',
	},
	search: {
		noIconsFound: 'Inga ikoner hittades',
		searchByBrand: 'Sök efter varumärke...',
	},
	settings: {
		actual: 'Ursprungliga färger',
		actualTooltip:
			'Visar ikonernas ursprungliga färger. Vissa kan vara svåra att se.',
		contrast: 'Kontrast',
		contrastTooltip: 'Justerar ikonfärger som ligger för nära bakgrundsfärgen.',
		language: 'Byt språk',
		reset: 'Återställ',
		themeAuto: 'Systemets färgschema',
		themeDark: 'Mörkt färgschema',
		themeLight: 'Ljust färgschema',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} SVG ikoner för populära varumärken',
		share: 'Dela detta',
		yourMastodonInstance: 'Din Mastodon-instans',
	},
	thirdParties: {
		extensions: 'Tillägg',
		libraries: 'Bibliotek',
	},
};

export default translation;
