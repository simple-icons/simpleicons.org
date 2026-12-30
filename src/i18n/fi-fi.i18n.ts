import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'Mainosten esto saattaa estää sen tai se ei ole tilapäisesti saatavilla.',
		label: 'Tue Simple Iconsia',
		loading: 'Pieni tila tukemiselle',
		support:
			'Mainokset auttavat tukemaan Simple Iconsia. Kiitos ymmärryksestäsi.',
		unavailable: 'Tässä olisi tavallisesti mainos',
	},
	catalog: {
		loadError: 'Kuvakkeiden lataaminen epäonnistui. Yritä uudelleen.',
		loading: 'Ladataan',
		searchError: 'Haku kuvakeluettelosta epäonnistui. Yritä uudelleen.',
	},
	cdn: {
		autoViewbox: 'Sovita viewBox kuvakkeeseen',
		brandColor: 'Brändin väri',
		build: 'Luo URL kuvakkeelle',
		buildHint: 'Muokkaa kuvakettasi ja kopioi tulos projektiisi.',
		color: 'Vaalean tilan väri',
		colorDescription:
			'Vapaaehtoinen. Käytä heksadesimaalinen arvo 3, 4, 6 tai 8 numeroa tai CSS värinimi. Tyhjä tai virheellinen arvo palauttaa brändin värin.',
		colorHint:
			'Syötä heksadesimaaliarvo ilman #- tai CSS-värinimeä. Jätä molemmat kentät tyhjiksi käyttää merkkien väriä. Anna _ käyttää merkkiväriä yhdessä tilassa.',
		customExample: 'CSS-värinimet',
		dark: 'Tumma',
		darkColor: 'Tumman tilan väri',
		darkDescription:
			'Valinnainen väri prefers-color-scheme: dark. Käytä _:ää merkkien värinä kummassa tahansa tilassa.',
		defaultExample: 'Brändin väri',
		description: 'Yksi ikoni. Yksi URL. Valmiina.',
		elsewhere: 'Muut käyttötavat',
		elsewhereHint:
			'Tuo brändikuvakkeet arjen työkaluihin. Kopioi URL yllä olevasta rakennuttajasta tai aloita yhdellä näistä esimerkeistä.',
		examples: 'Muutama tapa käyttää sitä',
		examplesHint: 'Valitse esimerkki kokeilla sitä rakentaja.',
		format: 'Koodimuoto',
		github: 'Näytä GitHubissa',
		intrinsicSize: 'Oletus',
		intro:
			'Käytä Simple Icons:a missä tahansa, missä on URL. Muokkaa värit ja koko valoa ja tummia teemoja. Asennusta ei tarvita.',
		invalid:
			'Käytä vain kirjaimia ja numeroita kuvaketunnisteessa. Anna positiivinen kokonaisluku koko tai jätä se tyhjäksi.',
		legal:
			'Ennen kuin käytät kuvakkeita, lue Simple Icons vastuuvapauslauseke.',
		light: 'Vaalea',
		loadError:
			'Tätä kuvaketta ei voi ladata. Tarkista tunniste tai yritä uudelleen.',
		loading: 'Ladataan kuvaketta.',
		open: 'Avaa SVG',
		openScreenshot: 'Avaa kokokokoinen kuvakaappaus',
		output: 'Käytä tätä kuvaketta',
		parameters: 'URL-parametrit',
		parametersHint: 'Yksi URL valinnaisilla parametreilla.',
		previewHint:
			'Vertaa kahta versiota. URL mukauttaa värit järjestelmän teema.',
		readme: 'Täydelliset asiakirjat',
		sameColor: 'Sama kuin vaaleassa tilassa',
		size: 'Koko (px)',
		sizeDescription:
			'Vapaaehtoinen. Käytä ?size=24 muuttaa kokoa muuttamatta mittasuhteita. Yhdistä useita parametreja &:n kanssa.',
		sizeExample: 'Sovita ja muuta kokoa',
		slug: 'Kuvakkeen tunniste (slug)',
		slugDescription:
			'Kuvaketunniste, esimerkiksi simpleicons tai github. Klikkaa nimeä kuvaketta galleriassa löytää se.',
		slugHint:
			'Etsi tuotemerkin mukaan tai kirjoita kuvaketunniste, esimerkiksi simpleicons.',
		terminal: 'Pääte',
		terminalBasic: 'Brändin väri · viewBox',
		terminalFit: 'Sovita viewBox kuvakkeeseen',
		terminalSized: 'Sovita viewBox kuvakkeeseen · 48 px',
		themeExample: 'Vaalea / Tumma',
		traffic: {
			dataServed: 'Siirretyt tiedot',
			period: 'Viimeiset 30 päivää',
			requests: 'HTTP-pyynnöt',
			uniqueVisitors: 'ainutlaatuiset vierailijat',
		},
		usageNavigation: 'Valitse käyttöopas',
		usages: {
			kando: {
				description: 'Muokkaa kuvakkeiden brändiä ja väriä radiaalivalikoissa.',
				imageAlt:
					'Kando... kuvakkeen poimija, joka käyttää Base64 / URL:a näyttääkseen valkoisen GitHub-kuvakkeen radiaalivalikossa.',
				link: 'Kandon kuvaketeemat',
				steps: [
					'Avaa Kando... valikon muokkain, valitse valikkokohde ja avaa sen kuvakkeen poimija.',
					'Valitse Base64 / URL kuvake-theme pudotuspisteestä.',
					'Liitä CDN-osoite ja vahvista. Vaihda valkoisen GitHub-kuvakkeen väri korvaamalla white heksadesimaaliarvolla tai CSS-värin nimellä.',
				],
				tip: 'Kando sisältää yksivärisiä ja värillisiä Simple Icons teemoja. Käytä CDN URL asettaa värin itse.',
			},
			notion: {
				description:
					'Anna sivut, projektit, ja kutsut tunnistaa brändi kuvaketta.',
				imageAlt:
					'Notionin mukautetun kuvakkeen valintaikkunassa näkyy Simple Icons CDN -osoite.',
				link: 'Notionin sivukuvakkeet',
				steps: [
					'Valitse Notion-sivun yläreunasta Lisää kuvake tai klikkaa olemassa olevaa sivukuvaketta.',
					'Avaa kuvan lataus- tai kuva- välilehti ja liitä sitten CDN-kuvan URL linkkikenttään.',
					'Vahvista kuva käyttääksesi sitä sivun kuvakkeena. Jos haluat kuvan sivun sisällä, kirjoita /image ja käytä samaa URL-osoitetta.',
					'Voit muuttaa kutsun kuvaketta napsauttamalla kuvaketta ja käyttämällä samaa kuvalinkkiä.',
				],
				tip: 'Tämä esimerkki käyttää prefers-color-scheme. Kiinteä väri, käytä /simpleicons/111 tumma kuvake tai /simpleicons/eee valokuvake.',
			},
			raycast: {
				description:
					'Etsi kuvake ja kopioi sen CDN-linkki jättämättä näppäimistöä.',
				imageAlt:
					'Brand Icons-laajennus näyttää hakukelpoisen brändikuvakkeiden ruuduston Raycast:ssa.',
				link: 'Hae Raycast-laajennus',
				steps: [
					'Asenna Brand Icons – simpleicons.org-laajennus Raycast Store:stä.',
					'Avaa Raycast ja suorita Search Brand Icons löytääksesi merkin.',
					'Avaa valitut kuvakkeet ja kopioi sen cdn.simpleicons.org-linkki. Liitä se sovellukseen tai projektiin.',
				],
				tip: 'Laajennuksen avulla voit myös tarkastella ja kopioida SVG lähde- ja tuotemerkkivärejä sekä tarkastaa ohjeita, lähteitä ja lisenssejä.',
			},
			terminal: {
				description:
					'Näytä kuvakkeet iTerm2:ssä käyttäen sen imgcat apuohjelmaa.',
				imageAlt:
					'Kolme imgcat komentoa näyttää Go kuvaketta oletuksena viewBox, varustettu viewBox ja suurempi koko.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Käytä iTerm2:ää ja hanki imgcat:n skripti linkitettynä virallisiin inline-kuvadokumentteihin.',
					'Suorita yksi komento alapuolelta. Jokainen noutaa SVG:n suoraan CDN:stä ja näyttää sen terminaalissa.',
				],
				tip: 'Käytä lainausmerkkejä URL:n ympärillä, jotta komentotulkki tulkitsee &:n osana URL:ää. Nämä esimerkit vaativat imgcat ja pääte, joka voi näyttää kuvia.',
			},
		},
		viewboxDescription:
			'Vapaaehtoinen. Käytä ?viewbox=auto mukauttaa viewBox muoto kuvaketta sijasta oletusruudun.',
		viewboxHint: 'Poista tyhjä tila johdonmukaisen visuaalisen koon vuoksi.',
	},
	controls: {
		cdnSource: 'Simple Icons CDN:n lähdekoodi',
		iconLibrarySource: 'Simple Icons -kirjaston lähdekoodi',
		legalDisclaimer: 'Oikeudellinen ilmoitus',
		websiteSource: 'Verkkosivuston lähdekoodi',
	},
	font: {
		about: 'Tietoja tästä työkalusta',
		aboutTitle: 'Miksi antaa ikonille enemmän tilaa?',
		align: 'Tasaus',
		areaHelp:
			'Unicode varaa kolme yksityiskäyttöä tilaa räätälöidyille hahmoille. Kirjasin päättää, minkä kuvakkeen kukin koodi näyttää.',
		ascent: 'Yläpidennys',
		auto: 'Automaattinen leveys',
		aware:
			'Muokkasin kittyä mittaamaan Simple Icons Fitin merkkimuotoja. Kittyn kehittäjä huomautti ongelmasta. SSH-yhteyden toisessa päässä oleva komentotulkki ei näe paikallista fonttiani. Jos se laskee yhden solun ja kitty käyttää viisi, mihin se piirtää versionumeron uudelleen?',
		awareDemo: 'Ratatui-demo',
		baseline: 'Peruslinja',
		bmp: 'Perus monikielinen taso sisältää 6400 yksityisiä koodipisteitä. Käytä sitä sovelluksissa, jotka tukevat vain neljää heksadesimaalinumeroa.',
		boxGuide:
			'Laatikossa näkyy kuvakkeen leveys ja linjaus ennen vaaka- ja pystysäätöjä.',
		building: 'Rakennuskirjasin...',
		cap: 'Isojen kirjainten keskus',
		capHeight: 'Isojen kirjainten korkeus',
		cell: 'Solun leveys',
		cells: 'solua',
		codeHelp:
			'Leveys kierroksia lähimpään koko soluun pääteruudukoille. Laajat logot kutistuvat 7 soluun oletusarvoisesti.',
		codeNote:
			'Code käyttää kokonaisia soluja. Oletusleveys on puoli Em. Säädä solun leveys kirjasinasetuksissa vastaamaan päätettä.',
		compare: 'Vertaa',
		conflicts: 'kaksoisnumeropisteet',
		content: 'Kirjasinsisältö',
		copy: 'Kopioi kuvakkeen merkki',
		cover: 'Pyöristä ylöspäin kokonaisiin soluihin',
		custom: 'Oma alku...',
		customHelp:
			'Syötä heksadesimaalinen alku yhden alueen sisällä. Viimeinen koodi seuraa kuvakelukua. Valitse kirjasin, jonka avulla voit tarkistaa ristiriidat.',
		descent: 'Alapidennys',
		doubleNote:
			'Joidenkin pääteiden avulla voit asettaa monitulkintaisia merkkejä kahteen soluun.',
		download: 'Lataa',
		drop: 'Vedä staattinen TTF tai OTF tiedosto tänne yhdistää fontit. Tiedostot pysyvät laitteessasi.',
		em: '1 em',
		end: 'Loppu',
		estimated: 'Arvioitu arvo',
		example: 'Esimerkki taustasta',
		experimental: 'Kokeellinen',
		exportDetails: 'Vientiä koskevat tiedot',
		file: 'Avaa tiedosto',
		fileError:
			'Tätä kirjasinta ei voitu lukea. Kokeile toista TTF tai OTF tiedostoa.',
		fit: 'Sopeudu kuvakkeeseen',
		fitHelp:
			'Leveys seuraa kuvakkeen muotoa. Leveät logot pitävät korkeutensa tekstin rinnalla.',
		fitNote:
			'Terminaali voi pyöristää jakeen leveydet tai katkaista osan kuvakkeesta.',
		fontError:
			'Kirjasinta ei voitu luoda. Tarkista kirjasinasetukset tai nollaa asettelu.',
		fontFamily: 'Kirjasinperhe',
		format: 'Muoto',
		free: 'Ei ristiriitaa viitefontin kanssa.',
		grid: 'Ruudukko',
		guide: 'Unicode-viite',
		guides: 'Opasviivat',
		halfGrid: 'Ruudukko · ½ em',
		icons: 'kuvakkeet',
		iconsOnly: 'Vain kuvakkeet',
		intro:
			'Aseta kuvakkeen kirjasin tekstikirjasi kanssa tai yhdistä kaksi kirjasinta yhteen tiedostoon.',
		invalid: 'Tarkista korostuneet kirjasinasetukset.',
		invalidCells:
			'Anna positiivinen kokonaisluku tai jätä kenttä tyhjä rajattomalle leveydelle.',
		invalidRange:
			'Anna heksadesimaalinen alku, joka sopii kaikille kuvakkeille yhdellä yksityisellä käyttöalueella.',
		keepIcons: 'Käytä kuvakkeita',
		keepText: 'Säilytä alkuperäiset merkit',
		layout: 'Kuvakkeen ulkoasu',
		learn: 'Unicode yksityisen käytön FAQ',
		license:
			'Tarkista, että kirjasinlisenssi mahdollistaa muutokset ja käyttötarkoituksesi.',
		line: 'Viivan keskipiste',
		lineGap: 'Riviväli',
		loading: 'Luen fonttia...',
		lookupExample: 'Simple Icons Code ja oletusarvoinen Unicode-alue',
		lookupTitle: 'Entä jos pelkkä tunniste riittäisi?',
		lookupVision:
			'Vietävän fontin kokeelliset SIFM-metatiedot yhdistävät tunnisteet Unicode-koodipisteisiin. Haluaisin, että sovellus voisi kysyä päätteeltä tunnistetta ”go” ja saada asennetusta fontista koodipisteen ja suositusleveyden. Silloin käyttäjän ei tarvitsisi kirjoittaa omaa komentosarjaa fontin lukemiseen.',
		maxCells: 'Max soluja kuvaketta kohti',
		measurement:
			'Järjestelmä Monoavaruusmetrit ovat arvioita. Avaa kirjasintiedosto tarkka mittareita.',
		merged: 'Yhdistetty kirjasin',
		mergeError:
			'Tätä kirjasinta ei voitu yhdistää. Kokeile eri staattinen kirjasin tai vienti kuvakkeet vain.',
		mergeWarning:
			'Jaettujen koodipisteiden kohdalla valittu merkki on etusijalla. Muut koodit pysyvät ennallaan.',
		metadataHelp:
			'Jokainen kirjasin sisältää Simple Icons Font Metadata (SIFM), JSON ennätys OpenType meta taulukossa. Kuvakkeet yhdistävät jokaisen tunnisteen Unicode-koodipisteeseensä jopa mukautetuilla alueilla.',
		metadataMerge:
			'Jos pidät viitefontin alkuperäisen merkin konfliktissa, vastaavaa kuvaketta ei mainita luettelossa.',
		metadataTitle: 'Etsi kuvake tunnisteella',
		metrics: 'Fontin mitat',
		monospace: 'Järjestelmän tasalevyinen fontti',
		nearestEm: 'Lähinnä arvoa 1 em',
		needFont: 'Valitse sulautuaksesi staattinen TTF tai OTF.',
		none: 'Ei vastaavia kirjasimia',
		offsetX: 'Vaakasuora offset',
		offsetY: 'Pystysuoritus',
		omitted: 'Tämän viennin yhteydessä',
		one: 'Yksittäinen leveys (1 solu)',
		oneCell: '1 solu',
		origin:
			'Halusin, että komentokehotteen Go-logo näkyisi yhtä selvästi kuin viereinen versionumero. Kahdessa solussa se oli pieni. Viisi oli juuri sopiva määrä.',
		original: 'Simple Icons',
		originalHelp:
			'Käytä Simple Icons Font:n nykyistä lähtöarvoa yhteensopivuuteen saman version kanssa.',
		planeA:
			'Tasossa 15 on toiset 65 534 koodipistettä, jos toinen fontti käyttää jo tasoa 16.',
		planeB:
			'Tasossa 16 on 65 534 koodipistettä. Etsimme ensin täältä yhtenäistä vapaata aluetta kaikille kuvakkeille.',
		preview: 'Reaaliaikainen esikatselu',
		promptExample:
			'Sama Go merkki kuorikehotteessa käyttäen kahta ja viittä saraketta.',
		protocol: 'OSC 66-asiakirjat',
		provided:
			'Hän ehdotti, että fontti suosittelisi leveyttä. Sovellus voi lukea leveyden Simple Icons Codesta käännösvaiheessa, varata Go-logolle viisi solua ja pyytää niitä OSC 66:lla. Tämä toimii kittyssä ilman muutoksia. Harva pääte tukee sitä, ja yhdellä rivillä raja on seitsemän solua.',
		providedDemo: 'OSC 66-demo',
		purpose:
			'Tein tämän työkalun, jotta yhä useampi pääte voisi antaa kuvakkeelle niin paljon tilaa kuin se tarvitsee. Kopioitaessa kuvake olisi silti yksi merkki.',
		range: 'Unicode-alue',
		reference: 'Vertailufontti',
		regularHelp: 'Jokainen kuvake ottaa kaksi solua. Listaa sillä kuvakkeet.',
		releaseHelp:
			'Kukin koodi on lähtöarvon ja kuvakkeen sijainnin summa luettelossa. Kuvakkeiden lisääminen tai poistaminen voi muuttaa seuraavia koodeja. Suunnittelemme pysyvän koodin osoittamista kuvakkeille. Siihen asti käytä samaa kirjasin- ja kuvakeluettelon versiota.',
		releases: 'Mitä päivityksessä tapahtuu?',
		remapped: 'Käytä uusia merkkikoodeja tällä kirjasinlla.',
		reset: 'Nollaa',
		restore: 'Käytä järjestelmän oletusta',
		sample: 'Näytekuvake',
		search: 'Etsi asennettuja kirjasimia',
		seven: '7 solua',
		shareFeedback: 'Jaa tuloksia tai ideoita',
		size: 'Kuvakkeen koko',
		start: 'Alku (heksadesimaali)',
		status: 'Kaikki toiminnot tällä sivulla ovat kokeellisia.',
		storyCredit: 'Tarinan kertoo {}',
		style: 'Fonttiversio',
		suggest: 'Käyttö ehdotettu aloitus',
		system: 'Järjestelmän kirjasimet',
		systemError:
			'Paikallisia fontteja ei ole saatavilla. Avaa sen sijaan TTF tai OTF -tiedosto.',
		terminalCheck: 'Tarkista yhteensopivuus OSC 66:n kanssa',
		terminalCompatibility: 'Pääteyhteensopivuus',
		terminalHelp: 'Code:n käyttö terminaalissa',
		terminalNote:
			'Löydä kuvakkeen tunniste SIFM.icons:stä ja sen glyfi cmap:sta. Jaa hmtx:n leveys SIFM.cellWidth:llä. Yksi rivi OSC 66:n kanssa, käytä enintään 7 solua kuvaketta kohti. Käytä samaa numeroa ulkoasun ja parametrin w osalta.',
		terminalProtocol:
			'Sovellukset voivat pyytää lisää soluja OSC 66:llä. Päätteet kitty ja Contour tukevat tätä protokollaa. Terminaali foot tukee vain leveyspyyntöjä. Kokeissamme Rex (palvelin 1.0.1), iTerm2 3.7.11beta2 ja Ghostty 1.4.0 jättivät sarjan huomiotta eikä näyttänyt kuvaketta.',
		terminalResult:
			'Jos B näkyy suoraan alle 7, leveys on oikea. Jos toinen rivi näyttää AB:n, pääte ei huomioinut sarjaa. Tässä tapauksessa käytä tekstietikettiä.',
		terminalSupport:
			'Testaa leveys ja kerro päätteen nimi, versio ja B-kirjaimen sarake. Jos kehität päätettä tai komentotulkkia, miten toteuttaisit kyselyn SSH-yhteydellä?',
		terminalTest:
			'Suorita tämä komento Bash- tai Zsh-muodossa ja varaa viisi solua X:lle. Et tarvitse kuvakekirjasinta.',
		terminalWidths:
			'Selaimessa käytetään kirjasimen leveydet. Monet päätteet varaavat vain yhden tai kaksi solua kuvaketta kohti. Vertaa Go-logoa kahteen ja viiteen soluun samalla kirjasinkoolla.',
		top: 'Yläpidennys',
		tryCode: 'Esikatselu · Code · 7 solua',
		tryFit: 'Esikatselu · Fit',
		two: 'Kaksoisleveys (2 solua)',
		unitsPerEm: 'Yksiköitä per em',
		unlimited: 'Rajoittamaton',
		unsupported: 'Yhdistäminen vaatii staattisen TTF tai OTF ilman värikuvia.',
		useReference: 'Käytä vertailumittareita',
		variantExample: 'Go kuvake, jossa oletusasetukset ja puoli em per solu.',
		variantHelp:
			'Jokainen variantti alkaa eri leveyssääntö. Voit muokata kaikkia kolmea.',
		versionNotice: 'Päivitykset voivat muuttaa mitä kuvaketta koodi näyttää.',
		warning:
			'Nämä koodit ovat myös viitekirjasin. Anna etusija Simple Icons näille hahmoille. Alkuperäiset koodit pysyvät muuttumattomina.',
		width: 'Leveys',
		widthNote:
			'Terminaalit voivat silti käsitellä jokaista kuvaketta yhtenä sarakkeena.',
		x: 'Pienen kirjaimen keskipiste',
		xHeight: 'x-korkeus',
	},
	footer: {
		iconMissing: 'Puuttuuko kuvake?',
		iconOutdated: 'Kuvake vanhentunut?',
		line1:
			'{CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md}-projekti, jota ylläpitää {Simple Icons -tekijät|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Käytä {GitHub|https://github.com/simple-icons/simple-icons} pyyntöihin, korjauksiin ja osallistumiseen.',
		line3:
			'Ystävällisesti tuettu lahjoituksillasi {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Tehty ❤️ GitHubissa',
		reportOutdated: 'Ilmoita vanhentunut kuvake',
		submitRequest: 'Lähetä pyyntö',
	},
	global: {
		clearSearch: 'Tyhjennä haku',
		close: 'Sulje',
		preview: 'Esikatselu',
		retry: 'Yritä uudelleen',
		settings: 'Asetukset',
	},
	header: {
		iconPreviewer: 'Esikatselugeneraattori',
		openGraphGenerator: 'OpenGraph-generaattori',
	},
	magnets: {
		allIcons: 'Kaikki kuvakkeet',
		baseBorder: 'Pohja / reunus',
		baseColor: 'Pohjan väri',
		baseThickness: 'Pohjan paksuus',
		bevel: 'Viistetyt',
		blackWhite: 'Mustavalkoinen',
		brandWhite: 'Tuotemerkki valkoisella',
		building: 'Luodaan…',
		chooseIcon: 'Valitse kuvake',
		circle: 'Ympyrä',
		circleDesc: 'Pyöreä pohja',
		components:
			'Pohjassa on {} erillistä osaa. Levennä reunusta tai valitse neliön tai ympyrän muotoinen pohja yhdistääksesi ne.',
		customize: 'Muokkaa ja vie',
		diameter: 'Halkaisija',
		exportCredit: '3MF-vienti: {}',
		exportError: 'Vienti epäonnistui. Yritä uudelleen.',
		exporting: 'Viedään…',
		exportMagnet: 'Vie magneetti',
		favorites: 'Valitut kuvakkeet',
		filled: 'Suljetut aukot täytetään pohjan värillä.',
		format3mf: '3MF · Väritettävät osat',
		formatPng: 'PNG · Läpinäkyvä',
		formatStl: 'STL · Yhdistetty malli',
		formatSvg: 'SVG · Vektori',
		front: 'Edestä',
		frontHint: 'Etunäkymä · Vastaa vietyjä ääriviivoja',
		frontLabel: 'Magneetin {} etunäkymä',
		help: 'Käyttöohje',
		helpBack:
			'Kiinnitä magneettilevy tasaiselle taustalle. Paino on PLA-arvio.',
		helpExport:
			'Avaa 3MF Bambu Studio -projektina värittääksesi jokaisen Logo part -osan. Tarkista tulostinasetukset ennen viipalointia. STL on yhdistetty ilman värejä.',
		helpIntro:
			'Valitse kuvake ja säädä muoto, koko ja värit. Pohjan oletuspaksuus on 3 mm ja kohokuvion korkeus 1 mm.',
		helpOutline:
			'Ääriviiva lisää 2,5 mm:n reunuksen ja täyttää suljetut aukot. Neliö- ja ympyräpohjissa kuvaketta voi siirtää millimetreinä.',
		horizontal: 'Vaakasiirtymä',
		horizontalHint: 'Negatiivinen: vasen · Positiivinen: oikea',
		icon: 'Kuvake',
		iconColor: 'Kuvakkeen väri',
		iconCount: 'Kuvakkeita: {}',
		iconScale: 'Kuvakkeen mittakaava',
		longestSide: 'Pisin sivu',
		magnetStyle: 'Magneetin tyyli',
		maintainerCredit:
			'Luonut ja ylläpitää ♥:llä {}, Simple Icons -tiimin jäsen.',
		miter: 'Terävät',
		modelError: 'Mallia ei voitu luoda. Muuta asetuksia ja yritä uudelleen.',
		name: '3D-magneetit',
		next: 'Seuraava sivu',
		noContours: 'Kuvakkeessa ei ole suljettuja ääriviivoja mallin luomiseen.',
		orbit: 'Kierrä vetämällä · Zoomaa vierittämällä',
		outline: 'Ääriviiva',
		outlineDesc: 'Seuraa kuvaketta',
		outlineHint: 'Oletus: 2,5 mm.',
		outlineJoin: 'Kulmaliitos',
		outlineWidth: 'Reunuksen leveys',
		overhang:
			'Kuvake ulottuu pohjan ulkopuolelle. Pienennä mittakaavaa, säädä siirtymää tai vaihda pohjan muoto.',
		parts: 'Pohja + {} kuvakeosaa · Määritä värit Bambu Studiossa',
		pathCredit: 'Polkujen jakaminen: {}',
		pngHint: 'Läpinäkyvä tausta · Pisin sivu 2048 px',
		position: 'Kuvakkeen sijainti',
		positionHint: 'Hienosäädä visuaalista keskitystä.',
		presets: 'Esiasetukset',
		previewLabel: 'Magneetin 3D-esikatselu. Kierrä vetämällä.',
		previewUnavailable:
			'3D-esikatselu ei ole käytettävissä. Vaihda etunäkymään. Vienti toimii silti.',
		previous: 'Edellinen sivu',
		printThickness: 'Tulostuspaksuus',
		radius: 'Kulman säde',
		ready: '{} valmis',
		recenter: 'Keskitä',
		reliefHeight: 'Kohokuvion korkeus',
		resetOffsets: 'Nollaa siirtymät',
		resetView: 'Palauta näkymä',
		results: 'Hakutulokset',
		round: 'Pyöristetyt',
		searchIcons: 'Hae kuvakkeita',
		size: 'Koko',
		sizeShape: 'Koko ja muoto',
		square: 'Pyöristetty neliö',
		squareDesc: 'Pehmeät kulmat',
		stlHint: 'Ei väritietoja · Tuo millimetreinä',
		svgHint: 'Todellinen koko millimetreinä · Pohjan ja kuvakkeen ääriviivat',
		swap: 'Vaihda',
		thickness: 'Paksuus',
		trySearch: 'Kokeile toista tuotemerkkiä',
		value: 'Kohteen {} arvo',
		vertical: 'Pystysiirtymä',
		verticalHint: 'Negatiivinen: alas · Positiivinen: ylös',
		view3d: '3D-näkymä',
		weight: 'Arvioitu paino',
		whiteBrand: 'Valkoinen tuotemerkin värillä',
	},
	modal: {
		aliases: 'Vaihtoehtoiset nimet',
		color: 'Väri',
		copied: '{} kopioitu leikepöydälle',
		copy: 'Kopioi {}',
		download: 'Lataa',
		guidelines: 'Brändin ohjeet',
		license: 'Lisenssi',
		source: 'Lähde',
		sourceAndGuidelines: 'Lähde ja ohjeet',
		svgColored: 'värillinen SVG',
		svgPath: 'Vain polku',
		svgPlain: 'Yksivärinen SVG',
		title: 'Brändi',
	},
	openGraph: {
		apply: 'Käytä muutoksia',
		canvas: 'Piirtoalueen asetukset',
		clipboardUnavailable:
			'Kuvien kopiointi ei ole käytettävissä tässä selaimessa. Lataa kuva.',
		copied: 'Kuva kopioitu leikepöydälle',
		copy: 'Kopioi kuva',
		copyError:
			'Kuvan kopiointi epäonnistui. Tarkista leikepöydän käyttöoikeudet tai lataa kuva.',
		description: 'Luo jaettava kuva Simple Iconsilla.',
		download: 'Lataa {}',
		downloaded: 'Kuva ladattu',
		export: 'Vie kuva',
		exportError: 'Kuvan vienti epäonnistui. Yritä uudelleen.',
		exportHint:
			'Lataukset käyttävät piirtoalueen alkuperäistä kokoa. Kuvat kopioidaan PNG-muodossa.',
		format: 'Tiedostomuoto',
		gap: 'Väli',
		height: 'Korkeus',
		invalidSettings:
			'Käytä mittoja 128–4096 px, kuvakekokoja 8–256 px ja välejä 0–256 px. Kuvakkeen on mahduttava piirtoalueelle marginaaleineen.',
		loading: 'Ladataan kuvakkeita…',
		originalSize: 'Viedään alkuperäisessä koossa',
		preview: 'Esikatselu',
		reset: 'Palauta oletukset',
		shuffleIcons: 'Lajittele satunnaisesti',
		size: 'Kuvakkeen koko',
		width: 'Leveys',
	},
	preview: {
		available: 'saatavilla osoitteessa simpleicons.org',
		brand: 'Brändi',
		centered: 'Kuvakkeen on oltava keskitetty pisteeseen (12, 12).',
		collinear: 'Poista tarpeeton samalla suoralla oleva jana.',
		copyScreenshot: 'Kopioi esikatselu',
		downloadSvg: 'Lataa SVG',
		exportError: 'Kuvan vienti epäonnistui. Yritä uudelleen.',
		fix: 'Korjaa',
		iconCount: '{} brändikuvaketta SVG-muodossa',
		imageTitle: '{} – esikatselu',
		invalidFile: 'Lataa SVG-tiedosto, joka sisältää polun.',
		invalidPath: 'Anna kelvollinen SVG-polku, jonka koko ei ole nolla.',
		loadError: 'Kuvakkeiden lataaminen epäonnistui. Yritä uudelleen.',
		moreSuggestions: 'Lisää ehdotuksia',
		negativeZero: 'Korvaa negatiivinen nolla nollalla.',
		path: 'Polku',
		precision: 'Käytä enintään kolmea desimaalia.',
		savePreview: 'Tallenna esikatselu',
		show: 'Näytä',
		size: 'Kuvakkeen pisimmän sivun on oltava 24px.',
		uploadSvg: 'Lataa SVG',
	},
	search: {
		noIconsFound: 'Kuvakkeita ei löytynyt',
		searchByBrand: 'Hae brändin mukaan...',
	},
	settings: {
		actual: 'Alkuperäiset värit',
		actualTooltip:
			'Näyttää kuvakkeiden alkuperäiset värit. Joitakin voi olla vaikea erottaa.',
		contrast: 'Kontrasti',
		contrastTooltip:
			'Säätää kuvakkeiden värejä, jotka ovat lähellä taustaväriä.',
		language: 'Vaihda kieli',
		reset: 'Palauta oletukset',
		themeAuto: 'Järjestelmän väriteema',
		themeDark: 'Tumma väriteema',
		themeLight: 'Vaalea väriteema',
		zoom: 'Zoomaus',
	},
	share: {
		actionIntentText: 'Simple Icons: {} SVG kuvaketta suosituille brändeille',
		share: 'Jaa tämä',
		yourMastodonInstance: 'Mastodon-palvelimesi',
	},
	thirdParties: {
		extensions: 'Laajennukset',
		libraries: 'Kirjastot',
	},
};

export default translation;
