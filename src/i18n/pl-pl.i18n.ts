import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description: 'Reklama może być blokowana lub tymczasowo niedostępna.',
		label: 'Wesprzyj Simple Icons',
		loading: 'Małe miejsce na wsparcie',
		support:
			'Reklamy pomagają wspierać Simple Icons. Dziękujemy za zrozumienie.',
		unavailable: 'Tutaj zwykle pojawia się reklama',
	},
	catalog: {
		loadError: 'Nie udało się wczytać ikon. Spróbuj ponownie.',
		loading: 'Ładowanie',
		searchError: 'Nie udało się przeszukać listy ikon. Spróbuj ponownie.',
	},
	cdn: {
		autoViewbox: 'Dopasuj viewBox do ikony',
		brandColor: 'Kolor marki',
		build: 'Utwórz adres URL dla swojej ikony',
		buildHint: 'Dostosuj ikonę i skopiuj wynik do projektu.',
		color: 'Kolor w trybie jasnym',
		colorDescription:
			'Opcjonalnie. Użyj szesnastkowej wartości 3, 4, 6 lub 8 cyfr lub nazwy koloru CSS. Pusta lub nieprawidłowa wartość przywraca kolor marki.',
		colorHint:
			'Wprowadź wartość szesnastkową bez nazwy koloru # lub CSS. Pozostawić oba pola puste, aby użyć koloru marki. Wpisz _, aby używać koloru marki w jednym trybie.',
		customExample: 'Nazwy kolorów CSS',
		dark: 'Ciemny',
		darkColor: 'Kolor w trybie ciemnym',
		darkDescription:
			'Opcjonalny kolor dla prefers-color-scheme: dark. Użyj _ dla koloru marki w obu trybach.',
		defaultExample: 'Kolor marki',
		description: 'Jedna ikona. Jeden URL. Gotowy do użycia.',
		elsewhere: 'Inne zastosowania',
		elsewhereHint:
			'Wprowadź ikony marki do swoich codziennych narzędzi. Skopiuj adres URL z powyższego budowniczego lub zacznij od jednego z tych przykładów.',
		examples: 'Kilka sposobów na jego użycie.',
		examplesHint: 'Wybierz przykład, aby spróbować go w budowniczym.',
		format: 'Format kodu',
		github: 'Zobacz na GitHubie',
		intrinsicSize: 'Domyślny',
		intro:
			'Użyj Simple Icons gdziekolwiek z URL. Dostosuj kolory i rozmiar dla lekkich i ciemnych tematów. Instalacja nie jest wymagana.',
		invalid:
			'Użyj tylko liter i numerów w identyfikatorze ikony. Wprowadź liczbę całkowitą dodatnią dla rozmiaru lub pozostaw ją pustą.',
		legal: 'Przed użyciem ikon, przeczytaj legitymację Simple Icons.',
		light: 'Jasny',
		loadError:
			'Nie można wczytać tej ikony. Sprawdź identyfikator lub spróbuj ponownie.',
		loading: 'Wczytywanie atrybutów ikon',
		open: 'Otwórz SVG',
		openScreenshot: 'Otwórz pełnowymiarowy zrzut ekranu',
		output: 'Użyj tej ikony',
		parameters: 'Parametry URL',
		parametersHint: 'Jeden URL z opcjonalnymi parametrami.',
		previewHint:
			'Porównaj dwie wersje. URL dostosowuje kolory do motywu systemowego.',
		readme: 'Pełna dokumentacja',
		sameColor: 'Jak w trybie jasnym',
		size: 'Rozmiar (px)',
		sizeDescription:
			'Opcjonalnie. Użyj ?size=24, aby zmienić rozmiar bez zmiany proporcji. Połącz kilka parametrów z &.',
		sizeExample: 'Dopasuj i zmień rozmiar',
		slug: 'Identyfikator ikony (slug)',
		slugDescription:
			'Identyfikator ikony, na przykład simpleicons lub github. Kliknij na nazwę ikony w galerii, aby ją znaleźć.',
		slugHint:
			'Szukaj marki lub wprowadź identyfikator ikony, na przykład simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Kolor marki · viewBox',
		terminalFit: 'Dopasuj viewBox do ikony',
		terminalSized: 'Dopasuj viewBox do ikony · 48 px',
		themeExample: 'Jasny / Ciemny',
		traffic: {
			dataServed: 'Przekazywane dane',
			period: 'Ostatnie 30 dni',
			requests: 'Żądania HTTP',
			uniqueVisitors: 'unikalny odwiedzający',
		},
		usageNavigation: 'Wybierz poradnik użycia',
		usages: {
			kando: {
				description: 'Dostosuj markę i kolor ikon w menu radialnym.',
				imageAlt:
					'Kando eliminuje picker ikon używając Base64 / URL, aby wyświetlić białą ikonę GitHub w menu radialnym.',
				link: 'Motywy ikon w Kando',
				steps: [
					'Otwórz edytor menu Kando, wybierz element menu i otwórz jego picker ikon.',
					'Wybierz Base64 / URL z ikonowego motywu zrzutu.',
					'Wklej adres URL z CDN i potwierdź. Aby zmienić kolor białej ikony GitHub, zastąp white wartością szesnastkową lub nazwą koloru CSS.',
				],
				tip: 'Kando zawiera monochromatyczne i kolorowe motywy Simple Icons. Użyj adresu URL CDN, aby sam ustawić kolor.',
			},
			notion: {
				description:
					'Podaj strony, projekty i wywołaj rozpoznawalną ikonę marki.',
				imageAlt:
					'Okno dialogowe Notion zawiera ikonę użytkownika z URL Simple Icons CDN w polu image- link.',
				link: 'Ikony stron w Notion',
				steps: [
					'Na górze strony Notion wybierz Dodaj ikonę lub kliknij na istniejącą ikonę strony.',
					'Otwórz kartę wysyłania lub dostosowywania obrazka, a następnie wklej adres URL obrazu CDN do pola odnośnika.',
					'Potwierdź obraz, aby użyć go jako ikony strony. Dla obrazka wewnątrz strony wpisz /image i użyj tego samego adresu URL.',
					'Aby zmienić ikonę wywołania, kliknij na ikonę i użyj tego samego łącza obrazu.',
				],
				tip: 'Ten przykład wykorzystuje prefers-color-scheme. Aby uzyskać stały kolor, użyj /simpleicons/111 jako ciemnej ikony lub /simpleicons/eee jako ikony światła.',
			},
			raycast: {
				description:
					'Znajdź ikonę i skopiuj jej link CDN bez opuszczania klawiatury.',
				imageAlt:
					'Rozszerzenie Brand Icons pokazujące siatkę wyszukiwarek ikon marki w Raycast.',
				link: 'Pobierz rozszerzenie Raycast',
				steps: [
					'Zainstaluj rozszerzenie Brand Icons – simpleicons.org z Raycast Store.',
					'Otwórz Raycast i uruchom Search Brand Icons, aby znaleźć markę.',
					'Otwórz wybraną ikonę i skopiuj jej link cdn.simpleicons.org. Wklej go do aplikacji lub projektu.',
				],
				tip: 'Rozszerzenie pozwala również przeglądać i kopiować kolory źródłowe i markowe SVG oraz sprawdzać wytyczne, źródła i licencje.',
			},
			terminal: {
				description: 'Wyświetla ikony w iTerm2 używając narzędzia imgcat.',
				imageAlt:
					'Trzy komendy imgcat wyświetlające ikonę Go z domyślnym viewBox, wyposażonym viewBox i większym rozmiarem.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Użyj iTerm2 i podłącz skrypt imgcat do jego oficjalnej dokumentacji inline- image.',
					'Uruchom jedną z komend poniżej. Każdy pobiera SVG bezpośrednio z CDN i wyświetla go w terminalu.',
				],
				tip: 'Użyj znaków cytowania wokół URL tak, aby powłoka interpretowała & jako część URL. Przykłady te wymagają imgcat i terminala, który może wyświetlać obrazy.',
			},
		},
		viewboxDescription:
			'Opcjonalnie. Użyj ?viewbox=auto, aby dostosować viewBox do kształtu ikony zamiast domyślnego kwadratu.',
		viewboxHint: 'Usunąć puste miejsce dla spójnego rozmiaru obrazu.',
	},
	controls: {
		cdnSource: 'Kod źródłowy Simple Icons CDN',
		iconLibrarySource: 'Kod źródłowy biblioteki Simple Icons',
		legalDisclaimer: 'Zastrzeżenie prawne',
		websiteSource: 'Kod źródłowy strony',
	},
	font: {
		about: 'O tym narzędziu',
		aboutTitle: 'Dlaczego warto dać ikonie więcej miejsca?',
		align: 'Dostosowanie',
		areaHelp:
			'Unicode rezerwuje trzy obszary użytku prywatnego dla znaków niestandardowych. Czcionka decyduje, która ikona wyświetla każdy kod.',
		ascent: 'Wydłużenie górne',
		auto: 'Automatyczna szerokość',
		aware:
			'Pierwsza modyfikacja kitty mierzyła glify Simple Icons Fit. Autor kitty zwrócił mi uwagę na problem. Przez SSH powłoka nie widzi mojej lokalnej czcionki. Jeśli liczy jedną komórkę, a kitty zajmuje pięć, gdzie powłoka ponownie narysuje numer wersji?',
		awareDemo: 'Demo Ratatui',
		baseline: 'Linia bazowa',
		bmp: 'Podstawowy wielojęzyczny samolot zawiera 6400 prywatnych punktów kodowych. Użyj go do aplikacji, które obsługują tylko cztery cyfry szesnastkowe.',
		boxGuide:
			'Pudełko pokazuje szerokość i ustawienie ikony przed regulacją poziomą i pionową.',
		building: 'Czcionka budowlana',
		cap: 'Centrum wielkich liter',
		capHeight: 'Wysokość dużych liter',
		cell: 'Szerokość komórki',
		cells: 'komórek',
		codeHelp:
			'Szerokość pocisków do najbliższej całej komórki dla sieci końcowych. Szerokie logotypy kurczą się do 7 komórek domyślnie.',
		codeNote:
			'Code wykorzystuje całe komórki. Domyślna szerokość to pół ema. Dostosuj szerokość komórki w ustawieniach czcionki, aby dopasować ją do terminala.',
		compare: 'Porównaj',
		conflicts: 'duplikat punktów kodu',
		content: 'Zawartość czcionki',
		copy: 'Kopiuj znak ikony',
		cover: 'Zaokrąglone do całych komórek',
		custom: 'Własny start support',
		customHelp:
			'Wprowadź początek szesnastkowy w obrębie jednego obszaru. Ostatni kod pochodzi z liczby ikon. Wybierz czcionkę, aby sprawdzić czy nie występują konflikty.',
		descent: 'Wydłużenie dolne',
		doubleNote:
			'Niektóre terminale pozwalają ustawić niejednoznaczne znaki na dwie komórki.',
		download: 'Pobierz',
		drop: 'Przeciągnij tutaj plik statyczny TTF lub OTF, aby połączyć czcionki. Pliki pozostają na twoim urządzeniu.',
		em: '1 em',
		end: 'Koniec',
		estimated: 'Szacowana wartość',
		example: 'Przykład w kontekście',
		experimental: 'Eksperymentalne',
		exportDetails: 'Szczegóły eksportu',
		file: 'Otwórz plik',
		fileError:
			'Nie można odczytać tej czcionki. Spróbuj innego pliku TTF lub OTF.',
		fit: 'Dostosuj do ikony',
		fitHelp:
			'Szerokość jest zgodna z kształtem ikony. Szerokie logo utrzymują wysokość wzdłuż tekstu.',
		fitNote:
			'Terminal może okrążyć szerokości ułamkowe lub odciąć część ikony.',
		fontError:
			'Nie można wygenerować czcionki. Sprawdź ustawienia czcionki lub zresetuj układ.',
		fontFamily: 'Rodzina czcionek',
		format: 'Format',
		free: 'Brak konfliktów z czcionką referencyjną.',
		grid: 'Siatka',
		guide: 'Odniesienie do Unicode',
		guides: 'Wytyczne',
		halfGrid: 'Siatka · ½ em',
		icons: 'ikony',
		iconsOnly: 'Tylko ikony',
		intro:
			'Wyrównaj czcionkę ikony z czcionką tekstową lub połącz dwie czcionki w jednym pliku.',
		invalid: 'Sprawdź podświetlone ustawienia czcionek.',
		invalidCells:
			'Wprowadź liczbę całkowitą dodatnią lub pozostaw pole puste dla nieograniczonej szerokości.',
		invalidRange:
			'Wprowadź początek szesnastkowy, który pasuje do wszystkich ikon w jednym obszarze użytku prywatnego.',
		keepIcons: 'Zamiast tego używaj ikon',
		keepText: 'Zachowaj oryginalne znaki',
		layout: 'Układ ikon',
		learn: 'Unicode do użytku prywatnego FAQ',
		license:
			'Sprawdź, czy licencja czcionki pozwala na modyfikację i zamierzone użycie.',
		line: 'Środek linii',
		lineGap: 'Interlinia',
		loading: 'Czytanie czcionek',
		lookupExample: 'Simple Icons Code z domyślnym zakresem Unicode',
		lookupTitle: 'A gdyby wystarczył sam slug?',
		lookupVision:
			'Eksperymentalne metadane SIFM w każdym wyeksportowanym pliku łączą identyfikatory ikon z punktami kodowymi Unicode. Marzy mi się, żeby aplikacja mogła zapytać terminal o „go” i dostać punkt kodowy oraz zalecaną szerokość z zainstalowanej czcionki. Nikt nie musiałby pisać skryptu powłoki do odczytu czcionki.',
		maxCells: 'Maksymalna liczba komórek na ikonę',
		measurement:
			'Metrics systemu Monospace to szacunki. Otwórz plik czcionek dla dokładnych pomiarów.',
		merged: 'Połączona czcionka',
		mergeError:
			'Nie można połączyć tej czcionki. Wypróbuj tylko inną statyczną czcionkę lub eksportuj ikony.',
		mergeWarning:
			'Dla wspólnych punktów kodu, wybrany znak ma pierwszeństwo. Inne kody pozostają bez zmian.',
		metadataHelp:
			'Każda czcionka zawiera Simple Icons Font Metadata (SIFM), rekord JSON w tabeli OpenType meta. Pole ikon łączy każdy identyfikator z jego punktem kodowym Unicode, nawet dla własnych zakresów.',
		metadataMerge:
			'Jeśli zachowa się oryginalny znak czcionki referencyjnej w konflikcie, odpowiednia ikona nie jest umieszczona na liście.',
		metadataTitle: 'Znajdź ikonę przy pomocy identyfikatora',
		metrics: 'Metryki fontu',
		monospace: 'Systemowa czcionka o stałej szerokości',
		nearestEm: 'Najbliższy do 1 em',
		needFont: 'Wybierz statyczny TTF lub OTF do połączenia.',
		none: 'Brak pasujących czcionek',
		offsetX: 'Poziome przesunięcie',
		offsetY: 'Offset pionowy',
		omitted: 'Przekazane z tego wywozu',
		one: 'Pojedyncza szerokość (1 komórka)',
		oneCell: '1 komórka',
		origin:
			'Zależało mi, żeby logo Go w wierszu poleceń było równie czytelne jak numer wersji obok. W dwóch komórkach było maleńkie. Pięć wystarczyło.',
		original: 'Simple Icons',
		originalHelp:
			'Dla zgodności z tą samą wersją użyj bieżącej wartości wyjściowej Simple Icons Font.',
		planeA:
			'Płaszczyzna 15 oferuje kolejne 65 534 punkty kodowe, gdy płaszczyzna 16 jest już zajęta.',
		planeB:
			'Płaszczyzna 16 zawiera 65 534 punkty kodowe. Tutaj najpierw szukamy wolnego bloku dla wszystkich ikon.',
		preview: 'Podgląd na żywo',
		promptExample:
			'Ten sam znak Go w wierszu powłoki, używając dwóch i pięciu kolumn.',
		protocol: 'Dokumentacja OSC 66',
		provided:
			'Zaproponował, by to czcionka sugerowała szerokość. Podczas kompilacji aplikacja może ją odczytać z Simple Icons Code, przewidzieć pięć komórek na Go i zażądać ich przez OSC 66. Działa to w oryginalnym kitty. Niewiele terminali obsługuje ten protokół, a w jednym wierszu limit wynosi siedem komórek.',
		providedDemo: 'Demo OSC 66',
		purpose:
			'To narzędzie ma pomóc terminalom przydzielać ikonom tyle miejsca, ile potrzebują. Po skopiowaniu ikona wciąż ma być jednym znakiem.',
		range: 'Zakres Unicode',
		reference: 'Font odniesienia',
		regularHelp:
			'Każda ikona wymaga dwóch komórek. Użyj go, aby ustawić ikony na liście.',
		releaseHelp:
			'Każdy kod jest sumą wartości początkowej i położenia ikony na liście. Dodawanie lub usuwanie ikon może zmienić kolejne kody. Planujemy przydzielić stałe kody do ikon. Do tego czasu użyj tej samej wersji czcionki i listy ikon.',
		releases: 'Co się dzieje w sprawie aktualizacji?',
		remapped: 'Użyj nowych kodów znaków z tą czcionką.',
		reset: 'Resetuj',
		restore: 'Użyj domyślnego systemu',
		sample: 'Ikona próbki',
		search: 'Szukaj zainstalowanych czcionek',
		seven: '7 komórek',
		shareFeedback: 'Podziel się wynikami lub pomysłami',
		size: 'Rozmiar ikon',
		start: 'Start (szesnastkowy)',
		status: 'Wszystkie funkcje na tej stronie są eksperymentalne.',
		storyCredit: 'Historię opowiada {}',
		style: 'Wariant fontu',
		suggest: 'Zasugerowany start',
		system: 'Czcionki systemowe',
		systemError:
			'Lokalne czcionki są niedostępne. Zamiast tego otwórz plik TTF lub OTF.',
		terminalCheck: 'Sprawdź zgodność z OSC 66',
		terminalCompatibility: 'Zgodność terminalu',
		terminalHelp: 'Stosowanie Code w terminalu',
		terminalNote:
			'Znajdź identyfikator ikony w SIFM.icons i jego glif w cmap. Podziel szerokość w hmtx przez SIFM.cellWidth. W jednym wierszu z OSC 66 należy użyć maksymalnie 7 komórek na ikonę. Użyj tego samego numeru dla układu i parametru w.',
		terminalProtocol:
			'Aplikacje mogą wymagać więcej komórek z OSC 66. Terminale kitty i Contour wspierają ten protokół. Terminal foot obsługuje tylko żądania dotyczące szerokości. W naszych testach Rex (serwer 1.0.1), iTerm2 3.7.11beta2 i Ghostty 1.4.0 zignorowali sekwencję i nie wyświetlili ikony.',
		terminalResult:
			'Jeśli B pojawi się bezpośrednio poniżej 7, szerokość jest prawidłowa. Jeśli druga linia wyświetla AB, terminal zignorował sekwencję. W takim przypadku należy stosować etykietę tekstową.',
		terminalSupport:
			'Przetestuj szerokość i podaj nazwę i wersję terminala oraz kolumnę, w której pojawia się B. Tworzysz terminal lub powłokę? Jak można obsłużyć takie zapytanie przez SSH?',
		terminalTest:
			'Uruchom to polecenie w Bash lub Zsh, aby zarezerwować pięć komórek dla X. Nie potrzebujesz czcionki ikon.',
		terminalWidths:
			'Przeglądarka używa szerokości podanej w czcionce. Wiele terminali rezerwuje tylko jedną lub dwie komórki na ikonę. Porównaj logo Go w dwóch i pięciu komórkach o tym samym rozmiarze czcionki.',
		top: 'Wydłużenie górne',
		tryCode: 'Podgląd · Code · 7 komórek',
		tryFit: 'Podgląd · Fit',
		two: 'Podwójna szerokość (2 komórki)',
		unitsPerEm: 'Jednostki na em',
		unlimited: 'Nieograniczony',
		unsupported:
			'Połączenie wymaga statycznego TTF lub OTF bez kolorowych glifów.',
		useReference: 'Zastosuj wskaźniki referencyjne',
		variantExample:
			'Ikona Go z domyślnymi ustawieniami i połową ema na komórkę.',
		variantHelp:
			'Każdy wariant zaczyna się od innej reguły szerokości. Możesz dostosować wszystkie trzy.',
		versionNotice: 'Aktualizacje mogą zmienić ikonę wyświetlania kodu.',
		warning:
			'Kody te istnieją również w czcionce referencyjnej. Podaj priorytet Simple Icons dla tych znaków. Oryginalne kody pozostają bez zmian.',
		width: 'Szerokość',
		widthNote: 'Terminale mogą nadal traktować każdą ikonę jako jedną kolumnę.',
		x: 'Środek małych liter',
		xHeight: 'x- wysokość',
	},
	footer: {
		iconMissing: 'Brakuje ikony?',
		iconOutdated: 'Ikona nieaktualna?',
		line1:
			'Projekt {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} utrzymywany przez {współtwórców Simple Icons|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Użyj {GitHub|https://github.com/simple-icons/simple-icons} do zgłoszeń, poprawek i wkładu.',
		line3:
			'Wspierany przez Twoje darowizny na {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Stworzone z ❤️ na GitHub',
		reportOutdated: 'Zgłoś nieaktualną ikonę',
		submitRequest: 'Wyślij zgłoszenie',
	},
	global: {
		clearSearch: 'Wyczyść wyszukiwanie',
		close: 'Zamknij',
		preview: 'Podgląd',
		retry: 'Spróbuj ponownie',
		settings: 'Ustawienia',
	},
	header: {
		iconPreviewer: 'Generator podglądu',
		openGraphGenerator: 'Generator OpenGraph',
	},
	magnets: {
		allIcons: 'Wszystkie ikony',
		baseBorder: 'Podstawa / obrys',
		baseColor: 'Kolor podstawy',
		baseThickness: 'Grubość podstawy',
		bevel: 'Ścięte',
		blackWhite: 'Czerń i biel',
		brandWhite: 'Marka na białym',
		building: 'Tworzenie…',
		chooseIcon: 'Wybierz ikonę',
		circle: 'Koło',
		circleDesc: 'Okrągła podstawa',
		components:
			'Podstawa ma {} oddzielnych części. Zwiększ obrys lub wybierz kwadratową albo okrągłą podstawę, aby je połączyć.',
		customize: 'Dostosuj i eksportuj',
		diameter: 'Średnica',
		exportCredit: 'Eksport 3MF dzięki {}',
		exportError: 'Eksport nie powiódł się. Spróbuj ponownie.',
		exporting: 'Eksportowanie…',
		exportMagnet: 'Eksportuj magnes',
		favorites: 'Polecane ikony',
		filled: 'Zamknięte szczeliny są wypełniane kolorem podstawy.',
		format3mf: '3MF · Części do kolorowania',
		formatPng: 'PNG · Przezroczysty',
		formatStl: 'STL · Scalony model',
		formatSvg: 'SVG · Wektor',
		front: 'Przód',
		frontHint: 'Widok z przodu · Zgodny z eksportowanymi konturami',
		frontLabel: 'Widok magnesu {} z przodu',
		help: 'Jak to działa',
		helpBack:
			'Przyklej arkusz magnetyczny do płaskiego tyłu. Masa jest szacowana dla PLA.',
		helpExport:
			'Otwórz 3MF jako projekt Bambu Studio, aby pokolorować każdą Logo part. Przed cięciem sprawdź ustawienia drukarki. STL jest scalony i bez kolorów.',
		helpIntro:
			'Wybierz ikonę i dostosuj kształt, rozmiar oraz kolory. Domyślna podstawa ma 3 mm, a relief 1 mm.',
		helpOutline:
			'Obrys dodaje margines 2,5 mm i wypełnia zamknięte szczeliny. Kwadratowe i okrągłe podstawy umożliwiają przesunięcie ikony w milimetrach.',
		horizontal: 'Przesunięcie poziome',
		horizontalHint: 'Ujemne: w lewo · Dodatnie: w prawo',
		icon: 'Ikona',
		iconColor: 'Kolor ikony',
		iconCount: 'Ikony: {}',
		iconScale: 'Skala ikony',
		longestSide: 'Najdłuższy bok',
		magnetStyle: 'Styl magnesu',
		maintainerCredit:
			'Stworzone i utrzymywane z ♥ przez {}, członka zespołu Simple Icons.',
		miter: 'Ostre',
		modelError:
			'Nie można utworzyć modelu. Zmień ustawienia i spróbuj ponownie.',
		name: 'Magnesy 3D',
		next: 'Następna strona',
		noContours: 'Ikona nie ma zamkniętych konturów do utworzenia modelu.',
		orbit: 'Przeciągnij, aby obrócić · Przewijaj, aby przybliżyć',
		outline: 'Obrys',
		outlineDesc: 'Wzdłuż ikony',
		outlineHint: 'Domyślnie: 2,5 mm.',
		outlineJoin: 'Łączenie narożników',
		outlineWidth: 'Szerokość obrysu',
		overhang:
			'Ikona wystaje poza podstawę. Zmniejsz skalę, dostosuj przesunięcie lub zmień kształt podstawy.',
		parts: 'Podstawa + części ikony: {} · Przypisz kolory w Bambu Studio',
		pathCredit: 'Podział ścieżek dzięki {}',
		pngHint: 'Przezroczyste tło · Dłuższy bok 2048 px',
		position: 'Pozycja ikony',
		positionHint: 'Dopasuj środek wizualny.',
		presets: 'Ustawienia kolorów',
		previewLabel: 'Podgląd magnesu 3D. Przeciągnij, aby obrócić.',
		previewUnavailable:
			'Podgląd 3D jest niedostępny. Przełącz na widok z przodu. Eksport nadal działa.',
		previous: 'Poprzednia strona',
		printThickness: 'Grubość wydruku',
		radius: 'Promień narożników',
		ready: '{} gotowy',
		recenter: 'Wyśrodkuj',
		reliefHeight: 'Wysokość reliefu',
		resetOffsets: 'Resetuj przesunięcia',
		resetView: 'Resetuj widok',
		results: 'Wyniki wyszukiwania',
		round: 'Zaokrąglone',
		searchIcons: 'Szukaj ikon',
		size: 'Rozmiar',
		sizeShape: 'Rozmiar i kształt',
		square: 'Zaokrąglony kwadrat',
		squareDesc: 'Łagodne narożniki',
		stlHint: 'Bez kolorów · Importuj w milimetrach',
		svgHint: 'Rzeczywisty rozmiar w milimetrach · Kontury podstawy i ikony',
		swap: 'Zamień',
		thickness: 'Grubość',
		trySearch: 'Spróbuj innej nazwy marki',
		value: 'Wartość: {}',
		vertical: 'Przesunięcie pionowe',
		verticalHint: 'Ujemne: w dół · Dodatnie: w górę',
		view3d: 'Widok 3D',
		weight: 'Szacowana masa',
		whiteBrand: 'Biel na kolorze marki',
	},
	modal: {
		aliases: 'Alternatywne nazwy',
		color: 'Kolor',
		copied: 'Skopiowano {} do schowka',
		copy: 'Kopiuj {}',
		download: 'Pobierz',
		guidelines: 'Wytyczne dotyczące marki',
		license: 'Licencja',
		source: 'Źródło',
		sourceAndGuidelines: 'Źródło i wytyczne',
		svgColored: 'kolorowy SVG',
		svgPath: 'Tylko ścieżka',
		svgPlain: 'Jednokolorowy SVG',
		title: 'Marka',
	},
	openGraph: {
		apply: 'Zastosuj zmiany',
		canvas: 'Ustawienia płótna',
		clipboardUnavailable:
			'Ta przeglądarka nie obsługuje kopiowania obrazów. Pobierz obraz.',
		copied: 'Obraz skopiowano do schowka',
		copy: 'Kopiuj obraz',
		copyError:
			'Nie udało się skopiować obrazu. Sprawdź uprawnienia schowka lub pobierz obraz.',
		description: 'Utwórz obraz do udostępnienia za pomocą Simple Icons.',
		download: 'Pobierz {}',
		downloaded: 'Obraz pobrany',
		export: 'Eksportuj obraz',
		exportError: 'Nie udało się wyeksportować obrazu. Spróbuj ponownie.',
		exportHint:
			'Pobierane obrazy mają oryginalny rozmiar płótna. Obrazy są kopiowane jako PNG.',
		format: 'Format pliku',
		gap: 'Odstęp',
		height: 'Wysokość',
		invalidSettings:
			'Użyj wymiarów 128–4096 px, ikon 8–256 px i odstępów 0–256 px. Ikona wraz z marginesami musi mieścić się na płótnie.',
		loading: 'Wczytywanie ikon…',
		originalSize: 'Eksport w oryginalnym rozmiarze',
		preview: 'Podgląd',
		reset: 'Resetuj',
		shuffleIcons: 'Sortuj losowo',
		size: 'Rozmiar ikon',
		width: 'Szerokość',
	},
	preview: {
		available: 'dostępne na simpleicons.org',
		brand: 'Marka',
		centered: 'Ikona musi być wyśrodkowana w punkcie (12, 12).',
		collinear: 'Usuń zbędny współliniowy odcinek.',
		copyScreenshot: 'Kopiuj podgląd',
		downloadSvg: 'Pobierz SVG',
		exportError: 'Nie udało się wyeksportować obrazu. Spróbuj ponownie.',
		fix: 'Napraw',
		iconCount: 'Ikony marek w formacie SVG ({})',
		imageTitle: 'Podgląd {}',
		invalidFile: 'Prześlij plik SVG zawierający ścieżkę.',
		invalidPath: 'Wprowadź poprawną ścieżkę SVG o niezerowym rozmiarze.',
		loadError: 'Nie udało się wczytać ikon. Spróbuj ponownie.',
		moreSuggestions: 'Więcej sugestii',
		negativeZero: 'Zastąp ujemne zero zerem.',
		path: 'Ścieżka',
		precision: 'Użyj najwyżej trzech miejsc po przecinku.',
		savePreview: 'Zapisz podgląd',
		show: 'Pokaż',
		size: 'Najdłuższy bok ikony musi mieć 24px.',
		uploadSvg: 'Prześlij SVG',
	},
	search: {
		noIconsFound: 'Nie znaleziono ikon',
		searchByBrand: 'Szukaj według marki...',
	},
	settings: {
		actual: 'Oryginalne kolory',
		actualTooltip:
			'Wyświetla oryginalne kolory ikon. Niektóre mogą być słabo widoczne.',
		contrast: 'Kontrast',
		contrastTooltip:
			'Dostosowuje kolory ikon, które są zbyt podobne do koloru tła.',
		language: 'Zmień język',
		reset: 'Resetuj',
		themeAuto: 'Systemowy schemat kolorów',
		themeDark: 'Ciemny schemat kolorów',
		themeLight: 'Jasny schemat kolorów',
		zoom: 'Powiększenie',
	},
	share: {
		actionIntentText: 'Simple Icons: {} ikon SVG dla popularnych marek',
		share: 'Udostępnij to',
		yourMastodonInstance: 'Twoja instancja Mastodona',
	},
	thirdParties: {
		extensions: 'Rozszerzenia',
		libraries: 'Biblioteki',
	},
};

export default translation;
