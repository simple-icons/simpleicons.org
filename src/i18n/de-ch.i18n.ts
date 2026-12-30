import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'Die Anzeige wird möglicherweise blockiert oder ist vorübergehend nicht verfügbar.',
		label: 'Simple Icons unterstützen',
		loading: 'Ein kleiner Platz zur Unterstützung',
		support:
			'Werbung hilft, Simple Icons zu unterstützen. Danke für dein Verständnis.',
		unavailable: 'Hier würde normalerweise eine Anzeige stehen',
	},
	catalog: {
		loadError: 'Icons konnten nicht geladen werden. Bitte versuche es erneut.',
		loading: 'Wird geladen',
		searchError:
			'Die Symbolliste konnte nicht durchsucht werden. Bitte erneut versuchen.',
	},
	cdn: {
		autoViewbox: 'viewBox an das Icon anpassen',
		brandColor: 'Markenfarbe',
		build: 'Erstellen Sie die URL für Ihr Icon',
		buildHint:
			'Passen Sie Ihr Icon an und kopieren Sie das Ergebnis in Ihr Projekt.',
		color: 'Farbe im hellen Modus',
		colorDescription:
			'Fakultativ Verwenden Sie einen Hexadezimalwert von 3, 4, 6 oder 8 Ziffern oder einen CSS-Farbnamen. Ein leerer oder ungültiger Wert stellt die Markenfarbe wieder her.',
		colorHint:
			'Geben Sie einen hexadezimalen Wert ohne # oder einen CSS-Farbnamen ein. Lassen Sie beide Felder leer, um die Markenfarbe zu verwenden. Geben Sie _ ein, um die Markenfarbe in einem Modus zu verwenden.',
		customExample: 'CSS Farbnamen',
		dark: 'Dunkel',
		darkColor: 'Farbe im dunklen Modus',
		darkDescription:
			'Optionale Farbe für prefers-color-scheme: dark. Verwenden Sie _ für die Markenfarbe in beiden Modus.',
		defaultExample: 'Markenfarbe',
		description: 'Ein Icon. Eine URL. Gebrauchsbereit.',
		elsewhere: 'Sonstige Verwendungen',
		elsewhereHint:
			'Bringen Sie Marken-Icons in Ihre alltäglichen Werkzeuge. Kopieren Sie eine URL aus dem obigen Builder oder beginnen Sie mit einem dieser Beispiele.',
		examples: 'Ein paar Möglichkeiten, es zu verwenden',
		examplesHint: 'Wählen Sie ein Beispiel, um es im Builder auszuprobieren.',
		format: 'Codeformat',
		github: 'Auf GitHub ansehen',
		intrinsicSize: 'Standard',
		intro:
			'Verwenden Sie Simple Icons überall mit einer URL. Passen Sie die Farben und die Grösse für helle und dunkle Themen an. Es ist keine Installation erforderlich.',
		invalid:
			'Verwenden Sie nur Buchstaben und Zahlen im Icon Identifier. Geben Sie eine positive ganze Zahl für die Grösse ein oder lassen Sie sie leer.',
		legal:
			'Bevor Sie Icons verwenden, lesen Sie bitte den rechtlichen Disclaimer Simple Icons.',
		light: 'Hell',
		loadError:
			'Kann dieses Icon nicht laden. Überprüfen Sie den Identifikator oder versuchen Sie es erneut.',
		loading: 'Ladesymbol...',
		open: 'SVG öffnen',
		openScreenshot: 'Offener Screenshot in voller Grösse',
		output: 'Verwenden Sie dieses Icon',
		parameters: 'URL-Parameter',
		parametersHint: 'Eine URL mit optionalen Parametern.',
		previewHint:
			'Vergleichen Sie die beiden Versionen. Die URL passt die Farben dem Systemthema an.',
		readme: 'Vollständige Dokumentation',
		sameColor: 'Wie im hellen Modus',
		size: 'Grösse (px)',
		sizeDescription:
			'Fakultativ Verwenden Sie ?size=24, um die Grösse zu ändern, ohne die Proportionen zu ändern. Kombinieren Sie mehrere Parameter mit &.',
		sizeExample: 'Anpassen und skalieren',
		slug: 'Icon-Kennung (slug)',
		slugDescription:
			'Die Icon-Kennung, beispielsweise simpleicons oder github. Klicken Sie auf den Namen eines Icons in der Galerie, um es zu finden.',
		slugHint:
			'Suchen Sie nach Marke oder geben Sie die Icon-Kennung ein, zum Beispiel simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Markenfarbe · viewBox',
		terminalFit: 'viewBox an das Icon anpassen',
		terminalSized: 'viewBox an das Icon anpassen · 48 px',
		themeExample: 'Hell / Dunkel',
		traffic: {
			dataServed: 'Übertragene Daten',
			period: 'Letzte 30 Tage',
			requests: 'HTTP-Anfragen',
			uniqueVisitors: 'Einzigartige Besucher',
		},
		usageNavigation: 'Anleitung auswählen',
		usages: {
			kando: {
				description:
					'Passen Sie die Marke und Farbe der Symbole in Ihren radialen Menüs an.',
				imageAlt:
					'Der Icon Picker von Kando verwendet Base64 / URL, um ein weisses GitHub-Symbol in einem radialen Menü anzuzeigen.',
				link: 'Icon-Themen in Kando',
				steps: [
					'Öffnen Sie den Menü-Editor von Kando, wählen Sie einen Menüpunkt aus und öffnen Sie den Icon Picker.',
					'Wählen Sie Base64 / URL aus dem Icon-Theme-Dropdown.',
					'Fügen Sie die CDN-URL ein und bestätigen Sie. Ersetzen Sie für das weiße GitHub-Icon white durch einen Hexwert oder einen CSS-Farbnamen.',
				],
				tip: 'Kando enthält monochrome und farbige Simple Icons-Themen. Verwenden Sie eine CDN URL, um die Farbe selbst festzulegen.',
			},
			notion: {
				description:
					'Geben Sie Seiten, Projekten und Callouts ein erkennbares Markensymbol.',
				imageAlt:
					'Der benutzerdefinierte Icon-Dialog von Notion mit einer Simple Icons CDN URL im Bildlink-Feld.',
				link: 'Seitensymbole in Notion',
				steps: [
					'Wählen Sie oben auf einer Notion-Seite das Symbol hinzufügen oder klicken Sie auf das vorhandene Seitensymbol.',
					'Öffnen Sie die Registerkarte Bild-Upload oder benutzerdefiniertes Bild und fügen Sie dann eine CDN-Bild-URL in das Linkfeld ein.',
					'Bestätigen Sie, dass das Bild es als Seitensymbol verwendet. Geben Sie für ein Bild innerhalb der Seite /image ein und verwenden Sie die gleiche URL.',
					'Um das symbol eines callouts zu ändern, klicken sie auf das symbol und verwenden sie den gleichen bildlink.',
				],
				tip: 'In diesem Beispiel wird prefers-color-scheme verwendet. Verwenden Sie für eine feste Farbe /simpleicons/111 für ein dunkles Symbol oder /simpleicons/eee für ein helles Symbol.',
			},
			raycast: {
				description:
					'Suchen Sie ein Symbol und kopieren Sie den CDN-Link, ohne Ihre Tastatur zu verlassen.',
				imageAlt:
					'Die Brand Icons-Erweiterung zeigt ein durchsuchbares Raster von Markensymbolen in Raycast.',
				link: 'Holen Sie sich die Raycast Erweiterung',
				steps: [
					'Installieren Sie die Brand Icons – simpleicons.org-Erweiterung aus der Raycast Store.',
					'Öffnen Sie Raycast und führen Sie Search Brand Icons aus, um eine Marke zu finden.',
					'Öffnen Sie die Aktionen des ausgewählten Symbols und kopieren Sie den cdn.simpleicons.org-Link. Fügen Sie es in Ihre App oder Ihr Projekt ein.',
				],
				tip: 'Mit der Erweiterung können Sie auch die Quellen- und Markenfarben von SVG anzeigen und kopieren sowie Richtlinien, Quellen und Lizenzen prüfen.',
			},
			terminal: {
				description:
					'Zeigen Sie Symbole inline in iTerm2 mit seinem imgcat-Dienstprogramm an.',
				imageAlt:
					'Drei imgcat-Befehle, die das Go-Symbol mit seinem Standard-viewBox, einem angepassten viewBox und einer grösseren Grösse anzeigen.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Verwenden Sie iTerm2 und erhalten Sie das imgcat-Script in seiner offiziellen Inline-Bilddokumentation verknüpft.',
					'Führen Sie einen der Befehle unten aus. Jeder holt einen SVG direkt vom CDN und zeigt ihn im Terminal an.',
				],
				tip: 'Verwenden Sie Anführungszeichen um die URL herum, damit die Shell & als Teil der URL interpretiert. Diese Beispiele erfordern imgcat und ein Terminal, das Bilder anzeigen kann.',
			},
		},
		viewboxDescription:
			'Fakultativ Verwenden Sie ?viewbox=auto, um das viewBox an die Form des Symbols anstelle des Standardquadrats anzupassen.',
		viewboxHint:
			'Entfernen Sie leeren Raum für eine konsistente visuelle Grösse.',
	},
	controls: {
		cdnSource: 'Quellcode von Simple Icons CDN',
		iconLibrarySource: 'Quellcode der Simple Icons-Bibliothek',
		legalDisclaimer: 'Rechtlicher Hinweis',
		websiteSource: 'Quellcode der Website',
	},
	font: {
		about: 'Über dieses Tool',
		aboutTitle: 'Warum einem Icon mehr Raum geben?',
		align: 'Ausrichtung',
		areaHelp:
			'Unicode reserviert drei private Nutzungsbereiche für benutzerdefinierte Charaktere. Eine Schriftart entscheidet, welches Icon jeder Code anzeigt.',
		ascent: 'Oberlänge',
		auto: 'Automatische Breite',
		aware:
			'Zuerst habe ich kitty so angepasst, dass es die Glyphen von Simple Icons Fit misst. Der Entwickler von kitty wies mich auf ein Problem hin. Über SSH sieht die Shell meine lokale Schrift nicht. Wo zeichnet sie die Versionsnummer neu, wenn sie eine Zelle zählt und kitty fünf?',
		awareDemo: 'Ratatui Demo',
		baseline: 'Grundlinie',
		bmp: 'Die einfache mehrsprachige Ebene enthält 6400 private Codepunkte. Verwenden Sie es für Anwendungen, die nur vier hexadezimale Ziffern unterstützen.',
		boxGuide:
			'Die Box zeigt die Breite und Ausrichtung des Symbols vor den horizontalen und vertikalen Anpassungen an.',
		building: 'Bauschrift ...',
		cap: 'Mitte der Grossbuchstaben',
		capHeight: 'Höhe der Grossbuchstaben',
		cell: 'Zellbreite',
		cells: 'Zellen',
		codeHelp:
			'Die Breite wird auf die nächste ganze Zelle für Terminal-Grids gerundet. Breite Logos schrumpfen standardmässig auf 7 Zellen.',
		codeNote:
			'Code verwendet ganze Zellen. Die Standardbreite beträgt ein halbes Em. Passen Sie die Zellenbreite in den Schrifteinstellungen an das Terminal an.',
		compare: 'Vergleichen',
		conflicts: 'doppelte Codepunkte',
		content: 'Schriftzug',
		copy: 'Icon-Zeichen kopieren',
		cover: 'Rundung auf ganze Zellen',
		custom: 'Benutzerdefiniertes Starten...',
		customHelp:
			'Geben Sie einen hexadezimalen Start innerhalb eines Bereichs ein. Der letzte Code folgt aus der Icon Count. Wählen Sie eine Schriftart aus, um nach Konflikten zu suchen.',
		descent: 'Unterlänge',
		doubleNote:
			'Mit einigen Terminals können Sie mehrdeutige Zeichen auf zwei Zellen setzen.',
		download: 'Download',
		drop: 'Ziehen Sie eine statische TTF- oder OTF-Datei hier, um Schriftarten zu kombinieren. Dateien bleiben auf Ihrem Gerät.',
		em: '1 em',
		end: 'Ende',
		estimated: 'Geschätzter Wert',
		example: 'Beispiel im Kontext',
		experimental: 'Experimentell',
		exportDetails: 'Exportdetails',
		file: 'Offene Datei',
		fileError:
			'Konnte diese Schrift nicht lesen. Versuchen Sie eine andere TTF- oder OTF-Datei.',
		fit: 'Anpassen an das Icon',
		fitHelp:
			'Die Breite folgt der Form der Ikone. Breite Logos behalten ihre Höhe neben Text.',
		fitNote:
			'Das Terminal kann gebrochene Breiten abrunden oder einen Teil des Symbols abschneiden.',
		fontError:
			'konnte die Schriftart nicht erzeugen. Überprüfen Sie die Schrifteinstellungen oder setzen Sie das Layout zurück.',
		fontFamily: 'Schriftfamilie',
		format: 'Format',
		free: 'Keine Konflikte mit der Referenzschrift.',
		grid: 'Raster',
		guide: 'Unicode Referenz',
		guides: 'Führungslinien',
		halfGrid: 'Raster · ½ em',
		icons: 'Icons',
		iconsOnly: 'Nur Icons',
		intro:
			'Richten Sie die Icon-Schriftart mit Ihrer Textschrift aus oder kombinieren Sie die beiden Schriftarten in einer einzigen Datei.',
		invalid: 'Überprüfen Sie die hervorgehobenen Schrifteinstellungen.',
		invalidCells:
			'Geben Sie eine positive ganze Zahl ein oder lassen Sie das Feld für unbegrenzte Breite leer.',
		invalidRange:
			'Geben Sie einen hexadezimalen Start ein, der für alle Symbole in einem Privatbereich geeignet ist.',
		keepIcons: 'Verwenden Sie stattdessen Icons',
		keepText: 'Behalten Sie die Originalcharaktere',
		layout: 'Icon-Layout',
		learn: 'Unicode private FAQ',
		license:
			'Überprüfen Sie, ob die Schriftartlizenz Änderungen und Ihre beabsichtigte Verwendung ermöglicht.',
		line: 'Mittelpunkt der Linie',
		lineGap: 'Zeilenabstand',
		loading: 'Lesen Sie die Font...',
		lookupExample: 'Simple Icons Code im Standardbereich für Unicode',
		lookupTitle: 'Reicht eines Tages der Slug?',
		lookupVision:
			'Die experimentellen SIFM-Metadaten jeder hier erzeugten Schrift ordnen Slugs Unicode-Codepunkte zu. Ich wünsche mir, dass eine App beim Terminal «go» abfragen kann und den Codepunkt samt empfohlener Breite aus der installierten Schrift erhält. Dann braucht niemand dafür ein eigenes Shell-Skript.',
		maxCells: 'Maximale Zellen pro Icon',
		measurement:
			'System Monospace Metriken sind Schätzungen. Öffnen Sie eine Schriftart für genaue Metriken.',
		merged: 'Zusammengeführte Schriftart',
		mergeError:
			'Konnte diese Schriftart nicht zusammenführen. Probieren Sie eine andere statische Schriftart aus oder exportieren Sie nur Symbole.',
		mergeWarning:
			'Bei geteilten Codepunkten hat das ausgewählte Zeichen Priorität. Andere Codes bleiben unverändert.',
		metadataHelp:
			'Jede Schriftart enthält Simple Icons Font Metadata (SIFM), einen JSON-Datensatz in der OpenType-Metatabelle. Das Icons-Feld verknüpft jede Kennung mit ihrem Unicode-Codepunkt, auch für benutzerdefinierte Bereiche.',
		metadataMerge:
			'Wenn Sie das Originalzeichen der Referenzschriftart in einem Konflikt beibehalten, ist das entsprechende Symbol nicht in der Liste enthalten.',
		metadataTitle: 'Suchen Sie ein Icon nach seinem Identifier',
		metrics: 'Schriftmetriken',
		monospace: 'Nichtproportionale Systemschrift',
		nearestEm: 'Am nächsten zu 1 em',
		needFont: 'Wählen Sie eine statische TTF oder OTF zum Zusammenführen.',
		none: 'Keine übereinstimmenden Schriftarten',
		offsetX: 'Horizontalversatz',
		offsetY: 'Vertikalversatz',
		omitted: 'Ausgelassen von diesem Export',
		one: 'Einfache Breite (1 Zelle)',
		oneCell: '1 Zelle',
		origin:
			'In meinem Shell-Prompt sollte das Go-Logo so gut lesbar sein wie die Versionsnummer daneben. In zwei Zellen war es winzig. Fünf passten genau.',
		original: 'Simple Icons',
		originalHelp:
			'Verwenden Sie den aktuellen Startwert von Simple Icons Font für die Kompatibilität mit der gleichen Version.',
		planeA:
			'Ebene 15 bietet weitere 65.534 Codepunkte, falls Ebene 16 bereits belegt ist.',
		planeB:
			'Ebene 16 hat 65.534 Codepunkte. Hier suchen wir zuerst nach einem freien Block für alle Icons.',
		preview: 'Live-Vorschau',
		promptExample:
			'Das gleiche Go-Zeichen in einer Shell-Eingabeaufforderung mit zwei und fünf Spalten.',
		protocol: 'OSC 66 Dokumentation',
		provided:
			'Er schlug vor, die Schrift eine Breite empfehlen zu lassen. Eine Anwendung kann sie beim Erstellen aus Simple Icons Code lesen, für Go fünf Zellen einplanen und mit OSC 66 anfordern. Das klappt mit unverändertem kitty. Bisher unterstützen nur wenige Terminals OSC 66, und in einer Zeile sind höchstens sieben Zellen möglich.',
		providedDemo: 'OSC 66 Demo',
		purpose:
			'Mit diesem Werkzeug möchte ich erreichen, dass Terminals jedem Symbol so viel Platz geben wie nötig. Beim Kopieren soll es ein einziges Zeichen bleiben.',
		range: 'Unicode-Bereich',
		reference: 'Referenzschrift',
		regularHelp:
			'Jedes Icon nimmt zwei Zellen. Verwenden Sie es, um Icons in einer Liste auszurichten.',
		releaseHelp:
			'Jeder Code ist die Summe aus dem Startwert und der Position des Symbols in der Liste. Das Hinzufügen oder Entfernen von Icons kann nachfolgende Codes ändern. Wir planen, den Icons permanente Codes zuzuweisen. Verwenden Sie bis dahin die gleiche Version der Schriftart und der Icon-Liste.',
		releases: 'Was passiert beim Upgrade?',
		remapped: 'Verwenden Sie die neuen Zeichencodes mit dieser Schriftart.',
		reset: 'Zurücksetzen',
		restore: 'Standardabweichung des Verwendungssystems',
		sample: 'Mustersymbol',
		search: 'Installierte Fonts suchen',
		seven: '7 Zellen',
		shareFeedback: 'Ergebnisse oder Ideen teilen',
		size: 'Icon Grösse',
		start: 'Start (hexadezimal)',
		status: 'Alle Funktionen auf dieser Seite sind experimentell.',
		storyCredit: 'Erzählt von {}',
		style: 'Schriftvariante',
		suggest: 'Vorgeschlagene Verwendung',
		system: 'Systemschriften',
		systemError:
			'Lokale Schriften sind nicht verfügbar. Öffnen Sie stattdessen eine TTF- oder OTF-Datei.',
		terminalCheck: 'Kompatibilität mit OSC 66 prüfen',
		terminalCompatibility: 'Terminalkompatibilität',
		terminalHelp: 'Verwenden von Code in einem Terminal',
		terminalNote:
			'Finden Sie die Icon-Kennung in SIFM.icons und ihre Glyphe in cmap. Teilen Sie die Breite in hmtx durch SIFM.cellWidth. Verwenden Sie für eine einzelne Zeile mit OSC 66 maximal 7 Zellen pro Symbol. Verwenden Sie die gleiche Nummer für das Layout und den Parameter w.',
		terminalProtocol:
			'Anwendungen können mit OSC 66 weitere Zellen anfordern. Die Terminals kitty und Contour unterstützen dieses Protokoll. Das Terminal foot unterstützt nur Breitenanforderungen. In unseren Tests ignorierten Rex (Server 1.0.1), iTerm2 3.7.11beta2 und Ghostty 1.4.0 die Sequenz und zeigten das Symbol nicht an.',
		terminalResult:
			'Wenn B direkt unter 7 erscheint, ist die Breite korrekt. Wenn die zweite Zeile AB anzeigt, ignorierte das Terminal die Sequenz. Verwenden Sie in diesem Fall ein Textlabel.',
		terminalSupport:
			'Teste die Breite und teile uns Terminal, Version und die Spalte von B mit. Entwickelst du ein Terminal oder eine Shell? Wie könnte die Abfrage über SSH funktionieren?',
		terminalTest:
			'Führen Sie diesen Befehl in Bash oder Zsh aus, um fünf Zellen für X zu reservieren. Sie benötigen keine Icon Font.',
		terminalWidths:
			'Der Browser verwendet die in der Schriftart angegebenen Breiten. Viele Terminals reservieren nur ein oder zwei Zellen pro Icon. Vergleichen Sie das Go-Logo in zwei und fünf Zellen mit der gleichen Schriftgrösse.',
		top: 'Oberlänge',
		tryCode: 'Vorschau · Code · 7 Zellen',
		tryFit: 'Vorschau · Fit',
		two: 'Doppelbreite (2 Zellen)',
		unitsPerEm: 'Einheiten pro em',
		unlimited: 'Unbegrenzt',
		unsupported:
			'Das Zusammenführen erfordert ein statisches TTF oder OTF ohne Farbglyphen.',
		useReference: 'Anwendung von Referenzmetriken',
		variantExample:
			'Go-Symbol mit Standardeinstellungen und einem halben em pro Zelle.',
		variantHelp:
			'Jede Variante beginnt mit einer anderen Breitenregel. Sie können alle drei anpassen.',
		versionNotice: 'Updates können ändern, welches Symbol ein Code anzeigt.',
		warning:
			'Diese Codes existieren auch in der Referenzschrift. Geben Sie Simple Icons für diese Zeichen Priorität. Die ursprünglichen Codes bleiben unverändert.',
		width: 'Breite',
		widthNote:
			'Terminals können jedes Icon immer noch als eine Spalte behandeln.',
		x: 'Mitte der Kleinbuchstaben',
		xHeight: 'x-Höhe',
	},
	footer: {
		iconMissing: 'Icon fehlt?',
		iconOutdated: 'Icon nicht mehr aktuell?',
		line1:
			'Ein {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md}-Projekt verwaltet von {Simple Icons Mitwirkenden|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Verwende {GitHub|https://github.com/simple-icons/simple-icons} für Anfragen, korrekturen und Beiträge.',
		line3:
			'Freundlich unterstützt durch Spenden von dir auf {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Mit ❤️ auf GitHub produziert',
		reportOutdated: 'Melde es',
		submitRequest: 'Reich eine Anfrage ein',
	},
	global: {
		clearSearch: 'Suche löschen',
		close: 'Schließen',
		preview: 'Vorschau',
		retry: 'Erneut versuchen',
		settings: 'Einstellungen',
	},
	header: {
		iconPreviewer: 'Vorschau-Generator',
		openGraphGenerator: 'OpenGraph-Generator',
	},
	magnets: {
		allIcons: 'Alle Symbole',
		baseBorder: 'Basis / Rand',
		baseColor: 'Basisfarbe',
		baseThickness: 'Basisdicke',
		bevel: 'Abgeschrägt',
		blackWhite: 'Schwarzweiss',
		brandWhite: 'Marke auf Weiss',
		building: 'Modell wird erstellt…',
		chooseIcon: 'Symbol wählen',
		circle: 'Kreis',
		circleDesc: 'Runde Basis',
		components:
			'Die Basis hat {} getrennte Teile. Verbreitern Sie den Rand oder wählen Sie eine quadratische oder runde Basis, um sie zu verbinden.',
		customize: 'Anpassen und exportieren',
		diameter: 'Durchmesser',
		exportCredit: '3MF-Export mit {}',
		exportError: 'Export fehlgeschlagen. Bitte erneut versuchen.',
		exporting: 'Export läuft…',
		exportMagnet: 'Magnet exportieren',
		favorites: 'Ausgewählte Symbole',
		filled: 'Geschlossene Lücken werden mit der Basisfarbe gefüllt.',
		format3mf: '3MF · Einfärbbare Teile',
		formatPng: 'PNG · Transparent',
		formatStl: 'STL · Vereintes Modell',
		formatSvg: 'SVG · Vektor',
		front: 'Vorne',
		frontHint: 'Vorderansicht · Entspricht den exportierten Konturen',
		frontLabel: 'Vorderansicht des {}-Magneten',
		help: 'Anleitung',
		helpBack:
			'Kleben Sie Magnetfolie auf die flache Rückseite. Das Gewicht wird für PLA geschätzt.',
		helpExport:
			'Öffnen Sie 3MF als Bambu-Studio-Projekt, um jedes Logo part einzufärben. Prüfen Sie vor dem Slicen die Druckereinstellungen. STL ist vereint und ohne Farben.',
		helpIntro:
			'Wählen Sie ein Symbol und passen Sie Form, Grösse und Farben an. Standardmässig ist die Basis 3 mm und das Relief 1 mm dick.',
		helpOutline:
			'Die Kontur ergänzt einen 2,5-mm-Rand und füllt geschlossene Lücken. Quadratische und runde Basen erlauben einen Symbolversatz in Millimetern.',
		horizontal: 'Horizontaler Versatz',
		horizontalHint: 'Negativ: links · Positiv: rechts',
		icon: 'Symbol',
		iconColor: 'Symbolfarbe',
		iconCount: 'Symbole: {}',
		iconScale: 'Symbolskalierung',
		longestSide: 'Längste Seite',
		magnetStyle: 'Magnetstil',
		maintainerCredit:
			'Mit ♥ gestaltet und gepflegt von {}, Mitglied des Simple Icons-Teams.',
		miter: 'Spitz',
		modelError:
			'Das Modell konnte nicht erstellt werden. Passen Sie die Einstellungen an und versuchen Sie es erneut.',
		name: '3D-Magnete',
		next: 'Nächste Seite',
		noContours: 'Das Symbol hat keine geschlossenen Konturen für das Modell.',
		orbit: 'Ziehen zum Drehen · Scrollen zum Zoomen',
		outline: 'Kontur',
		outlineDesc: 'Folgt dem Symbol',
		outlineHint: 'Standard: 2,5 mm.',
		outlineJoin: 'Eckenverbindung',
		outlineWidth: 'Randbreite',
		overhang:
			'Das Symbol ragt über die Basis hinaus. Verringern Sie die Skalierung, ändern Sie den Versatz oder die Basisform.',
		parts: 'Basis + {} Symbolteile · Farben in Bambu Studio zuweisen',
		pathCredit: 'Pfadaufteilung mit {}',
		pngHint: 'Transparenter Hintergrund · Längste Seite 2048 px',
		position: 'Symbolposition',
		positionHint: 'Visuelle Mitte fein abstimmen.',
		presets: 'Vorlagen',
		previewLabel: '3D-Magnetvorschau. Zum Drehen ziehen.',
		previewUnavailable:
			'3D-Vorschau nicht verfügbar. Wechseln Sie zur Vorderansicht. Der Export ist weiterhin möglich.',
		previous: 'Vorherige Seite',
		printThickness: 'Druckdicke',
		radius: 'Eckenradius',
		ready: '{} bereit',
		recenter: 'Zentrieren',
		reliefHeight: 'Reliefhöhe',
		resetOffsets: 'Versatz zurücksetzen',
		resetView: 'Ansicht zurücksetzen',
		results: 'Suchergebnisse',
		round: 'Rund',
		searchIcons: 'Symbole suchen',
		size: 'Grösse',
		sizeShape: 'Grösse und Form',
		square: 'Abgerundetes Quadrat',
		squareDesc: 'Weiche Ecken',
		stlHint: 'Ohne Farbdaten · In Millimetern importieren',
		svgHint: 'Originalgrösse in Millimetern · Basis- und Symbolkonturen',
		swap: 'Tauschen',
		thickness: 'Dicke',
		trySearch: 'Anderen Markennamen versuchen',
		value: 'Wert für {}',
		vertical: 'Vertikaler Versatz',
		verticalHint: 'Negativ: unten · Positiv: oben',
		view3d: '3D-Ansicht',
		weight: 'Geschätztes Gewicht',
		whiteBrand: 'Weiss auf Markenfarbe',
	},
	modal: {
		aliases: 'Alternative Namen',
		color: 'Farbe',
		copied: '{} in die Zwischenablage kopiert',
		copy: '{} kopieren',
		download: 'Herunterladen',
		guidelines: 'Markenrichtlinien',
		license: 'Lizenz',
		source: 'Quelle',
		sourceAndGuidelines: 'Quelle und Richtlinien',
		svgColored: 'Farbiges SVG',
		svgPath: 'Nur Pfad',
		svgPlain: 'Einfarbiges SVG',
		title: 'Marke',
	},
	openGraph: {
		apply: 'Änderungen anwenden',
		canvas: 'Leinwandeinstellungen',
		clipboardUnavailable:
			'Dieser Browser unterstützt das Kopieren von Bildern nicht. Lade das Bild herunter.',
		copied: 'Bild in die Zwischenablage kopiert',
		copy: 'Bild kopieren',
		copyError:
			'Das Bild konnte nicht kopiert werden. Prüfe die Zwischenablageberechtigungen oder lade es herunter.',
		description: 'Erstelle ein Bild zum Teilen mit Simple Icons.',
		download: '{} herunterladen',
		downloaded: 'Bild heruntergeladen',
		export: 'Bild exportieren',
		exportError:
			'Das Bild konnte nicht exportiert werden. Bitte versuche es erneut.',
		exportHint:
			'Downloads verwenden die Originalgrösse der Leinwand. Bilder werden als PNG kopiert.',
		format: 'Dateiformat',
		gap: 'Abstand',
		height: 'Höhe',
		invalidSettings:
			'Verwende 128–4096 px für die Abmessungen, 8–256 px für Icons und 0–256 px für Abstände. Ein Icon samt Rändern muss auf die Leinwand passen.',
		loading: 'Icons werden geladen…',
		originalSize: 'Export in Originalgrösse',
		preview: 'Vorschau',
		reset: 'Zurücksetzen',
		shuffleIcons: 'Zufällig sortieren',
		size: 'Icon-Grösse',
		width: 'Breite',
	},
	preview: {
		available: 'verfügbar auf simpleicons.org',
		brand: 'Marke',
		centered: 'Das Icon muss auf (12, 12) zentriert sein.',
		collinear: 'Entferne das überflüssige kollineare Liniensegment.',
		copyScreenshot: 'Kopieren',
		downloadSvg: 'SVG herunterladen',
		exportError:
			'Das Bild konnte nicht exportiert werden. Bitte versuche es erneut.',
		fix: 'Korrigieren',
		iconCount: '{} Markenicons im SVG-Format',
		imageTitle: 'Vorschau für {}',
		invalidFile: 'Lade eine SVG-Datei mit einem Pfad hoch.',
		invalidPath:
			'Gib einen gültigen SVG-Pfad mit einer Grösse ungleich null ein.',
		loadError: 'Icons konnten nicht geladen werden. Bitte versuche es erneut.',
		moreSuggestions: 'Weitere Vorschläge',
		negativeZero: 'Ersetze negative Null durch Null.',
		path: 'Pfad',
		precision: 'Verwende höchstens drei Nachkommastellen.',
		savePreview: 'Speichern',
		show: 'Zeigen',
		size: 'Die längste Seite des Icons muss 24px betragen.',
		uploadSvg: 'SVG hochladen',
	},
	search: {
		noIconsFound: 'Keine Icons gefunden',
		searchByBrand: 'Nach Marke suchen...',
	},
	settings: {
		actual: 'Originalfarben',
		actualTooltip:
			'Zeigt die Originalfarben der Icons an. Einige sind möglicherweise schwer erkennbar.',
		contrast: 'Kontrast',
		contrastTooltip: 'Passt Icon-Farben an, die der Hintergrundfarbe ähneln.',
		language: 'Sprache ändern',
		reset: 'Zurücksetzen',
		themeAuto: 'System Farbschema',
		themeDark: 'Dunkles Farbschema',
		themeLight: 'Helles Farbschema',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} SVG icons für populäre Marken',
		share: 'Teilen',
		yourMastodonInstance: 'Deine Mastodon-Instanz',
	},
	thirdParties: {
		extensions: 'Erweiterungen',
		libraries: 'Bibliotheken',
	},
};

export default translation;
