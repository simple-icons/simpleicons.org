import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description: 'Reclama poate fi blocată sau indisponibilă temporar.',
		label: 'Susține Simple Icons',
		loading: 'Un mic spațiu pentru susținere',
		support:
			'Reclamele ajută la susținerea Simple Icons. Mulțumim pentru înțelegere.',
		unavailable: 'În mod normal, aici ar apărea o reclamă',
	},
	catalog: {
		loadError: 'Pictogramele nu au putut fi încărcate. Încearcă din nou.',
		loading: 'Se încarcă',
		searchError:
			'Nu s-a putut căuta în lista de pictograme. Încercați din nou.',
	},
	cdn: {
		autoViewbox: 'Adaptează viewBox la pictogramă',
		brandColor: 'Culoarea mărcii',
		build: 'Creează URL-ul pictogramei',
		buildHint:
			'Personalizați pictograma și copiați rezultatul în proiectul dumneavoastră.',
		color: 'Culoare în modul luminos',
		colorDescription:
			'Opţional. Utilizați o valoare hexazecimala de 3, 4, 6 sau 8 cifre sau un nume de culoare CSS. O valoare goală sau invalidă restabilește culoarea mărcii.',
		colorHint:
			'Introduceți o valoare hexazecimală fără # sau un nume de culoare CSS. Lăsați ambele câmpuri goale pentru a utiliza culoarea mărcii. Introduceți _ pentru a utiliza culoarea mărcii într-un singur mod.',
		customExample: 'Nume de culori CSS',
		dark: 'Întunecat',
		darkColor: 'Culoare în modul întunecat',
		darkDescription:
			'Culoare opțională pentru prefers-color-scheme: dark. Utilizați _ pentru culoarea mărcii în oricare mod.',
		defaultExample: 'Culoarea mărcii',
		description: 'O pictogramă. Un URL. Gata de utilizare.',
		elsewhere: 'Alte utilizări',
		elsewhereHint:
			'Aduceţi icoane de marcă în uneltele voastre de zi cu zi. Copiați un URL de la constructorul de mai sus, sau începeți cu unul dintre aceste exemple.',
		examples: 'Câteva moduri de a-l folosi',
		examplesHint: 'Alege un exemplu pentru a încerca în constructor.',
		format: 'Formatul codului',
		github: 'Vizualizează pe GitHub',
		intrinsicSize: 'Implicit',
		intro:
			'Utilizați Simple Icons oriunde cu un URL. Personalizați culorile și dimensiunea pentru tematici luminoase și întunecate. Nu este necesară instalarea.',
		invalid:
			'A se utiliza numai litere și numere în identificatorul pictogramei. Introduceți un număr întreg pozitiv pentru dimensiunea sau lăsați-l gol.',
		legal:
			'Înainte de a utiliza icoane, vă rugăm să citiți disclaimer legal Simple Icons.',
		light: 'Luminos',
		loadError:
			'Nu pot încărca această pictogramă. Verificați identificatorul sau încercați din nou.',
		loading: 'Se încarcă pictograma...',
		open: 'Deschide SVG',
		openScreenshot: 'Deschide o captură de ecran de mărime completă',
		output: 'Utilizați această pictogramă',
		parameters: 'Parametrii URL',
		parametersHint: 'Un URL cu parametri opţionali.',
		previewHint:
			'Compară cele două versiuni. URL-ul adaptează culorile la tema sistemului.',
		readme: 'Documentație completă',
		sameColor: 'Ca în modul luminos',
		size: 'Dimensiune (px)',
		sizeDescription:
			'Opţional. Utilizați ?size=24 pentru a schimba dimensiunea fără a schimba proporțiile. Combină mai mulți parametri cu &.',
		sizeExample: 'Ajustare și redimensionare',
		slug: 'Identificatorul pictogramei (slug)',
		slugDescription:
			'Identificatorul pictogramei, de exemplu simpleicons sau github. Faceți clic pe numele unei icoane din galerie pentru a o găsi.',
		slugHint:
			'Căutaţi după marcă sau introduceţi identificatorul de pictogramă, de exemplu simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Culoarea mărcii · viewBox',
		terminalFit: 'Adaptează viewBox la pictogramă',
		terminalSized: 'Adaptează viewBox la pictogramă · 48 px',
		themeExample: 'Luminos / Întunecat',
		traffic: {
			dataServed: 'Date transferate',
			period: 'Ultimele 30 de zile',
			requests: 'Cereri HTTP',
			uniqueVisitors: 'vizitatori unici',
		},
		usageNavigation: 'Alegeți un ghid de utilizare',
		usages: {
			kando: {
				description:
					'Personalizați marca și culoarea icoanelor în meniurile radiale.',
				imageAlt:
					'Picker de pictogramă Kando se folosește de Base64 / URL pentru a afișa o pictogramă albă GitHub într-un meniu radial.',
				link: 'Ghid tematic de pictogramă Kando',
				steps: [
					'Deschideţi editorul de meniu Kando, selectaţi un element de meniu, şi deschideţi picker-ul.',
					'Alegeți Base64 / URL din pictograma-tema picătură.',
					'Lipește URL-ul CDN și confirmă. Pentru a schimba culoarea pictogramei albe GitHub, înlocuiește white cu o valoare hexazecimală sau un nume de culoare CSS.',
				],
				tip: 'Kando include teme monocrome și colorate Simple Icons. Utilizați un URL CDN pentru a seta culoarea singur.',
			},
			notion: {
				description:
					'Dați pagini, proiecte și apeluri o pictogramă de marcă care poate fi recunoscută.',
				imageAlt:
					'Fereastra Notion pentru pictograme personalizate, cu un URL Simple Icons CDN în câmpul pentru legătură.',
				link: 'Ghid de pictogramă pagina Notion',
				steps: [
					'În partea de sus a unei pagini Notion, alegeți Adaugă pictogramă sau faceți clic pe pictograma paginii existente.',
					'Deschideți încărcarea imaginii sau tab-ul personalizat-imagine, apoi lipiți un URL de imagine CDN în câmpul link.',
					'Confirmați imaginea pentru a o utiliza ca pictograma paginii. Pentru o imagine din interiorul paginii, tastaţi /image şi utilizaţi acelaşi URL.',
					'Pentru a schimba pictograma unui callout, faceți clic pe pictogramă și utilizați același link de imagine.',
				],
				tip: 'Acest exemplu folosește prefers-color-scheme. Pentru o culoare fixă, utilizați /simpleicons/111 pentru o pictogramă închisă sau /simpleicons/eee pentru o pictograma de lumină.',
			},
			raycast: {
				description:
					'Găsiți o pictogramă și copiați link-ul CDN fără a părăsi tastatura.',
				imageAlt:
					'Extensia Brand Icons arată o grilă de icoane de marcă în Raycast.',
				link: 'Obține extensia Raycast',
				steps: [
					'Instalați extensia Brand Icons – simpleicons.org din Raycast Store.',
					'Deschideţi Raycast şi executaţi Search Brand Icons pentru a găsi un brand.',
					'Deschideți acțiunile selectate iconiță și copiați link-ul cdn.simpleicons.org. Lipește-l în aplicație sau proiect.',
				],
				tip: 'De asemenea, extensia vă permite să vizualizați și să copiați SVG sursă și culori de marcă, precum și să inspectați liniile directoare, surse și licențe.',
			},
			terminal: {
				description:
					'Afișează icoanele în linie iTerm2 utilizând utilitatea imgcat.',
				imageAlt:
					'Trei comenzi imgcat care afișează pictograma Go cu viewBox implicit, un viewBox montat, și o dimensiune mai mare.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Utilizați iTerm2 și obțineți scriptul imgcat legat în documentația sa oficială de inline-imagine.',
					'Rulați una dintre comenzile de mai jos. Fiecare aduce un SVG direct de la CDN și îl afișează în terminal.',
				],
				tip: 'Utilizaţi ghilimele în jurul URL-ului astfel încât scoica să interpreteze & ca parte a URL-ului. Aceste exemple necesită imgcat și un terminal care poate afișa imagini.',
			},
		},
		viewboxDescription:
			'Opţional. Utilizați ?viewbox=auto pentru a adapta viewBox la forma pictogramei în loc de pătratul implicit.',
		viewboxHint:
			'Îndepărtaţi spaţiul gol pentru o dimensiune vizuală consistentă.',
	},
	controls: {
		cdnSource: 'Codul sursă al Simple Icons CDN',
		iconLibrarySource: 'Codul sursă al bibliotecii Simple Icons',
		legalDisclaimer: 'Avertisment legal',
		websiteSource: 'Codul sursă al site-ului',
	},
	font: {
		about: 'Despre acest instrument',
		aboutTitle: 'De ce are nevoie o pictogramă de mai mult spațiu?',
		align: 'Aliniere',
		areaHelp:
			'Unicode rezerva trei zone de utilizare privată pentru caractere personalizate. Un font decide ce pictogramă afișează fiecare cod.',
		ascent: 'Ascendentă',
		auto: 'Lăţime automată',
		aware:
			'Am modificat kitty pentru a măsura fiecare glif din Simple Icons Fit. Autorul kitty mi-a semnalat o problemă. Prin SSH, shell-ul nu vede fontul meu local. Dacă numără o celulă și kitty folosește cinci, unde va redesena versiunea?',
		awareDemo: 'Ratatui demo',
		baseline: 'Linia de bază',
		bmp: 'Planul multilingv de bază conține 6400 puncte de cod private. Utilizați-l pentru aplicații care suportă doar patru cifre hexazecimale.',
		boxGuide:
			'Caseta prezintă lățimea și alinierea pictogramei înainte de ajustările orizontale și verticale.',
		building: 'Fontul clădirii...',
		cap: 'Centrul majusculelor',
		capHeight: 'Înălțimea literelor mari',
		cell: 'Lăţimea celulei',
		cells: 'celule',
		codeHelp:
			'Gloanţe de lăţime până la cea mai apropiată celulă pentru reţele terminale. Logo-urile largi se micșorează pentru a se potrivi 7 celule în mod implicit.',
		codeNote:
			'Code utilizează celule întregi. Lățimea implicită este de o jumătate de em. Ajustează lățimea celulei în setările fontului pentru a se potrivi cu terminalul.',
		compare: 'Compară',
		conflicts: 'puncte de cod duplicate',
		content: 'Conținutul fontului',
		copy: 'Copiază caracterul de pictogramă',
		cover: 'Rotunjiți până la celule întregi',
		custom: 'Start personalizat...',
		customHelp:
			'Introduceți un start hexazecimal într-o singură zonă. Ultimul cod urmează de la numărul de icoane. Alegeți un font pentru a verifica conflictele.',
		descent: 'Descendentă',
		doubleNote:
			'Unele terminale vă permit să setați caractere ambigue la două celule.',
		download: 'Descărcare',
		drop: 'Trageți un fișier static TTF sau OTF aici pentru a combina fonturi. Dosarele rămân pe dispozitivul tău.',
		em: '1 em',
		end: 'Sfârşit',
		estimated: 'Valoare estimată',
		example: 'Exemplu în context',
		experimental: 'Experimental',
		exportDetails: 'Detaliile exportului',
		file: 'Deschide fișierul',
		fileError:
			'Nu am putut citi acest font. Încercaţi un alt fişier TTF sau OTF.',
		fit: 'Adaptare la pictogramă',
		fitHelp:
			'Lățimea urmează forma icoanei. Sigle largi păstrează înălțimea lor alături de text.',
		fitNote:
			'Terminalul poate rotunji lățimile fracționate sau tăia o parte din pictogramă.',
		fontError:
			'Nu am putut genera fontul. Verificați setările fontului sau resetați aranjamentul.',
		fontFamily: 'Familie font',
		format: 'Format',
		free: 'Nu există conflicte cu fontul de referință.',
		grid: 'Grilă',
		guide: 'Referință Unicode',
		guides: 'Linii directoare',
		halfGrid: 'Grilă · ½ em',
		icons: 'iconițe',
		iconsOnly: 'Numai iconițe',
		intro:
			'Aliniază fontul de pictogramă cu fontul de text sau combină cele două fonturi într-un singur fișier.',
		invalid: 'Verificați setările de font evidențiate.',
		invalidCells:
			'Introduceți un număr întreg pozitiv sau lăsați câmpul gol pentru lățime nelimitată.',
		invalidRange:
			'Introduceți un start hexazecimal care se potrivește tuturor pictogramelor dintr-o singură zonă de utilizare privată.',
		keepIcons: 'Utilizați icoane în schimb',
		keepText: 'Păstrați caractere originale',
		layout: 'Configurare pictogramă',
		learn: 'Unicode FAQ pentru utilizare privată',
		license:
			'Verificați dacă licența fontului permite modificarea și utilizarea preconizată.',
		line: 'Centrul liniei',
		lineGap: 'Spațiere între rânduri',
		loading: 'Citind fontul...',
		lookupExample: 'Simple Icons Code cu intervalul Unicode implicit',
		lookupTitle: 'Dacă ar fi suficient un slug?',
		lookupVision:
			'Metadatele experimentale SIFM din fiecare font exportat asociază deja identificatorii cu puncte de cod Unicode. Mi-aș dori ca aplicația să poată cere „go” terminalului și să primească punctul de cod și lățimea recomandată din fontul instalat. Astfel nimeni nu ar mai scrie un script shell pentru a citi fontul.',
		maxCells: 'Celule Max per pictogramă',
		measurement:
			'Calculele monospaţiale ale sistemului sunt estimări. Deschideți un fișier de fonturi pentru măsurători exacte.',
		merged: 'Font combinat',
		mergeError:
			'Nu s-a putut uni acest font. Încearcă un alt font static sau doar icoane de export.',
		mergeWarning:
			'Pentru punctele de cod partajate, caracterul selectat are prioritate. Alte coduri rămân neschimbate.',
		metadataHelp:
			'Fiecare font conține Simple Icons Font Metadata (SIFM), o înregistrare JSON în tabelul meta OpenType. Câmpul de iconițe asociază fiecare identificator cu punctul său de cod Unicode, chiar și pentru intervalele personalizate.',
		metadataMerge:
			'Dacă păstrați caracterul original al fontului de referință într-un conflict, pictograma corespunzătoare nu este inclusă în listă.',
		metadataTitle: 'Găsește o pictogramă după identificatorul său',
		metrics: 'Metricile fontului',
		monospace: 'Font monospațiat de sistem',
		nearestEm: 'Cel mai apropiat de 1 em',
		needFont: 'Alegeți un TTF static sau OTF pentru fuzionare.',
		none: 'Fără fonturi de potrivire',
		offsetX: 'Offset orizontal',
		offsetY: 'Offset vertical',
		omitted: 'Omitet din acest export',
		one: 'Lăţime unică (1 celulă)',
		oneCell: '1 celulă',
		origin:
			'Voiam ca sigla Go din linia de comandă să fie la fel de lizibilă ca versiunea de lângă ea. În două celule era minusculă. Cinci erau ideale.',
		original: 'Simple Icons',
		originalHelp:
			'Utilizați valoarea curentă de pornire a Simple Icons Font pentru compatibilitate cu aceeași versiune.',
		planeA:
			'Planul 15 oferă încă 65.534 de puncte de cod dacă alt font folosește deja planul 16.',
		planeB:
			'Planul 16 are 65.534 de puncte de cod. Aici căutăm mai întâi un bloc liber pentru toate pictogramele.',
		preview: 'Previzualizare live',
		promptExample:
			'Același caracter Go într-o coajă prompt, folosind două și cinci coloane.',
		protocol: 'Documentație OSC 66',
		provided:
			'El a propus ca fontul să recomande o lățime. La compilare, aplicația o poate citi din Simple Icons Code, poate rezerva cinci celule pentru Go și le poate cere prin OSC 66. Funcționează în kitty fără modificări. Puține terminale acceptă acest protocol, iar limita pe un rând este de șapte celule.',
		providedDemo: 'OSC 66 demo',
		purpose:
			'Am creat acest instrument pentru ca terminalele să poată oferi fiecărei pictograme tot spațiul necesar, iar la copiere să rămână un singur caracter.',
		range: 'Gama Unicode',
		reference: 'Font de referință',
		regularHelp:
			'Fiecare pictogramă ia două celule. Foloseşte-l pentru a alinia icoanele într-o listă.',
		releaseHelp:
			'Fiecare cod este suma valorii inițiale și poziția pictogramei din listă. Adăugarea sau eliminarea pictogramelor poate modifica codurile ulterioare. Plănuim să atribuim coduri permanente icoanelor. Până atunci, utilizați aceeași versiune a fontului și a listei de pictograme.',
		releases: 'Ce se întâmplă pe upgrade?',
		remapped: 'Utilizați noile coduri de caractere cu acest font.',
		reset: 'Reinițializează',
		restore: 'Folosește implicit sistemul',
		sample: 'Pictograma eșantionului',
		search: 'Caută fonturi instalate',
		seven: '7 celule',
		shareFeedback: 'Trimite rezultate sau idei',
		size: 'Dimensiunea pictogramă',
		start: 'Start (hexazecimal)',
		status: 'Toate funcţiile de pe această pagină sunt experimentale.',
		storyCredit: 'Poveste relatată de {}',
		style: 'Variantă de font',
		suggest: 'Folosește startul sugerat',
		system: 'Fonturi de sistem',
		systemError:
			'Fonturile locale nu sunt disponibile. Deschideți un fișier TTF sau OTF.',
		terminalCheck: 'Verifica compatibilitatea cu OSC 66',
		terminalCompatibility: 'Compatibilitate terminală',
		terminalHelp: 'Folosind Code într-un terminal',
		terminalNote:
			'Găsiți identificatorul de icoane în SIFM.icons și gliful său în cmap. Divideți lățimea în hmtx de SIFM.cellWidth. Pentru un singur rând cu OSC 66, se utilizează cel mult 7 celule per pictogramă. Utilizați același număr pentru aspectul și parametrul w.',
		terminalProtocol:
			'Aplicațiile pot solicita mai multe celule cu OSC 66. Terminalele kitty şi Contour susţin acest protocol. Terminalul foot suportă doar cererile de lățime. În testele noastre, Rex (server 1.0.1), iTerm2 3.7.11beta2 şi Ghostty 1.4.0 au ignorat secvenţa şi nu au afişat pictograma.',
		terminalResult:
			'Dacă B apare direct sub 7, lățimea este corectă. Dacă a doua linie afișează AB, terminalul a ignorat secvența. În acest caz, utilizați o etichetă de text.',
		terminalSupport:
			'Testează lățimea și spune-ne ce terminal și versiune folosești și în ce coloană apare B. Dacă dezvolți un terminal sau un shell, cum ai implementa căutarea prin SSH?',
		terminalTest:
			'Rulați această comandă în Bash sau Zsh pentru a rezerva cinci celule pentru X. Nu aveți nevoie de un font pictogramă.',
		terminalWidths:
			'Browser-ul utilizează lățimile specificate în font. Multe terminale rezervă doar una sau două celule pe pictogramă. Comparați logo-ul Go în două și cinci celule cu aceeași dimensiune a fontului.',
		top: 'Ascendentă',
		tryCode: 'Previzualizare · Code · 7 celule',
		tryFit: 'Previzualizare · Fit',
		two: 'Lăţime dublă (2 celule)',
		unitsPerEm: 'Unități per em',
		unlimited: 'Nelimitat',
		unsupported:
			'Combinare necesită un static TTF sau OTF fără glife de culoare.',
		useReference: 'Aplică indicatori de referință',
		variantExample:
			'Pictograma Go cu setări implicite și o jumătate de em pe celulă.',
		variantHelp:
			'Fiecare variantă începe cu o regulă de lățime diferită. Le poţi personaliza pe toate trei.',
		versionNotice:
			'Actualizările pot modifica icoana pe care o afișează un cod.',
		warning:
			'Aceste coduri există și în fontul de referință. Dă prioritate Simple Icons pentru aceste caractere. Codurile originale rămân neschimbate.',
		width: 'Lățime',
		widthNote:
			'Terminalele pot trata în continuare fiecare pictogramă ca pe o coloană.',
		x: 'Centrul minusculelor',
		xHeight: 'Înălţime x',
	},
	footer: {
		iconMissing: 'Lipsește o pictogramă?',
		iconOutdated: 'Pictogramă depășită?',
		line1:
			'Un proiect {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} întreținut de {colaboratorii Simple Icons|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Folosește {GitHub|https://github.com/simple-icons/simple-icons} pentru solicitări, corecții și contribuții.',
		line3:
			'Susținut amabil de donațiile tale pe {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Făcut cu ❤️ pe GitHub',
		reportOutdated: 'Raportează pictogramă depășită',
		submitRequest: 'Trimite o solicitare',
	},
	global: {
		clearSearch: 'Șterge căutarea',
		close: 'Închide',
		preview: 'Previzualizare',
		retry: 'Încearcă din nou',
		settings: 'Setări',
	},
	header: {
		iconPreviewer: 'Generator de previzualizare',
		openGraphGenerator: 'Generator OpenGraph',
	},
	magnets: {
		allIcons: 'Toate pictogramele',
		baseBorder: 'Bază / margine',
		baseColor: 'Culoarea bazei',
		baseThickness: 'Grosimea bazei',
		bevel: 'Teșite',
		blackWhite: 'Alb-negru',
		brandWhite: 'Marcă pe alb',
		building: 'Se generează…',
		chooseIcon: 'Alege o pictogramă',
		circle: 'Cerc',
		circleDesc: 'Bază circulară',
		components:
			'Baza are {} părți separate. Mărește marginea sau alege o bază pătrată ori circulară pentru a le uni.',
		customize: 'Personalizează și exportă',
		diameter: 'Diametru',
		exportCredit: 'Export 3MF cu {}',
		exportError: 'Exportul a eșuat. Încearcă din nou.',
		exporting: 'Se exportă…',
		exportMagnet: 'Exportă magnetul',
		favorites: 'Pictograme recomandate',
		filled: 'Spațiile închise sunt umplute cu culoarea bazei.',
		format3mf: '3MF · Părți colorabile',
		formatPng: 'PNG · Transparent',
		formatStl: 'STL · Model unit',
		formatSvg: 'SVG · Vector',
		front: 'Față',
		frontHint: 'Vedere frontală · Corespunde contururilor exportate',
		frontLabel: 'Vedere frontală a magnetului {}',
		help: 'Cum funcționează',
		helpBack:
			'Lipește o folie magnetică pe spatele plat. Greutatea este estimată pentru PLA.',
		helpExport:
			'Deschide 3MF ca proiect Bambu Studio pentru a colora fiecare Logo part. Verifică imprimanta înainte de feliere. STL este unit și fără culori.',
		helpIntro:
			'Alege o pictogramă și ajustează forma, dimensiunea și culorile. Baza implicită are 3 mm, iar relieful 1 mm.',
		helpOutline:
			'Conturul adaugă o margine de 2,5 mm și umple spațiile închise. Bazele pătrate și circulare permit deplasări în milimetri.',
		horizontal: 'Deplasare orizontală',
		horizontalHint: 'Negativ: stânga · Pozitiv: dreapta',
		icon: 'Pictogramă',
		iconColor: 'Culoarea pictogramei',
		iconCount: 'Pictograme: {}',
		iconScale: 'Scara pictogramei',
		longestSide: 'Latura cea mai lungă',
		magnetStyle: 'Stilul magnetului',
		maintainerCredit:
			'Creat și întreținut cu ♥ de {}, membru al echipei Simple Icons.',
		miter: 'Ascuțite',
		modelError:
			'Modelul nu a putut fi creat. Ajustează setările și încearcă din nou.',
		name: 'Magneți 3D',
		next: 'Pagina următoare',
		noContours: 'Pictograma nu are contururi închise pentru model.',
		orbit: 'Trage pentru rotire · Derulează pentru zoom',
		outline: 'Contur',
		outlineDesc: 'Urmează pictograma',
		outlineHint: 'Implicit: 2,5 mm.',
		outlineJoin: 'Îmbinarea colțurilor',
		outlineWidth: 'Lățimea marginii',
		overhang:
			'Pictograma depășește baza. Redu scara, ajustează deplasarea sau schimbă forma bazei.',
		parts: 'Bază + {} părți ale pictogramei · Atribuie culori în Bambu Studio',
		pathCredit: 'Împărțirea traseelor cu {}',
		pngHint: 'Fundal transparent · Latura maximă de 2048 px',
		position: 'Poziția pictogramei',
		positionHint: 'Ajustează centrul vizual.',
		presets: 'Presetări',
		previewLabel: 'Previzualizare 3D a magnetului. Trage pentru rotire.',
		previewUnavailable:
			'Previzualizarea 3D nu este disponibilă. Alege vederea frontală. Exportul rămâne posibil.',
		previous: 'Pagina anterioară',
		printThickness: 'Grosime de imprimare',
		radius: 'Raza colțurilor',
		ready: '{} gata',
		recenter: 'Centrează',
		reliefHeight: 'Înălțimea reliefului',
		resetOffsets: 'Resetează deplasările',
		resetView: 'Resetează vederea',
		results: 'Rezultate',
		round: 'Rotunjite',
		searchIcons: 'Caută pictograme',
		size: 'Dimensiune',
		sizeShape: 'Dimensiune și formă',
		square: 'Pătrat rotunjit',
		squareDesc: 'Colțuri moi',
		stlHint: 'Fără culori · Importă în milimetri',
		svgHint: 'Dimensiune reală în milimetri · Contururile bazei și pictogramei',
		swap: 'Inversează',
		thickness: 'Grosime',
		trySearch: 'Încearcă alt nume de marcă',
		value: 'Valoare pentru {}',
		vertical: 'Deplasare verticală',
		verticalHint: 'Negativ: jos · Pozitiv: sus',
		view3d: 'Vedere 3D',
		weight: 'Greutate estimată',
		whiteBrand: 'Alb pe culoarea mărcii',
	},
	modal: {
		aliases: 'Nume alternative',
		color: 'Culoare',
		copied: '{} copiat în clipboard',
		copy: 'Copiază {}',
		download: 'Descarcă',
		guidelines: 'Ghiduri de brand',
		license: 'Licență',
		source: 'Sursă',
		sourceAndGuidelines: 'Sursă și îndrumări',
		svgColored: 'SVG colorat',
		svgPath: 'Doar calea',
		svgPlain: 'SVG monocrom',
		title: 'Brand',
	},
	openGraph: {
		apply: 'Aplică modificările',
		canvas: 'Setările pânzei',
		clipboardUnavailable:
			'Acest browser nu permite copierea imaginilor. Descarcă imaginea.',
		copied: 'Imagine copiată în clipboard',
		copy: 'Copiază imaginea',
		copyError:
			'Imaginea nu a putut fi copiată. Verifică permisiunile clipboardului sau descarcă imaginea.',
		description: 'Creează o imagine de distribuit cu Simple Icons.',
		download: 'Descarcă {}',
		downloaded: 'Imagine descărcată',
		export: 'Exportă imaginea',
		exportError: 'Imaginea nu a putut fi exportată. Încearcă din nou.',
		exportHint:
			'Descărcările folosesc dimensiunea originală a pânzei. Imaginile sunt copiate ca PNG.',
		format: 'Formatul fișierului',
		gap: 'Spațiere',
		height: 'Înălțime',
		invalidSettings:
			'Folosește dimensiuni de 128–4096 px, pictograme de 8–256 px și spațiere de 0–256 px. Pictograma cu marginile sale trebuie să încapă pe pânză.',
		loading: 'Se încarcă pictogramele…',
		originalSize: 'Export la dimensiunea originală',
		preview: 'Previzualizare',
		reset: 'Resetează',
		shuffleIcons: 'Sortează aleatoriu',
		size: 'Dimensiunea pictogramelor',
		width: 'Lățime',
	},
	preview: {
		available: 'disponibile pe simpleicons.org',
		brand: 'Brand',
		centered: 'Pictograma trebuie centrată la (12, 12).',
		collinear: 'Elimină segmentul coliniar redundant.',
		copyScreenshot: 'Copiază previzualizarea',
		downloadSvg: 'Descarcă SVG',
		exportError: 'Imaginea nu a putut fi exportată. Încearcă din nou.',
		fix: 'Repară',
		iconCount: '{} de pictograme SVG de marcă',
		imageTitle: 'Previzualizare {}',
		invalidFile: 'Încarcă un fișier SVG care conține o cale.',
		invalidPath: 'Introdu o cale SVG validă cu dimensiune nenulă.',
		loadError: 'Pictogramele nu au putut fi încărcate. Încearcă din nou.',
		moreSuggestions: 'Mai multe sugestii',
		negativeZero: 'Înlocuiește zero negativ cu zero.',
		path: 'Cale',
		precision: 'Folosește cel mult trei zecimale.',
		savePreview: 'Salvează previzualizarea',
		show: 'Arată',
		size: 'Cea mai lungă latură a pictogramei trebuie să fie de 24px.',
		uploadSvg: 'Încarcă SVG',
	},
	search: {
		noIconsFound: 'Nu s-au găsit pictograme',
		searchByBrand: 'Caută după brand...',
	},
	settings: {
		actual: 'Culori originale',
		actualTooltip:
			'Afișează culorile originale ale pictogramelor. Unele pot fi greu de distins.',
		contrast: 'Contrast',
		contrastTooltip:
			'Ajustează culorile pictogramelor prea apropiate de culoarea fundalului.',
		language: 'Schimbă limba',
		reset: 'Resetează',
		themeAuto: 'Schemă de culori a sistemului',
		themeDark: 'Schemă de culori închisă',
		themeLight: 'Schemă de culori deschisă',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText:
			'Simple Icons: {} SVG pictograme pentru branduri populare',
		share: 'Distribuie',
		yourMastodonInstance: 'Instanța ta Mastodon',
	},
	thirdParties: {
		extensions: 'Extensii',
		libraries: 'Biblioteci',
	},
};

export default translation;
