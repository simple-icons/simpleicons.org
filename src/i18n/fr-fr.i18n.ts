import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'La publicité peut être bloquée ou temporairement indisponible.',
		label: 'Soutenir Simple Icons',
		loading: 'Un petit espace de soutien',
		support:
			'Les publicités contribuent à soutenir Simple Icons. Merci de votre compréhension.',
		unavailable: 'Une publicité apparaîtrait normalement ici',
	},
	catalog: {
		loadError: 'Impossible de charger les icônes. Veuillez réessayer.',
		loading: 'Chargement',
		searchError: 'Impossible de rechercher des icônes. Veuillez réessayer.',
	},
	cdn: {
		autoViewbox: 'Ajuster la viewBox à l’icône',
		brandColor: 'Couleur de la marque',
		build: "Créez l'URL de votre icône",
		buildHint:
			'Personnalisez votre icône et copiez le résultat dans votre projet.',
		color: 'Couleur en mode clair',
		colorDescription:
			'Facultatif. Utilisez une valeur hexadécimale de 3, 4, 6 ou 8 chiffres ou un nom de couleur CSS. Une valeur vide ou non valide restaure la couleur de la marque.',
		colorHint:
			'Saisissez une valeur hexadécimale sans # ou un nom de couleur CSS. Laissez les deux champs vides pour utiliser la couleur de la marque. Entrez _ pour utiliser la couleur de la marque en un seul mode.',
		customExample: 'Noms de couleurs CSS',
		dark: 'Sombre',
		darkColor: 'Couleur en mode sombre',
		darkDescription:
			"Couleur en option pour prefers-color-scheme: dark. Utilisez _ pour la couleur de marque dans l'un ou l'autre mode.",
		defaultExample: 'Couleur de la marque',
		description: "Une icône. Une URL. Prêt à l'emploi.",
		elsewhere: 'Autres usages',
		elsewhereHint:
			"Apportez des icônes de marque dans vos outils quotidiens. Copiez une URL depuis le constructeur ci-dessus, ou commencez par l'un de ces exemples.",
		examples: "Quelques façons de l'utiliser",
		examplesHint: "Choisissez un exemple pour l'essayer dans le constructeur.",
		format: 'Format du code',
		github: 'Voir sur GitHub',
		intrinsicSize: 'Par défaut',
		intro:
			"Utilisez Simple Icons n'importe où avec une URL. Personnalisez les couleurs et la taille pour les thèmes clairs et sombres. Aucune installation n'est nécessaire.",
		invalid:
			"N'utilisez que des lettres et des nombres dans l'identificateur de l'icône. Entrez un entier positif pour la taille ou laissez-le vide.",
		legal:
			"Avant d'utiliser des icônes, veuillez lire la clause de non-responsabilité légale Simple Icons.",
		light: 'Clair',
		loadError:
			"Impossible de charger cette icône. Vérifiez l'identificateur ou essayez à nouveau.",
		loading: "Chargement de l'icône...",
		open: 'Ouvrir SVG',
		openScreenshot: "Ouvrir la capture d'écran pleine grandeur",
		output: 'Utilisez cette icône',
		parameters: "Paramètres d'URL",
		parametersHint: 'Une URL avec des paramètres optionnels.',
		previewHint:
			"Comparez les deux versions. L'URL adapte les couleurs au thème système.",
		readme: 'Documentation complète',
		sameColor: 'Comme en mode clair',
		size: 'Taille (px)',
		sizeDescription:
			'Facultatif. Utilisez ?size=24 pour changer la taille sans changer les proportions. Combinez plusieurs paramètres avec &.',
		sizeExample: 'Ajuster et redimensionner',
		slug: 'Identifiant de l’icône (slug)',
		slugDescription:
			"L'identificateur d'icône, par exemple simpleicons ou github. Cliquez sur le nom d'une icône dans la galerie pour la trouver.",
		slugHint:
			"Recherche par marque ou saisissez l'identificateur d'icône, par exemple simpleicons.",
		terminal: 'Terminal',
		terminalBasic: 'Couleur de la marque · viewBox',
		terminalFit: 'Ajuster la viewBox à l’icône',
		terminalSized: 'Ajuster la viewBox à l’icône · 48 px',
		themeExample: 'Clair / Sombre',
		traffic: {
			dataServed: 'Données transférées',
			period: '30 derniers jours',
			requests: 'Demandes HTTP',
			uniqueVisitors: 'visiteurs uniques',
		},
		usageNavigation: "Choisissez un guide d'utilisation",
		usages: {
			kando: {
				description:
					'Personnalisez la marque et la couleur des icônes dans vos menus radiaux.',
				imageAlt:
					"Le sélectionneur d'icônes Kando utilise Base64 / URL pour afficher une icône GitHub blanche dans un menu radial.",
				link: 'Guide des thèmes d’icônes de Kando',
				steps: [
					"Ouvrez l'éditeur de menus Kando, sélectionnez un élément de menu et ouvrez son sélectionneur d'icônes.",
					"Choisissez Base64 / URL dans la liste déroulante du thème de l'icône.",
					'Collez l’URL du CDN et confirmez. Pour changer la couleur de l’icône GitHub blanche, remplacez white par une valeur hexadécimale ou un nom de couleur CSS.',
				],
				tip: 'Kando comprend des thèmes monochromes et colorés Simple Icons. Utilisez une URL CDN pour définir la couleur vous-même.',
			},
			notion: {
				description:
					"Donnez des pages, des projets et des appels d'offres une icône de marque reconnaissable.",
				imageAlt:
					'Fenêtre de personnalisation de Notion avec une URL Simple Icons CDN dans le champ du lien.',
				link: "Guide de l'icône de page Notion",
				steps: [
					"En haut d'une page Notion, choisissez Ajouter une icône ou cliquez sur l'icône de page existante.",
					"Ouvrez l'onglet téléchargement ou image personnalisée, puis collez une URL d'image CDN dans le champ lien.",
					"Confirmez l'image pour l'utiliser comme icône de page. Pour une image à l'intérieur de la page, tapez /image et utilisez la même URL.",
					"Pour modifier l'icône d'un appel, cliquez sur l'icône et utilisez le même lien d'image.",
				],
				tip: 'Cet exemple utilise prefers-color-scheme. Pour une couleur fixe, utilisez /simpleicons/111 pour une icône sombre ou /simpleicons/eee pour une icône lumineuse.',
			},
			raycast: {
				description:
					'Trouvez une icône et copiez son lien CDN sans quitter votre clavier.',
				imageAlt:
					"L'extension Brand Icons montre une grille de recherche d'icônes de marque dans Raycast.",
				link: "Obtenez l'extension Raycast",
				steps: [
					"Installez l'extension Brand Icons – simpleicons.org depuis la Raycast Store.",
					'Ouvrez Raycast et lancez Search Brand Icons pour trouver une marque.',
					"Ouvrez les actions de l'icône sélectionnée et copiez son lien cdn.simpleicons.org. Collez-le dans votre application ou projet.",
				],
				tip: "L'extension vous permet également de voir et de copier les couleurs source et marque SVG, et d'inspecter les lignes directrices, sources et licences.",
			},
			terminal: {
				description:
					'Affichez les icônes en ligne dans iTerm2 en utilisant son utilitaire imgcat.',
				imageAlt:
					"Trois commandes imgcat affichant l'icône Go avec sa viewBox par défaut, une viewBox adaptée et une taille plus grande.",
				link: 'iTerm2 · imgcat',
				steps: [
					"Utilisez iTerm2 et obtenez le script imgcat lié dans sa documentation officielle d'image en ligne.",
					"Exécutez une des commandes ci-dessous. Chacun récupère un SVG directement depuis le CDN et l'affiche dans le terminal.",
				],
				tip: "Utilisez les guillemets autour de l'URL pour que le shell interprète & comme faisant partie de l'URL. Ces exemples nécessitent imgcat et un terminal qui peut afficher des images.",
			},
		},
		viewboxDescription:
			"Facultatif. Utilisez ?viewbox=auto pour adapter le viewBox à la forme de l'icône au lieu du carré par défaut.",
		viewboxHint: "Supprimer l'espace vide pour une taille visuelle cohérente.",
	},
	controls: {
		cdnSource: 'Code source de Simple Icons CDN',
		iconLibrarySource: 'Code source de la bibliothèque Simple Icons',
		legalDisclaimer: 'Avertissement juridique',
		websiteSource: 'Code source du site web',
	},
	font: {
		about: 'À propos de cet outil',
		aboutTitle: 'Pourquoi donner plus de place à une icône ?',
		align: 'Alignement',
		areaHelp:
			"Unicode réserve trois zones d'utilisation privée pour des caractères personnalisés. Une police décide de l'icône que chaque code affiche.",
		ascent: 'Ascendante',
		auto: 'Largeur automatique',
		aware:
			'J’ai modifié kitty pour mesurer les glyphes de Simple Icons Fit. L’auteur de kitty a soulevé un problème. En SSH, le shell distant ne voit pas ma police locale. Où va-t-il réafficher la version s’il compte une cellule et que kitty en utilise cinq ?',
		awareDemo: 'Démo Ratatui',
		baseline: 'Ligne de base',
		bmp: 'Le plan multilingue de base contient des points de code privé 6400. Utilisez-le pour des applications qui ne prennent en charge que quatre chiffres hexadécimaux.',
		boxGuide:
			"La case indique la largeur et l'alignement de l'icône avant les réglages horizontaux et verticaux.",
		building: 'Construire la police...',
		cap: 'Centre des lettres majuscules',
		capHeight: 'Hauteur des lettres majuscules',
		cell: 'Largeur de la cellule',
		cells: 'cellules',
		codeHelp:
			"Largeur arrondie à la cellule entière la plus proche pour les grilles terminales. Large logos rétrécissent pour s'adapter à 7 cellules par défaut.",
		codeNote:
			"Code utilise des cellules entières. La largeur par défaut est la moitié d'un em. Régler la largeur de la cellule dans les paramètres de police pour correspondre au terminal.",
		compare: 'Comparer',
		conflicts: 'points de code dupliqués',
		content: 'Contenu de la police',
		copy: "Copier le caractère d'icône",
		cover: 'Arrondir à la cellule supérieure',
		custom: 'Départ personnalisé...',
		customHelp:
			"Entrez un démarrage hexadécimal dans une zone. Le dernier code suit le nombre d'icônes. Sélectionnez une police à vérifier pour les conflits.",
		descent: 'Descendante',
		doubleNote:
			'Certains terminaux vous permettent de définir des caractères ambigus à deux cellules.',
		download: 'Télécharger',
		drop: 'Faites glisser un fichier statique TTF ou OTF ici pour combiner des polices. Les fichiers restent sur votre appareil.',
		em: '1 em',
		end: 'Fin',
		estimated: 'Valeur estimée',
		example: 'Exemple dans le contexte',
		experimental: 'Expérimental',
		exportDetails: "Détails de l'exportation",
		file: 'Ouvrir le fichier',
		fileError:
			'Impossible de lire cette police. Essayez un autre fichier TTF ou OTF.',
		fit: "Adapter à l'icône",
		fitHelp:
			"La largeur suit la forme de l'icône. Les grands logos gardent leur hauteur à côté du texte.",
		fitNote:
			"Le terminal peut arrondir des largeurs fractionnées ou couper une partie de l'icône.",
		fontError:
			'Impossible de générer la police. Vérifiez les paramètres de police ou réinitialisez la mise en page.',
		fontFamily: 'Famille de polices',
		format: 'Format',
		free: 'Pas de conflit avec la police de référence.',
		grid: 'Grille',
		guide: 'Référence Unicode',
		guides: 'Lignes directrices',
		halfGrid: 'Grille · ½ em',
		icons: 'icônes',
		iconsOnly: 'Icônes seulement',
		intro:
			"Alignez la police d'icônes avec votre police texte ou combinez les deux polices dans un seul fichier.",
		invalid: 'Vérifiez les paramètres de police surlignés.',
		invalidCells:
			'Saisissez un entier positif ou laissez le champ vide pour une largeur illimitée.',
		invalidRange:
			"Entrez un démarrage hexadécimal qui correspond à toutes les icônes dans une zone d'utilisation privée.",
		keepIcons: 'Utiliser des icônes à la place',
		keepText: 'Conserver les caractères originaux',
		layout: "Mise en page de l'icône",
		learn: 'FAQ à usage privé Unicode',
		license:
			"Vérifiez que la licence de police permet la modification et l'utilisation prévue.",
		line: 'Centre de la ligne',
		lineGap: 'Interligne',
		loading: 'Lire la police...',
		lookupExample: 'Simple Icons Code avec la plage Unicode par défaut',
		lookupTitle: 'Et si le slug suffisait ?',
		lookupVision:
			'Les métadonnées expérimentales SIFM de chaque police exportée associent les slugs aux points de code Unicode. J’aimerais que l’application puisse demander « go » au terminal et obtenir le point de code et la largeur conseillée à partir de la police installée. Plus besoin d’écrire un script shell pour la lire.',
		maxCells: 'Cellules max par icône',
		measurement:
			'Les mesures du monoespace système sont des estimations. Ouvrir un fichier de polices pour des mesures exactes.',
		merged: 'Police fusionnée',
		mergeError:
			"Impossible de fusionner cette police. Essayez une police statique différente ou des icônes d'exportation seulement.",
		mergeWarning:
			'Pour les points de code partagés, le caractère sélectionné prend la priorité. Les autres codes restent inchangés.',
		metadataHelp:
			'Chaque police contient Simple Icons Font Metadata (SIFM), un enregistrement JSON dans la table de méta OpenType. Le champ icônes associe chaque identifiant à son point de code Unicode, même pour les gammes personnalisées.',
		metadataMerge:
			"Si vous conservez le caractère original de la police de référence dans un conflit, l'icône correspondante n'est pas incluse dans la liste.",
		metadataTitle: 'Trouver une icône par son identifiant',
		metrics: 'Métriques de la police',
		monospace: 'Police à chasse fixe du système',
		nearestEm: 'Plus près de 1 em',
		needFont: 'Sélectionnez un TTF statique ou OTF à fusionner.',
		none: 'Pas de polices correspondantes',
		offsetX: 'Dépassement horizontal',
		offsetY: 'Dépassement vertical',
		omitted: 'Omis de cette exportation',
		one: 'Largeur unique (1 cellule)',
		oneCell: '1 cellule',
		origin:
			'Je voulais que le logo Go soit aussi lisible que le numéro de version dans mon invite de commande. Sur deux cellules, il était minuscule. Sur cinq, il était parfait.',
		original: 'Simple Icons',
		originalHelp:
			'Utilisez la valeur de départ actuelle de Simple Icons Font pour la compatibilité avec la même version.',
		planeA:
			'Le plan 15 offre 65 534 autres points de code si une autre police occupe déjà le plan 16.',
		planeB:
			'Le plan 16 contient 65 534 points de code. Nous y cherchons en priorité un bloc libre pour toutes les icônes.',
		preview: 'Aperçu en direct',
		promptExample:
			'Le même caractère Go dans un shell invite, en utilisant deux et cinq colonnes.',
		protocol: 'Documentation OSC 66',
		provided:
			'Il a proposé que la police recommande une largeur. Dès la compilation, l’application peut la lire dans Simple Icons Code, prévoir cinq cellules pour Go et les demander via OSC 66. Cela fonctionne dans kitty sans modification. Peu de terminaux gèrent OSC 66 et la limite est de sept cellules sur une ligne.',
		providedDemo: 'Démo OSC 66',
		purpose:
			'J’ai créé cet outil pour que les terminaux puissent donner à chaque icône toute la place nécessaire. Une fois copiée, elle reste un seul caractère.',
		range: 'Gamme Unicode',
		reference: 'Police de référence',
		regularHelp:
			'Chaque icône prend deux cellules. Utilisez-le pour aligner les icônes dans une liste.',
		releaseHelp:
			"Chaque code est la somme de la valeur de départ et de la position de l'icône dans la liste. L'ajout ou la suppression d'icônes peut modifier les codes suivants. Nous prévoyons d'attribuer des codes permanents aux icônes. D'ici là, utilisez la même version de la police et la liste des icônes.",
		releases: 'Que se passe-t-il lors de la mise à niveau?',
		remapped: 'Utilisez les nouveaux codes de caractères avec cette police.',
		reset: 'Réinitialiser',
		restore: 'Utiliser le système par défaut',
		sample: "Icône de l'échantillon",
		search: 'Recherche des polices installées',
		seven: '7 cellules',
		shareFeedback: 'Partager vos résultats ou vos idées',
		size: "Taille de l'icône",
		start: 'Début (hexadécimal)',
		status: 'Toutes les fonctions de cette page sont expérimentales.',
		storyCredit: 'Une histoire racontée par {}',
		style: 'Variante de police',
		suggest: 'Utiliser le démarrage suggéré',
		system: 'Polices système',
		systemError:
			'Les polices locales ne sont pas disponibles. Ouvrez plutôt un fichier TTF ou OTF.',
		terminalCheck: 'Vérifier la compatibilité avec OSC 66',
		terminalCompatibility: 'Compatibilité des terminaux',
		terminalHelp: 'Utilisation de Code dans un terminal',
		terminalNote:
			"Trouvez l'identificateur d'icône dans SIFM.icons et son glyphe dans cmap. Divisez la largeur en hmtx par SIFM.cellWidth. Pour une seule ligne avec OSC 66, utilisez au plus 7 cellules par icône. Utilisez le même numéro pour la mise en page et le paramètre w.",
		terminalProtocol:
			"Les applications peuvent demander plus de cellules avec OSC 66. Les terminaux kitty et Contour supportent ce protocole. Le terminal foot ne prend en charge que les demandes de largeur. Dans nos tests, Rex (serveur 1.0.1), iTerm2 3.7.11beta2 et Ghostty 1.4.0 ont ignoré la séquence et n'ont pas affiché l'icône.",
		terminalResult:
			'Si B apparaît directement en dessous de 7, la largeur est correcte. Si la deuxième ligne affiche AB, le terminal a ignoré la séquence. Dans ce cas, utilisez une étiquette texte.',
		terminalSupport:
			'Testez la largeur et indiquez votre terminal, sa version et la colonne du B. Vous développez un terminal ou un shell ? Comment feriez-vous cette recherche via SSH ?',
		terminalTest:
			"Exécutez cette commande dans Bash ou Zsh pour réserver cinq cellules pour X. Vous n'avez pas besoin d'une police d'icône.",
		terminalWidths:
			"Le navigateur utilise les largeurs spécifiées dans la police. De nombreux terminaux ne réservent qu'une ou deux cellules par icône. Comparez le logo Go en deux et cinq cellules avec la même taille de police.",
		top: 'Ascendante',
		tryCode: 'Aperçu · Code · 7 cellules',
		tryFit: 'Aperçu · Fit',
		two: 'Double largeur (2 cellules)',
		unitsPerEm: 'Unités par em',
		unlimited: 'Illimité',
		unsupported:
			'La fusion nécessite un TTF statique ou OTF sans glyphes de couleur.',
		useReference: 'Appliquer les paramètres de référence',
		variantExample:
			'Icône Go avec paramètres par défaut et un demi-em par cellule.',
		variantHelp:
			'Chaque variante commence par une règle de largeur différente. Vous pouvez personnaliser les trois.',
		versionNotice:
			"Les mises à jour peuvent modifier l'icône qui affiche un code.",
		warning:
			'Ces codes existent également dans la police de référence. Donner la priorité à Simple Icons pour ces caractères. Les codes originaux restent inchangés.',
		width: 'Largeur',
		widthNote:
			'Les terminaux peuvent toujours traiter chaque icône comme une colonne.',
		x: 'Centre de lettres minuscules',
		xHeight: 'Hauteur des x',
	},
	footer: {
		iconMissing: 'Icône manquante?',
		iconOutdated: 'Icône périmée?',
		line1:
			'Un projet {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} maintenu par le {contributeurs de Simple Icons|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Utilisez {GitHub|https://github.com/simple-icons/simple-icons} pour les demandes, les corrections et les contributions.',
		line3:
			'Aimablement soutenu par vos dons à {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Fait avec ❤️ sur GitHub',
		reportOutdated: 'Signaler une icône périmée',
		submitRequest: 'Soumettre une demande',
	},
	global: {
		clearSearch: 'Effacer la recherche',
		close: 'Fermer',
		preview: 'Aperçu',
		retry: 'Réessayer',
		settings: 'Paramètres',
	},
	header: {
		iconPreviewer: "Générateur d'aperçu",
		openGraphGenerator: 'Générateur OpenGraph',
	},
	magnets: {
		allIcons: 'Toutes les icônes',
		baseBorder: 'Base / contour',
		baseColor: 'Couleur de la base',
		baseThickness: 'Épaisseur de la base',
		bevel: 'Biseautés',
		blackWhite: 'Noir et blanc',
		brandWhite: 'Marque sur blanc',
		building: 'Génération…',
		chooseIcon: 'Choisir une icône',
		circle: 'Cercle',
		circleDesc: 'Base ronde',
		components:
			'La base comporte {} parties distinctes. Élargissez le contour ou choisissez une base carrée ou ronde pour les relier.',
		customize: 'Réglages et export',
		diameter: 'Diamètre',
		exportCredit: 'Export 3MF avec {}',
		exportError: 'Échec de l’export. Réessayez.',
		exporting: 'Export en cours…',
		exportMagnet: 'Exporter l’aimant',
		favorites: 'Icônes à découvrir',
		filled: 'Les espaces fermés sont remplis avec la couleur de la base.',
		format3mf: '3MF · Parties colorables',
		formatPng: 'PNG · Transparent',
		formatStl: 'STL · Modèle fusionné',
		formatSvg: 'SVG · Vectoriel',
		front: 'Face',
		frontHint: 'Vue de face · Conforme aux contours exportés',
		frontLabel: 'Vue de face de l’aimant {}',
		help: 'Mode d’emploi',
		helpBack:
			'Collez une feuille magnétique au dos plat. Le poids est estimé pour du PLA.',
		helpExport:
			'Ouvrez le 3MF comme projet Bambu Studio pour colorer chaque Logo part. Vérifiez l’imprimante avant de découper. Le STL est fusionné et sans couleurs.',
		helpIntro:
			'Choisissez une icône, puis sa forme, ses dimensions et ses couleurs. Par défaut, la base fait 3 mm et le relief 1 mm.',
		helpOutline:
			'Le contour ajoute une bordure de 2,5 mm et remplit les espaces fermés. Les bases carrées et rondes permettent un décalage en millimètres.',
		horizontal: 'Décalage horizontal',
		horizontalHint: 'Négatif : gauche · Positif : droite',
		icon: 'Icône',
		iconColor: 'Couleur de l’icône',
		iconCount: 'Icônes : {}',
		iconScale: 'Échelle de l’icône',
		longestSide: 'Côté le plus long',
		magnetStyle: 'Style d’aimant',
		maintainerCredit:
			'Créé et maintenu avec ♥ par {}, membre de l’équipe Simple Icons.',
		miter: 'Pointus',
		modelError:
			'Impossible de générer le modèle. Ajustez les réglages et réessayez.',
		name: 'Aimants 3D',
		next: 'Page suivante',
		noContours: 'L’icône ne contient aucun contour fermé exploitable.',
		orbit: 'Glisser pour tourner · Défiler pour zoomer',
		outline: 'Contour',
		outlineDesc: 'Suit l’icône',
		outlineHint: 'Par défaut : 2,5 mm.',
		outlineJoin: 'Jonction des angles',
		outlineWidth: 'Largeur du contour',
		overhang:
			'L’icône dépasse de la base. Réduisez son échelle, ajustez sa position ou changez la forme de la base.',
		parts:
			'Base + {} parties d’icône · Attribuez les couleurs dans Bambu Studio',
		pathCredit: 'Découpage des tracés avec {}',
		pngHint: 'Fond transparent · Côté maximal de 2048 px',
		position: 'Position de l’icône',
		positionHint: 'Ajuster le centrage visuel.',
		presets: 'Préréglages',
		previewLabel: 'Aperçu 3D de l’aimant. Glisser pour tourner.',
		previewUnavailable:
			'Aperçu 3D indisponible. Passez à la vue de face. L’export reste possible.',
		previous: 'Page précédente',
		printThickness: 'Épaisseur d’impression',
		radius: 'Rayon des coins',
		ready: '{} prêt',
		recenter: 'Recentrer',
		reliefHeight: 'Hauteur du relief',
		resetOffsets: 'Réinitialiser les décalages',
		resetView: 'Réinitialiser la vue',
		results: 'Résultats',
		round: 'Arrondis',
		searchIcons: 'Rechercher des icônes',
		size: 'Dimensions',
		sizeShape: 'Dimensions et forme',
		square: 'Carré arrondi',
		squareDesc: 'Coins arrondis',
		stlHint: 'Sans couleurs · Importer en millimètres',
		svgHint: 'Taille réelle en millimètres · Contours de la base et de l’icône',
		swap: 'Permuter',
		thickness: 'Épaisseur',
		trySearch: 'Essayez un autre nom de marque',
		value: 'Valeur : {}',
		vertical: 'Décalage vertical',
		verticalHint: 'Négatif : bas · Positif : haut',
		view3d: 'Vue 3D',
		weight: 'Poids estimé',
		whiteBrand: 'Blanc sur couleur de marque',
	},
	modal: {
		aliases: 'Noms alternatifs',
		color: 'Couleur',
		copied: '{} copié dans le presse-papiers',
		copy: 'Copier {}',
		download: 'Télécharger',
		guidelines: 'Directives de marque',
		license: 'Licence',
		source: 'Source',
		sourceAndGuidelines: 'Source et recommandations',
		svgColored: 'SVG coloré',
		svgPath: 'Tracé uniquement',
		svgPlain: 'SVG monochrome',
		title: 'Marque',
	},
	openGraph: {
		apply: 'Appliquer les modifications',
		canvas: 'Paramètres du canevas',
		clipboardUnavailable:
			'Ce navigateur ne permet pas de copier des images. Téléchargez l’image.',
		copied: 'Image copiée dans le presse-papiers',
		copy: 'Copier l’image',
		copyError:
			'Impossible de copier l’image. Vérifiez les autorisations du presse-papiers ou téléchargez-la.',
		description: 'Créez une image à partager avec Simple Icons.',
		download: 'Télécharger {}',
		downloaded: 'Image téléchargée',
		export: 'Exporter l’image',
		exportError: 'Impossible d’exporter l’image. Veuillez réessayer.',
		exportHint:
			'Les téléchargements utilisent la taille d’origine du canevas. Les images sont copiées au format PNG.',
		format: 'Format du fichier',
		gap: 'Espacement',
		height: 'Hauteur',
		invalidSettings:
			'Utilisez des dimensions de 128–4096 px, des icônes de 8–256 px et un espacement de 0–256 px. L’icône et ses marges doivent tenir dans le canevas.',
		loading: 'Chargement des icônes…',
		originalSize: 'Exportation à la taille d’origine',
		preview: 'Aperçu',
		reset: 'Réinitialiser',
		shuffleIcons: 'Trier au hasard',
		size: 'Taille des icônes',
		width: 'Largeur',
	},
	preview: {
		available: 'disponibles sur simpleicons.org',
		brand: 'Marque',
		centered: 'L’icône doit être centrée en (12, 12).',
		collinear: 'Supprimez le segment colinéaire redondant.',
		copyScreenshot: "Copier l'aperçu",
		downloadSvg: 'Télécharger SVG',
		exportError: 'Impossible d’exporter l’image. Veuillez réessayer.',
		fix: 'Corriger',
		iconCount: '{} icônes de marques au format SVG',
		imageTitle: 'Aperçu de {}',
		invalidFile: 'Importez un fichier SVG contenant un tracé.',
		invalidPath: 'Saisissez un tracé SVG valide de taille non nulle.',
		loadError: 'Impossible de charger les icônes. Veuillez réessayer.',
		moreSuggestions: 'Plus de suggestions',
		negativeZero: 'Remplacez le zéro négatif par zéro.',
		path: 'Tracé',
		precision: 'Utilisez au maximum trois décimales.',
		savePreview: "Enregistrer l'aperçu",
		show: 'Afficher',
		size: 'Le côté le plus long de l’icône doit mesurer 24px.',
		uploadSvg: 'Charger SVG',
	},
	search: {
		noIconsFound: 'Aucune icône trouvée',
		searchByBrand: 'Rechercher par marque...',
	},
	settings: {
		actual: 'Couleurs d’origine',
		actualTooltip:
			'Affiche les couleurs d’origine des icônes. Certaines peuvent être difficiles à distinguer.',
		contrast: 'Contraste',
		contrastTooltip:
			'Ajuste les couleurs des icônes trop proches de celle du fond.',
		language: 'Changer de langue',
		reset: 'Réinitialiser',
		themeAuto: 'Thème du système',
		themeDark: 'Thème foncé',
		themeLight: 'Thème clair',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} icônes SVG pour les marques populaires',
		share: 'Partagez ça',
		yourMastodonInstance: 'Votre instance Mastodon',
	},
	thirdParties: {
		extensions: 'Extensions',
		libraries: 'Bibliothèques',
	},
};

export default translation;
