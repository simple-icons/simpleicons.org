import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'Puede estar bloqueado por un bloqueador de anuncios o no estar disponible temporalmente.',
		label: 'Apoya a Simple Icons',
		loading: 'Un pequeño espacio de apoyo',
		support:
			'Los anuncios ayudan a mantener Simple Icons. Gracias por tu comprensión.',
		unavailable: 'Aquí normalmente aparecería un anuncio',
	},
	catalog: {
		loadError: 'No se pudieron cargar los iconos. Inténtalo de nuevo.',
		loading: 'Cargando',
		searchError: 'No se pudo buscar en la lista de iconos. Inténtalo de nuevo.',
	},
	cdn: {
		autoViewbox: 'Ajustar el viewBox al icono',
		brandColor: 'Color de marca',
		build: 'Crear la URL de tu icono',
		buildHint: 'Personalizar su icono y copiar el resultado en su proyecto.',
		color: 'Color en modo claro',
		colorDescription:
			'Opcional. Utilice un valor hexadecimal de 3, 4, 6 o 8 dígitos o un nombre de color CSS. Un valor vacío o inválido restaura el color de la marca.',
		colorHint:
			'Introduzca un valor hexadecimal sin # o un nombre de color CSS. Deje ambos campos vacíos para usar el color de la marca. Introduzca _ para usar el color de la marca en un modo.',
		customExample: 'CSS nombres de color',
		dark: 'Oscuro',
		darkColor: 'Color en modo oscuro',
		darkDescription:
			'Color opcional para prefers-color-scheme: dark. Utilice _ para el color de la marca en cualquier modo.',
		defaultExample: 'Color de marca',
		description: 'Un icono. Una URL. Listo para usar.',
		elsewhere: 'Otros usos',
		elsewhereHint:
			'Traiga iconos de marca en sus herramientas diarias. Copie una URL del constructor anterior, o comience con uno de estos ejemplos.',
		examples: 'Algunas maneras de utilizarlo',
		examplesHint: 'Elija un ejemplo para probarlo en el constructor.',
		format: 'Formato de código',
		github: 'Ver en GitHub',
		intrinsicSize: 'Predeterminado',
		intro:
			'Utilice Simple Icons en cualquier lugar con una URL. Personalizar los colores y el tamaño para temas ligeros y oscuros. No se requiere instalación.',
		invalid:
			'Utilice sólo letras y números en el identificador de iconos. Introduzca un entero positivo para el tamaño o déjelo en blanco.',
		legal:
			'Antes de usar iconos, por favor lea la responsabilidad legal Simple Icons.',
		light: 'Claro',
		loadError:
			'No se puede cargar este icono. Revise el identificador o intente de nuevo.',
		loading: 'Cargando icono...',
		open: 'Abrir SVG',
		openScreenshot: 'Abra pantallas de tamaño completo',
		output: 'Use este icono',
		parameters: 'Parámetros de URL',
		parametersHint: 'Una URL con parámetros opcionales.',
		previewHint:
			'Compare las dos versiones. La URL adapta los colores al tema del sistema.',
		readme: 'Documentación completa',
		sameColor: 'Igual que en modo claro',
		size: 'Tamaño (px)',
		sizeDescription:
			'Opcional. Utilice ?size=24 para cambiar el tamaño sin cambiar las proporciones. Combine varios parámetros con &.',
		sizeExample: 'Ajustar y redimensionar',
		slug: 'Identificador de iconos (slug)',
		slugDescription:
			'El identificador de iconos, por ejemplo simpleicons o github. Haga clic en el nombre de un icono en la galería para encontrarlo.',
		slugHint:
			'Buscar por marca o introducir el identificador del icono, por ejemplo simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Color de marca · viewBox',
		terminalFit: 'Ajustar el viewBox al icono',
		terminalSized: 'Ajustar el viewBox al icono · 48 px',
		themeExample: 'Claro / Oscuro',
		traffic: {
			dataServed: 'Datos transferidos',
			period: 'Últimos 30 días',
			requests: 'Solicitudes de HTTP',
			uniqueVisitors: 'visitantes únicos',
		},
		usageNavigation: 'Elija una guía de uso',
		usages: {
			kando: {
				description:
					'Personalizar la marca y el color de los iconos en sus menús radiales.',
				imageAlt:
					'El ícono de Kando utiliza Base64 / URL para mostrar un icono GitHub blanco en un menú radial.',
				link: 'Guía de tema del icono de Kando',
				steps: [
					'Abra el editor de menús de Kando, seleccione un elemento de menú y abra su selector de iconos.',
					'Elija Base64 / URL de la desplegable tema icono.',
					'Pega la URL del CDN y confirma. Para cambiar el color del icono blanco de GitHub, sustituye white por un valor hexadecimal o un nombre de color CSS.',
				],
				tip: 'Kando incluye temas monocromáticos y de color Simple Icons. Utilice una URL CDN para establecer el color usted mismo.',
			},
			notion: {
				description:
					'Dar páginas, proyectos y callouts un icono de marca reconocible.',
				imageAlt:
					'El diálogo personalizado-icon de Notion con una URL Simple Icons CDN en el campo de enlace de imagen.',
				link: 'Guía de iconos de página de Notion',
				steps: [
					'En la parte superior de una página Notion, elija Añadir icono o haga clic en el icono de la página existente.',
					'Abra la ficha de carga de imagen o imagen personalizada, luego pega una URL de imagen CDN en el campo de enlace.',
					'Confirme la imagen para utilizarla como icono de página. Para una imagen dentro de la página, escriba /image y utilice la misma URL.',
					'Para cambiar el icono de un callout, haga clic en el icono y utilice el mismo enlace de imagen.',
				],
				tip: 'Este ejemplo utiliza prefers-color-scheme. Para un color fijo, utilice /simpleicons/111 para un icono oscuro o /simpleicons/eee para un icono de luz.',
			},
			raycast: {
				description:
					'Encuentra un icono y copia su enlace CDN sin dejar tu teclado.',
				imageAlt:
					'La extensión Brand Icons que muestra una cuadrícula de iconos de marca en Raycast.',
				link: 'Obtener la extensión Raycast',
				steps: [
					'Instala la extensión Brand Icons – simpleicons.org desde el Raycast Store.',
					'Abrir Raycast y ejecutar Search Brand Icons para encontrar una marca.',
					'Abra las acciones del icono seleccionado y copie su enlace cdn.simpleicons.org. Pruébalo en tu app o proyecto.',
				],
				tip: 'La extensión también le permite ver y copiar los colores fuente y marca SVG, e inspeccionar las directrices, fuentes y licencias.',
			},
			terminal: {
				description:
					'Mostrar iconos en línea en iTerm2 utilizando su utilidad imgcat.',
				imageAlt:
					'Tres comandos imgcat que muestran el icono Go con su viewBox predeterminado, un viewBox ajustado, y un tamaño más grande.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Use iTerm2 y consiga el script imgcat enlazado en su documentación oficial de imagen en línea.',
					'Ejecute uno de los comandos a continuación. Cada sembra un SVG directamente desde el CDN y lo muestra en el terminal.',
				],
				tip: 'Use comillas alrededor de la URL para que la shell interprete & como parte de la URL. Estos ejemplos requieren imgcat y un terminal que puede mostrar imágenes.',
			},
		},
		viewboxDescription:
			'Opcional. Utilice ?viewbox=auto para adaptar el viewBox a la forma del icono en lugar de la casilla predeterminada.',
		viewboxHint: 'Retire el espacio vacío para un tamaño visual consistente.',
	},
	controls: {
		cdnSource: 'Código fuente de Simple Icons CDN',
		iconLibrarySource: 'Código fuente de la biblioteca Simple Icons',
		legalDisclaimer: 'Aviso legal',
		websiteSource: 'Código fuente del sitio web',
	},
	font: {
		about: 'Sobre esta herramienta',
		aboutTitle: '¿Por qué dar más espacio a un icono?',
		align: 'Alineación',
		areaHelp:
			'Unicode se reserva tres áreas de uso privado para caracteres personalizados. Una fuente decide qué icono muestra cada código.',
		ascent: 'Ascendente',
		auto: 'Ancho automático',
		aware:
			'Modifiqué kitty para medir cada glifo de Simple Icons Fit. El autor de kitty señaló un problema. Por SSH, el intérprete remoto no ve mi fuente local. Si cuenta una celda y kitty usa cinco, ¿dónde volverá a dibujar la versión?',
		awareDemo: 'Ratatui demo',
		baseline: 'Línea base',
		bmp: 'El plano multilingüe básico contiene puntos de código privado 6400. Úsalo para aplicaciones que solo soportan cuatro dígitos hexadecimales.',
		boxGuide:
			'La caja muestra la anchura y alineación del icono antes de los ajustes horizontales y verticales.',
		building: 'Building font...',
		cap: 'Centro de letras mayúsculas',
		capHeight: 'Altura de las letras mayúsculas',
		cell: 'Ancho de celda',
		cells: 'celdas',
		codeHelp:
			'Redondeas de ancho a la celda entera más cercana para rejillas terminales. Los logos anchos se contraen para encajar 7 celdas por defecto.',
		codeNote:
			'Code usa celdas enteras. El ancho predeterminado es medio em. Ajuste el ancho de la celda en la configuración de la fuente para que coincida con el terminal.',
		compare: 'Compare',
		conflicts: 'duplicar puntos de código',
		content: 'Contenido de la fuente',
		copy: 'Copie el personaje del icono',
		cover: 'Redondear hacia arriba a celdas enteras',
		custom: 'Comienzo personalizado...',
		customHelp:
			'Ingrese un inicio hexadecimal dentro de un área. El último código sigue del recuento de iconos. Seleccione una fuente para comprobar los conflictos.',
		descent: 'Descendente',
		doubleNote:
			'Algunos terminales te permiten establecer caracteres ambiguos en dos celdas.',
		download: 'Descargar',
		drop: 'Arrastre un archivo TTF estático o OTF para combinar fuentes. Los archivos permanecen en su dispositivo.',
		em: '1 em',
		end: 'Final',
		estimated: 'Valor estimado',
		example: 'Ejemplo en el contexto',
		experimental: 'Experimental',
		exportDetails: 'Detalles de la exportación',
		file: 'Archivo abierto',
		fileError: 'No podía leer esta fuente. Prueba otro archivo TTF o OTF.',
		fit: 'Adaptarse al icono',
		fitHelp:
			'La anchura sigue la forma del icono. Los logos anchos mantienen su altura junto con el texto.',
		fitNote:
			'El terminal puede redondear anchos fraccionados o cortar parte del icono.',
		fontError:
			'No podía generar la fuente. Compruebe la configuración de la fuente o restablecer el diseño.',
		fontFamily: 'Familia de fuentes',
		format: 'Formato',
		free: 'No hay conflictos con la fuente de referencia.',
		grid: 'Cuadrícula',
		guide: 'Referencia Unicode',
		guides: 'Directriz',
		halfGrid: 'Cuadrícula · ½ em',
		icons: 'iconos',
		iconsOnly: 'Iconos solamente',
		intro:
			'Alinee la fuente icono con su fuente de texto o combine las dos fuentes en un solo archivo.',
		invalid: 'Compruebe la configuración de la fuente resaltada.',
		invalidCells:
			'Ingrese un entero positivo o deje el campo vacío por ancho ilimitado.',
		invalidRange:
			'Ingrese un inicio hexadecimal que se ajusta a todos los iconos en un área de uso privado.',
		keepIcons: 'Use iconos en su lugar',
		keepText: 'Mantenga caracteres originales',
		layout: 'Diseño de iconos',
		learn: 'Preguntas frecuentes sobre el uso privado Unicode',
		license:
			'Compruebe que la licencia de fuente permite la modificación y su uso deseado.',
		line: 'Centro de la línea',
		lineGap: 'Interlineado',
		loading: 'Leyendo la fuente...',
		lookupExample: 'Simple Icons Code con el rango Unicode predeterminado',
		lookupTitle: '¿Y si bastara con el slug?',
		lookupVision:
			'Los metadatos experimentales SIFM de cada fuente exportada ya asocian cada slug a un punto de código Unicode. Me gustaría que al consultar «go» el terminal devolviera a la aplicación el punto de código y el ancho recomendado de la fuente instalada. Así nadie tendría que escribir un script para leerla.',
		maxCells: 'Células máximas por icono',
		measurement:
			'Las métricas monoespaciales del sistema son estimaciones. Abra un archivo de fuente para métricas exactas.',
		merged: 'Fuente fusionada',
		mergeError:
			'No podía combinar esta fuente. Pruebe una fuente estática diferente o los iconos de exportación solamente.',
		mergeWarning:
			'Para los puntos de código compartidos, el personaje seleccionado tiene prioridad. Otros códigos permanecen inalterados.',
		metadataHelp:
			'Cada fuente contiene Simple Icons Font Metadata (SIFM), un registro JSON en la tabla de meta OpenType. El campo iconos asocia cada identificador con su punto de código Unicode, incluso para rangos personalizados.',
		metadataMerge:
			'Si mantiene el carácter original de la fuente de referencia en un conflicto, el icono correspondiente no está incluido en la lista.',
		metadataTitle: 'Encontrar un icono por su identificador',
		metrics: 'Métricas de fuente',
		monospace: 'Fuente monoespaciada del sistema',
		nearestEm: 'Más cercano a 1 em',
		needFont: 'Seleccione un TTF estático o OTF para combinar.',
		none: 'No hay fuentes que coincidan',
		offsetX: 'offset horizontal',
		offsetY: 'offset vertical',
		omitted: 'Omitido de esta exportación',
		one: 'Ancho único (1 celda)',
		oneCell: '1 celda',
		origin:
			'Quería que el logotipo de Go se leyera tan bien como la versión a su lado en la línea de comandos. En dos celdas era diminuto. En cinco se veía bien.',
		original: 'Simple Icons',
		originalHelp:
			'Utilice el valor de inicio actual de Simple Icons Font para compatibilidad con la misma versión.',
		planeA:
			'El plano 15 ofrece otros 65.534 puntos de código si otra fuente ya utiliza el plano 16.',
		planeB:
			'El plano 16 tiene 65.534 puntos de código. Aquí buscamos primero un bloque libre para todos los iconos.',
		preview: 'Vista previa en vivo',
		promptExample:
			'El mismo personaje Go en un impulso de shell, utilizando dos y cinco columnas.',
		protocol: 'OSC 66 documentación',
		provided:
			'Sugirió que la fuente recomendara un ancho. Al compilarse, la aplicación puede leerlo de Simple Icons Code, reservar cinco celdas para Go y pedirlas mediante OSC 66. Funciona en kitty sin modificar. Pocos terminales admiten OSC 66 y en una sola línea el máximo es de siete celdas.',
		providedDemo: 'OSC 66 demo',
		purpose:
			'Creé esta herramienta para que los terminales puedan dar a cada icono el espacio que necesite y al copiarlo siga siendo un solo carácter.',
		range: 'Gama Unicode',
		reference: 'Fuente de referencia',
		regularHelp:
			'Cada icono toma dos celdas. Úsalo para alinear los iconos en una lista.',
		releaseHelp:
			'Cada código es la suma del valor inicial y la posición del icono en la lista. Agregar o eliminar iconos puede cambiar los códigos posteriores. Planeamos asignar códigos permanentes a los iconos. Hasta entonces, utilice la misma versión de la fuente y la lista de iconos.',
		releases: '¿Qué pasa en la actualización?',
		remapped: 'Utilice los nuevos códigos de caracteres con esta fuente.',
		reset: 'Restablecer',
		restore: 'Uso predeterminado del sistema',
		sample: 'Icono de muestra',
		search: 'Buscar fuentes instaladas',
		seven: '7 celdas',
		shareFeedback: 'Compartir resultados o ideas',
		size: 'Tamaño del icono',
		start: 'Inicio (hexadecimal)',
		status: 'Todas las funciones en esta página son experimentales.',
		storyCredit: 'Historia contada por {}',
		style: 'Variante de fuente',
		suggest: 'Uso propuesto',
		system: 'Fuentes del sistema',
		systemError:
			'Las fuentes locales no están disponibles. Abra un archivo TTF o OTF en su lugar.',
		terminalCheck: 'Comprobar compatibilidad con OSC 66',
		terminalCompatibility: 'Compatibilidad terminal',
		terminalHelp: 'Utilizando Code en una terminal',
		terminalNote:
			'Encuentra el identificador de iconos en SIFM.icons y su glifo en cmap. Divide el ancho en hmtx por SIFM.cellWidth. Para una sola fila con OSC 66, utilice en la mayoría de 7 celdas por icono. Utilice el mismo número para el diseño y el parámetro w.',
		terminalProtocol:
			'Las aplicaciones pueden solicitar más celdas con OSC 66. Los terminales kitty y Contour apoyan este protocolo. El terminal foot solo admite pedidos de ancho. En nuestras pruebas, Rex (servidor 1.0.1), iTerm2 3.7.11beta2 y Ghostty 1.4.0 ignoraron la secuencia y no mostraron el icono.',
		terminalResult:
			'Si B aparece directamente debajo de 7, el ancho es correcto. Si la segunda línea muestra AB, el terminal ignoró la secuencia. En este caso utilice una etiqueta de texto.',
		terminalSupport:
			'Prueba el ancho y dinos qué terminal y versión usas y en qué columna aparece la B. Si desarrollas un terminal o un intérprete de comandos, ¿cómo harías la consulta por SSH?',
		terminalTest:
			'Ejecute este comando en Bash o Zsh para reservar cinco celdas para X. No necesitas una fuente de iconos.',
		terminalWidths:
			'El navegador utiliza los anchos especificados en la fuente. Muchos terminales sólo reservan una o dos celdas por icono. Compare el logo Go en dos y cinco celdas con el mismo tamaño de la fuente.',
		top: 'Ascendente',
		tryCode: 'Vista previa · Code · 7 celdas',
		tryFit: 'Vista previa · Fit',
		two: 'Ancho doble (2 celdas)',
		unitsPerEm: 'Unidades por em',
		unlimited: 'Unlimited',
		unsupported: 'Merging requiere un TTF estático o OTF sin glifos de color.',
		useReference: 'Aplicar métricas de referencia',
		variantExample:
			'icono Go con configuración predeterminada y media em por celda.',
		variantHelp:
			'Cada variante comienza con una regla de ancho diferente. Puedes personalizar los tres.',
		versionNotice:
			'Las actualizaciones pueden cambiar qué icono muestra un código.',
		warning:
			'Estos códigos también existen en la fuente de referencia. Dar prioridad a Simple Icons para estos personajes. Los códigos originales permanecen inalterados.',
		width: 'Width',
		widthNote:
			'Las terminales pueden todavía tratar cada icono como una columna.',
		x: 'Centro de letras minúsculas',
		xHeight: 'x-height',
	},
	footer: {
		iconMissing: '¿Falta un icono?',
		iconOutdated: '¿Icono desactualizado?',
		line1:
			'Un proyecto {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} mantenido por los {contribuidores de Simple Icons|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Usa {GitHub|https://github.com/simple-icons/simple-icons} para solicitudes, correcciones y contribuciones.',
		line3:
			'Amablemente apoyado por tus donaciones en {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Hecho con ❤️ en GitHub',
		reportOutdated: 'Informa de un icono desactualizado',
		submitRequest: 'Envía una petición',
	},
	global: {
		clearSearch: 'Borrar búsqueda',
		close: 'Cerrar',
		preview: 'Vista previa',
		retry: 'Reintentar',
		settings: 'Ajustes',
	},
	header: {
		iconPreviewer: 'Generador de vista previa',
		openGraphGenerator: 'Generador de OpenGraph',
	},
	magnets: {
		allIcons: 'Todos los iconos',
		baseBorder: 'Base / borde',
		baseColor: 'Color de la base',
		baseThickness: 'Grosor de la base',
		bevel: 'Biseladas',
		blackWhite: 'Blanco y negro',
		brandWhite: 'Marca sobre blanco',
		building: 'Generando…',
		chooseIcon: 'Elegir icono',
		circle: 'Círculo',
		circleDesc: 'Base circular',
		components:
			'La base tiene {} piezas separadas. Aumenta el borde o elige una base cuadrada o circular para unirlas.',
		customize: 'Ajustes y exportación',
		diameter: 'Diámetro',
		exportCredit: 'Exportación 3MF con {}',
		exportError: 'No se pudo exportar. Inténtalo de nuevo.',
		exporting: 'Exportando…',
		exportMagnet: 'Exportar imán',
		favorites: 'Iconos destacados',
		filled: 'Los huecos cerrados se rellenan con el color de la base.',
		format3mf: '3MF · Piezas coloreables',
		formatPng: 'PNG · Transparente',
		formatStl: 'STL · Modelo fusionado',
		formatSvg: 'SVG · Vector',
		front: 'Frontal',
		frontHint: 'Vista frontal · Coincide con los contornos exportados',
		frontLabel: 'Vista frontal del imán {}',
		help: 'Cómo funciona',
		helpBack:
			'Pega una lámina magnética en el reverso plano. El peso se estima para PLA.',
		helpExport:
			'Abre el 3MF como proyecto de Bambu Studio para colorear cada Logo part. Comprueba la impresora antes de laminar. El STL está fusionado y no tiene colores.',
		helpIntro:
			'Elige un icono y ajusta su forma, tamaño y colores. La base tiene 3 mm y el relieve 1 mm de forma predeterminada.',
		helpOutline:
			'El contorno añade un borde de 2,5 mm y rellena los huecos cerrados. Las bases cuadradas y circulares permiten desplazar el icono en milímetros.',
		horizontal: 'Desplazamiento horizontal',
		horizontalHint: 'Negativo: izquierda · Positivo: derecha',
		icon: 'Icono',
		iconColor: 'Color del icono',
		iconCount: 'Iconos: {}',
		iconScale: 'Escala del icono',
		longestSide: 'Lado más largo',
		magnetStyle: 'Estilo del imán',
		maintainerCredit:
			'Creado y mantenido con ♥ por {}, miembro del equipo de Simple Icons.',
		miter: 'En punta',
		modelError:
			'No se pudo generar el modelo. Ajusta las opciones e inténtalo de nuevo.',
		name: 'Imanes 3D',
		next: 'Página siguiente',
		noContours: 'El icono no tiene contornos cerrados para generar el modelo.',
		orbit: 'Arrastra para girar · Desplázate para ampliar',
		outline: 'Contorno',
		outlineDesc: 'Sigue el icono',
		outlineHint: 'Predeterminado: 2,5 mm.',
		outlineJoin: 'Unión de esquinas',
		outlineWidth: 'Ancho del borde',
		overhang:
			'El icono sobresale de la base. Reduce la escala, ajusta el desplazamiento o cambia la forma de la base.',
		parts: 'Base + {} piezas del icono · Asigna colores en Bambu Studio',
		pathCredit: 'División de trazados con {}',
		pngHint: 'Fondo transparente · Lado mayor de 2048 px',
		position: 'Posición del icono',
		positionHint: 'Ajusta el centro visual.',
		presets: 'Preajustes',
		previewLabel: 'Vista 3D del imán. Arrastra para girar.',
		previewUnavailable:
			'La vista 3D no está disponible. Cambia a la vista frontal. Puedes seguir exportando.',
		previous: 'Página anterior',
		printThickness: 'Grosor de impresión',
		radius: 'Radio de esquina',
		ready: '{} listo',
		recenter: 'Centrar',
		reliefHeight: 'Altura del relieve',
		resetOffsets: 'Restablecer desplazamientos',
		resetView: 'Restablecer vista',
		results: 'Resultados',
		round: 'Redondeadas',
		searchIcons: 'Buscar iconos',
		size: 'Tamaño',
		sizeShape: 'Tamaño y forma',
		square: 'Cuadrado redondeado',
		squareDesc: 'Esquinas suaves',
		stlHint: 'Sin colores · Importar en milímetros',
		svgHint: 'Tamaño real en milímetros · Contornos de base e icono',
		swap: 'Intercambiar',
		thickness: 'Grosor',
		trySearch: 'Prueba otro nombre de marca',
		value: 'Valor de {}',
		vertical: 'Desplazamiento vertical',
		verticalHint: 'Negativo: abajo · Positivo: arriba',
		view3d: 'Vista 3D',
		weight: 'Peso estimado',
		whiteBrand: 'Blanco sobre color de marca',
	},
	modal: {
		aliases: 'Nombres alternativos',
		color: 'Color',
		copied: 'Se ha copiado {} al portapapeles',
		copy: 'Copiar {}',
		download: 'Descargar',
		guidelines: 'Guías de marca',
		license: 'Licencia',
		source: 'Fuente',
		sourceAndGuidelines: 'Fuente y directrices',
		svgColored: 'SVG coloreado',
		svgPath: 'Solo trazado',
		svgPlain: 'SVG monocromo',
		title: 'Marca',
	},
	openGraph: {
		apply: 'Aplicar cambios',
		canvas: 'Configuración del lienzo',
		clipboardUnavailable:
			'Este navegador no permite copiar imágenes. Descarga la imagen.',
		copied: 'Imagen copiada al portapapeles',
		copy: 'Copiar imagen',
		copyError:
			'No se pudo copiar la imagen. Revisa los permisos del portapapeles o descárgala.',
		description: 'Crea una imagen para compartir con Simple Icons.',
		download: 'Descargar {}',
		downloaded: 'Imagen descargada',
		export: 'Exportar imagen',
		exportError: 'No se pudo exportar la imagen. Inténtalo de nuevo.',
		exportHint:
			'Las descargas usan el tamaño original del lienzo. Las imágenes se copian como PNG.',
		format: 'Formato de archivo',
		gap: 'Separación',
		height: 'Altura',
		invalidSettings:
			'Usa dimensiones de 128–4096 px, iconos de 8–256 px y separaciones de 0–256 px. El icono con sus márgenes debe caber en el lienzo.',
		loading: 'Cargando iconos…',
		originalSize: 'Exportación al tamaño original',
		preview: 'Vista previa',
		reset: 'Restablecer',
		shuffleIcons: 'Ordenar aleatoriamente',
		size: 'Tamaño del icono',
		width: 'Anchura',
	},
	preview: {
		available: 'disponibles en simpleicons.org',
		brand: 'Marca',
		centered: 'El icono debe estar centrado en (12, 12).',
		collinear: 'Elimina el segmento colineal redundante.',
		copyScreenshot: 'Copiar vista',
		downloadSvg: 'Descargar SVG',
		exportError: 'No se pudo exportar la imagen. Inténtalo de nuevo.',
		fix: 'Arreglar',
		iconCount: '{} iconos de marcas en SVG',
		imageTitle: 'Vista previa de {}',
		invalidFile: 'Sube un archivo SVG que contenga un trazado.',
		invalidPath:
			'Introduce un trazado SVG válido con un tamaño distinto de cero.',
		loadError: 'No se pudieron cargar los iconos. Inténtalo de nuevo.',
		moreSuggestions: 'Más sugerencias',
		negativeZero: 'Sustituye el cero negativo por cero.',
		path: 'Trazado',
		precision: 'Usa un máximo de tres decimales.',
		savePreview: 'Guardar vista',
		show: 'Mostrar',
		size: 'El lado más largo del icono debe medir 24px.',
		uploadSvg: 'Cargar SVG',
	},
	search: {
		noIconsFound: 'No se encontraron iconos',
		searchByBrand: 'Buscar por marca...',
	},
	settings: {
		actual: 'Colores originales',
		actualTooltip:
			'Muestra los colores originales de los iconos. Algunos pueden ser difíciles de distinguir.',
		contrast: 'Contraste',
		contrastTooltip:
			'Ajusta los colores de los iconos que se parecen al fondo.',
		language: 'Cambiar idioma',
		reset: 'Restablecer',
		themeAuto: 'Tema de color del sistema',
		themeDark: 'Tema oscuro',
		themeLight: 'Tema claro',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} iconos SVG para marcas populares',
		share: 'Comparte esto',
		yourMastodonInstance: 'Tu instancia de Mastodon',
	},
	thirdParties: {
		extensions: 'Extensiones',
		libraries: 'Bibliotecas',
	},
};

export default translation;
