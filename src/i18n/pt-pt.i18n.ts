import type {Internationalization} from '#types';

// Shared labels adapted from simple-icons/simple-icons-website-rs (CC0).
const translation: Internationalization = {
	advertisement: {
		description:
			'O anúncio pode estar bloqueado ou temporariamente indisponível.',
		label: 'Apoiar o Simple Icons',
		loading: 'Um pequeno espaço de apoio',
		support:
			'Os anúncios ajudam a apoiar o Simple Icons. Obrigado pela compreensão.',
		unavailable: 'Normalmente apareceria aqui um anúncio',
	},
	catalog: {
		loadError: 'Não foi possível carregar os ícones. Tente novamente.',
		loading: 'A carregar',
		searchError:
			'Não foi possível pesquisar na lista de ícones. Tente novamente.',
	},
	cdn: {
		autoViewbox: 'Ajustar a viewBox ao ícone',
		brandColor: 'Cor da marca',
		build: 'Criar o URL para o seu ícone',
		buildHint: 'Personalize seu ícone e copie o resultado em seu projeto.',
		color: 'Cor no modo claro',
		colorDescription:
			'Opcional. Use um valor hexadecimal de 3, 4, 6 ou 8 dígitos ou um nome de cor CSS. Um valor vazio ou inválido restaura a cor da marca.',
		colorHint:
			'Digite um valor hexadecimal sem # ou um nome de cor CSS. Deixe ambos os campos vazios para usar a cor da marca. Digite _ para usar a cor da marca em um modo.',
		customExample: 'Nomes de cores CSS',
		dark: 'Escuro',
		darkColor: 'Cor no modo escuro',
		darkDescription:
			'Cor opcional para prefers-color-scheme: dark. Use _ para a cor da marca em qualquer um dos modos.',
		defaultExample: 'Cor da marca',
		description: 'Um ícone. Um URL. Pronto a usar.',
		elsewhere: 'Outras utilizações',
		elsewhereHint:
			'Traga ícones de marca para suas ferramentas diárias. Copie uma URL do construtor acima, ou comece com um desses exemplos.',
		examples: 'Algumas maneiras de usá-lo',
		examplesHint: 'Escolha um exemplo para experimentá-lo no construtor.',
		format: 'Formato do código',
		github: 'Ver no GitHub',
		intrinsicSize: 'Predefinição',
		intro:
			'Use Simple Icons em qualquer lugar com um URL. Personalize as cores e tamanho para temas claros e escuros. Nenhuma instalação é necessária.',
		invalid:
			'Usar apenas letras e números no identificador de ícones. Indique um inteiro positivo para o tamanho ou deixe- o em branco.',
		legal: 'Antes de usar ícones, leia o aviso legal Simple Icons.',
		light: 'Claro',
		loadError:
			'Não foi possível carregar este ícone. Verifique o identificador ou tente novamente.',
		loading: 'A carregar o ícone...',
		open: 'Abrir o SVG',
		openScreenshot: 'Abrir uma imagem de tamanho completo',
		output: 'Usar este ícone',
		parameters: 'Parâmetros de URL',
		parametersHint: 'Uma URL com parâmetros opcionais.',
		previewHint:
			'Compare as duas versões. A URL adapta as cores ao tema do sistema.',
		readme: 'Documentação completa',
		sameColor: 'Igual ao modo claro',
		size: 'Tamanho (px)',
		sizeDescription:
			'Opcional. Use ?size=24 para alterar o tamanho sem alterar as proporções. Combine vários parâmetros com &.',
		sizeExample: 'Ajustar e redimensionar',
		slug: 'Identificador de ícones (slug)',
		slugDescription:
			'O identificador do ícone, por exemplo simpleicons ou github. Clique no nome de um ícone na galeria para encontrá-lo.',
		slugHint:
			'Procure por marca ou digite o identificador de ícone, por exemplo simpleicons.',
		terminal: 'Terminal',
		terminalBasic: 'Cor da marca · viewBox',
		terminalFit: 'Ajustar a viewBox ao ícone',
		terminalSized: 'Ajustar a viewBox ao ícone · 48 px',
		themeExample: 'Claro / Escuro',
		traffic: {
			dataServed: 'Dados transferidos',
			period: 'Últimos 30 dias',
			requests: 'Pedidos HTTP',
			uniqueVisitors: 'visitantes únicos',
		},
		usageNavigation: 'Escolha um guia de uso',
		usages: {
			kando: {
				description:
					'Personalize a marca e cor dos ícones em seus menus radiais.',
				imageAlt:
					'O seletor de ícones do Kando usando o Base64 / URL para exibir um ícone branco do GitHub em um menu radial.',
				link: 'Guia de temas de ícones do Kando',
				steps: [
					'Abra o editor de menus do Kando, selecione um item de menu e abra o seletor de ícones.',
					'Escolha Base64 / URL no menu suspenso do ícone-tema.',
					'Cole o URL do CDN e confirme. Para alterar a cor do ícone branco do GitHub, substitua white por um valor hexadecimal ou um nome de cor CSS.',
				],
				tip: 'Kando inclui temas monocromáticos e coloridos Simple Icons. Use um URL CDN para definir a cor você mesmo.',
			},
			notion: {
				description:
					'Dê páginas, projetos e chamadas um ícone de marca reconhecível.',
				imageAlt:
					'O diálogo de ícone personalizado do Notion com um URL Simple Icons CDN no campo de link de imagem.',
				link: 'Guia de ícones da página do Notion',
				steps: [
					'No topo de uma página Notion, escolha Adicionar ícone ou clique no ícone de página existente.',
					'Abra o upload de imagem ou guia de imagem personalizada, em seguida, cole uma URL de imagem CDN no campo de link.',
					'Confirme a imagem para usá- la como o ícone da página. Para uma imagem dentro da página, digite /image e use o mesmo URL.',
					'Para alterar o ícone de uma chamada, clique no ícone e use o mesmo link de imagem.',
				],
				tip: 'Este exemplo usa prefers-color-scheme. Para uma cor fixa, use /simpleicons/111 para um ícone escuro ou /simpleicons/eee para um ícone claro.',
			},
			raycast: {
				description:
					'Encontre um ícone e copie o seu link CDN sem sair do teclado.',
				imageAlt:
					'A extensão Brand Icons mostrando uma grade pesquisável de ícones de marca em Raycast.',
				link: 'Obter a extensão Raycast',
				steps: [
					'Instale a extensão Brand Icons – simpleicons.org do Raycast Store.',
					'Abra o Raycast e execute o Search Brand Icons para encontrar uma marca.',
					'Abra as ações do ícone selecionado e copie seu link cdn.simpleicons.org. Colar em seu aplicativo ou projeto.',
				],
				tip: 'A extensão também permite visualizar e copiar cores de fonte e marca SVG, e inspecionar diretrizes, fontes e licenças.',
			},
			terminal: {
				description:
					'Exibir ícones em linha no iTerm2 usando seu utilitário imgcat.',
				imageAlt:
					'Três comandos imgcat exibindo o ícone Go com seu viewBox padrão, um viewBox ajustado e um tamanho maior.',
				link: 'iTerm2 · imgcat',
				steps: [
					'Use o iTerm2 e obtenha o script imgcat vinculado em sua documentação oficial em linha-imagem.',
					'Execute um dos comandos abaixo. Cada um obtém um SVG diretamente do CDN e o exibe no terminal.',
				],
				tip: 'Use aspas em torno do URL para que o shell interprete & como parte do URL. Estes exemplos requerem imgcat e um terminal que pode exibir imagens.',
			},
		},
		viewboxDescription:
			'Opcional. Use ?viewbox=auto para adaptar o viewBox à forma do ícone em vez do quadrado padrão.',
		viewboxHint: 'Remover espaço vazio para um tamanho visual consistente.',
	},
	controls: {
		cdnSource: 'Código-fonte do Simple Icons CDN',
		iconLibrarySource: 'Código-fonte da biblioteca Simple Icons',
		legalDisclaimer: 'Aviso legal',
		websiteSource: 'Código-fonte do site',
	},
	font: {
		about: 'Sobre esta ferramenta',
		aboutTitle: 'Porquê dar mais espaço a um ícone?',
		align: 'Alinhamento',
		areaHelp:
			'Unicode reserva três áreas de uso privado para caracteres personalizados. Uma fonte decide qual ícone cada código é exibido.',
		ascent: 'Ascendente',
		auto: 'Largura automática',
		aware:
			'Modifiquei o kitty para medir os glifos de Simple Icons Fit. O autor do kitty chamou a atenção para um problema. Por SSH, a shell remota não vê o meu tipo de letra local. Se contar uma célula e o kitty usar cinco, onde volta a desenhar a versão?',
		awareDemo: 'Demonstração Ratatui',
		baseline: 'Linha de base',
		bmp: 'O plano básico multilingue contém pontos de código privado 6400. Use-o para aplicações que suportam apenas quatro dígitos hexadecimais.',
		boxGuide:
			'A caixa mostra a largura e alinhamento do ícone antes dos ajustes horizontais e verticais.',
		building: 'A criar o tipo de letra...',
		cap: 'Centro de letras maiúsculas',
		capHeight: 'Altura das letras maiúsculas',
		cell: 'Largura da célula',
		cells: 'células',
		codeHelp:
			'Largura das balas para a célula inteira mais próxima para grades terminais. Logótipos largos encolhem para caber 7 células por padrão.',
		codeNote:
			'Code usa células inteiras. A largura padrão é de meio em. Ajuste a largura da célula na configuração do tipo de letra para corresponder ao terminal.',
		compare: 'Comparar',
		conflicts: 'pontos de código duplicados',
		content: 'Conteúdo da fonte',
		copy: 'Copiar o caractere do ícone',
		cover: 'Arredondamento até células inteiras',
		custom: 'Início personalizado...',
		customHelp:
			'Digite um início hexadecimal dentro de uma área. O último código vem da contagem de ícones. Seleccione uma fonte para verificar os conflitos.',
		descent: 'Descendente',
		doubleNote:
			'Alguns terminais permitem que você defina caracteres ambíguos em duas células.',
		download: 'Transferir',
		drop: 'Arraste aqui um ficheiro TTF ou OTF estático para combinar fontes. Os arquivos permanecem no seu dispositivo.',
		em: '1 em',
		end: 'Fim',
		estimated: 'Valor estimado',
		example: 'Exemplo em contexto',
		experimental: 'Experimental',
		exportDetails: 'Detalhes da exportação',
		file: 'Abrir arquivo',
		fileError:
			'Não foi possível ler esta fonte. Tente outro arquivo TTF ou OTF.',
		fit: 'Adaptar ao ícone',
		fitHelp:
			'A largura segue a forma do ícone. Os logotipos largos mantêm sua altura ao lado do texto.',
		fitNote:
			'O terminal pode arredondar larguras fracionárias ou cortar parte do ícone.',
		fontError:
			'Não foi possível gerar o tipo de letra. Verifique a configuração da fonte ou redefina o layout.',
		fontFamily: 'Família de fontes',
		format: 'Formato',
		free: 'Sem conflitos com o tipo de letra de referência.',
		grid: 'Grelha',
		guide: 'Referência do Unicode',
		guides: 'Linhas de orientação',
		halfGrid: 'Grelha · ½ em',
		icons: 'ícones',
		iconsOnly: 'Apenas ícones',
		intro:
			'Alinhar o tipo de letra do ícone com o seu tipo de texto ou combinar os dois tipos de letra num único ficheiro.',
		invalid: 'Verifique as configurações de fonte destacadas.',
		invalidCells:
			'Digite um inteiro positivo ou deixe o campo vazio para largura ilimitada.',
		invalidRange:
			'Digite um início hexadecimal que se encaixa em todos os ícones em uma área de uso privado.',
		keepIcons: 'Usar ícones em vez disso',
		keepText: 'Manter os caracteres originais',
		layout: 'Disposição do ícone',
		learn: 'FAQ de uso privado Unicode',
		license:
			'Verifique se a licença de fonte permite a modificação e o seu uso pretendido.',
		line: 'Centro da linha',
		lineGap: 'Entrelinha',
		loading: 'A ler o tipo de letra...',
		lookupExample: 'Simple Icons Code com o intervalo Unicode predefinido',
		lookupTitle: 'E se bastasse o slug?',
		lookupVision:
			'Os metadados experimentais SIFM de cada ficheiro exportado já associam cada slug a um ponto de código Unicode. Gostaria que, ao pedir «go» ao terminal, a aplicação recebesse o ponto de código e a largura recomendada pelo tipo de letra instalado. Assim, ninguém teria de escrever um script de shell para o ler.',
		maxCells: 'Células máximas por ícone',
		measurement:
			'métricas monoespaciais do sistema são estimativas. Abra um arquivo de fonte para as métricas exatas.',
		merged: 'Tipo de letra fundido',
		mergeError:
			'Não foi possível mesclar esta fonte. Tente um tipo de letra estático diferente ou exporte apenas ícones.',
		mergeWarning:
			'Para pontos de código compartilhado, o caractere selecionado tem prioridade. Outros códigos permanecem inalterados.',
		metadataHelp:
			'Cada fonte contém Simple Icons Font Metadata (SIFM), um registro JSON na meta tabela OpenType. O campo ícones associa cada identificador com seu ponto de código Unicode, mesmo para intervalos personalizados.',
		metadataMerge:
			'Se mantiver o carácter original da fonte de referência num conflito, o ícone correspondente não está incluído na lista.',
		metadataTitle: 'Procurar um ícone pelo seu identificador',
		metrics: 'Métricas do tipo de letra',
		monospace: 'Tipo de letra monoespaçado do sistema',
		nearestEm: 'Mais próximo de 1 em',
		needFont: 'Selecione um TTF estático ou OTF para mesclar.',
		none: 'Sem fontes correspondentes',
		offsetX: 'Deslocamento horizontal',
		offsetY: 'Deslocamento vertical',
		omitted: 'Omitido a partir desta exportação',
		one: 'Largura única (1 célula)',
		oneCell: '1 célula',
		origin:
			'Queria que o logótipo do Go na linha de comandos fosse tão legível como a versão ao lado. Em duas células ficava minúsculo. Cinco eram o ideal.',
		original: 'Simple Icons',
		originalHelp:
			'Use o valor inicial atual do Simple Icons Font para compatibilidade com a mesma versão.',
		planeA:
			'O plano 15 oferece mais 65 534 pontos de código se o plano 16 já estiver ocupado.',
		planeB:
			'O plano 16 tem 65 534 pontos de código. Procuramos aqui primeiro um bloco livre para todos os ícones.',
		preview: 'Pré-visualização em tempo real',
		promptExample:
			'O mesmo caracter Go em um prompt shell, usando duas e cinco colunas.',
		protocol: 'Documentação OSC 66',
		provided:
			'Sugeriu que o tipo de letra recomendasse uma largura. Ao compilar a aplicação, é possível ler esse valor de Simple Icons Code, reservar cinco células para Go e pedi-las com OSC 66. Funciona no kitty sem alterações. Poucos terminais suportam OSC 66 e o limite numa linha é de sete células.',
		providedDemo: 'Demonstração OSC 66',
		purpose:
			'Criei esta ferramenta para ajudar os terminais a dar a cada ícone o espaço necessário, mantendo um só caráter ao copiá-lo.',
		range: 'Faixa Unicode',
		reference: 'Tipo de letra de referência',
		regularHelp:
			'Cada ícone leva duas células. Use- o para alinhar ícones em uma lista.',
		releaseHelp:
			'Cada código é a soma do valor inicial e a posição do ícone na lista. Adicionar ou remover ícones pode alterar os códigos subsequentes. Planejamos atribuir códigos permanentes aos ícones. Até lá, use a mesma versão da fonte e da lista de ícones.',
		releases: 'O que acontece na atualização?',
		remapped: 'Use os novos códigos de caracteres com esta fonte.',
		reset: 'Reiniciar',
		restore: 'Usar o sistema por omissão',
		sample: 'Ícone da amostra',
		search: 'Procurar fontes instaladas',
		seven: '7 células',
		shareFeedback: 'Partilhar resultados ou ideias',
		size: 'Tamanho do ícone',
		start: 'Início (hexadecimal)',
		status: 'Todas as funções nesta página são experimentais.',
		storyCredit: 'História contada por {}',
		style: 'Variante do tipo de letra',
		suggest: 'Usar o início sugerido',
		system: 'Fontes do sistema',
		systemError:
			'As fontes locais não estão disponíveis. Abra um arquivo TTF ou OTF em vez disso.',
		terminalCheck: 'Verificar compatibilidade com OSC 66',
		terminalCompatibility: 'Compatibilidade com o terminal',
		terminalHelp: 'Usar o Code num terminal',
		terminalNote:
			'Encontre o identificador de ícone em SIFM.icons e seu glifo em cmap. Divida a largura em hmtx por SIFM.cellWidth. Para uma única linha com OSC 66, use no máximo 7 células por ícone. Use o mesmo número para o layout e o parâmetro w.',
		terminalProtocol:
			'Aplicações podem solicitar mais células com OSC 66. Os terminais kitty e Contour suportam este protocolo. O terminal foot só suporta pedidos de largura. Em nossos testes, Rex (server 1.0.1), iTerm2 3.7.11beta2 e Ghostty 1.4.0 ignoraram a sequência e não exibiram o ícone.',
		terminalResult:
			'Se B aparecer diretamente abaixo de 7, a largura está correta. Se a segunda linha exibe AB, o terminal ignorou a sequência. Neste caso, use um rótulo de texto.',
		terminalSupport:
			'Teste a largura e indique o terminal, a versão e a coluna em que aparece o B. Se desenvolve um terminal ou uma shell, como faria a consulta por SSH?',
		terminalTest:
			'Execute este comando em Bash ou Zsh para reservar cinco células para X. Você não precisa de uma fonte de ícones.',
		terminalWidths:
			'O navegador usa as larguras indicadas na fonte. Muitos terminais reservam apenas uma ou duas células por ícone. Compare o logotipo Go em duas e cinco células com o mesmo tamanho de fonte.',
		top: 'Ascendente',
		tryCode: 'Antevisão · Code · 7 células',
		tryFit: 'Antevisão · Fit',
		two: 'Largura dupla (2 células)',
		unitsPerEm: 'Unidades por em',
		unlimited: 'Ilimitado',
		unsupported: 'A fusão requer um TTF estático ou OTF sem glifos de cor.',
		useReference: 'Aplicar métricas de referência',
		variantExample: 'Ícone Go com configurações padrão e meia em por célula.',
		variantHelp:
			'Cada variante começa com uma regra de largura diferente. Você pode personalizar os três.',
		versionNotice: 'Atualizações podem alterar o ícone que um código exibe.',
		warning:
			'Esses códigos também existem na fonte de referência. Dê prioridade ao Simple Icons para estes caracteres. Os códigos originais permanecem inalterados.',
		width: 'Largura',
		widthNote: 'Terminais ainda podem tratar cada ícone como uma coluna.',
		x: 'Centro de letras minúsculas',
		xHeight: 'altura de x',
	},
	footer: {
		iconMissing: 'Ícone ausente?',
		iconOutdated: 'Ícone desatualizado?',
		line1:
			'Um projeto {CC0|https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md} mantido pelo {contribuidores do Simple Icons|https://github.com/simple-icons/simple-icons/graphs/contributors}.',
		line2:
			'Use {GitHub|https://github.com/simple-icons/simple-icons} para solicitações, correções e contribuições.',
		line3:
			'Gentilmente apoiado por suas doações em {Open Collective|https://opencollective.com/simple-icons}.',
		madeWithLove: 'Feito com ❤️ no GitHub',
		reportOutdated: 'Ícone de relatório desatualizado',
		submitRequest: 'Envie uma solicitação',
	},
	global: {
		clearSearch: 'Limpar pesquisa',
		close: 'Fechar',
		preview: 'Antevisão',
		retry: 'Tentar novamente',
		settings: 'Definições',
	},
	header: {
		iconPreviewer: 'Gerador de visualização',
		openGraphGenerator: 'Gerador de OpenGraph',
	},
	magnets: {
		allIcons: 'Todos os ícones',
		baseBorder: 'Base / contorno',
		baseColor: 'Cor da base',
		baseThickness: 'Espessura da base',
		bevel: 'Biselados',
		blackWhite: 'Preto e branco',
		brandWhite: 'Marca sobre branco',
		building: 'A gerar…',
		chooseIcon: 'Escolher ícone',
		circle: 'Círculo',
		circleDesc: 'Base circular',
		components:
			'A base tem {} partes separadas. Aumente o contorno ou escolha uma base quadrada ou circular para as unir.',
		customize: 'Ajustar e exportar',
		diameter: 'Diâmetro',
		exportCredit: 'Exportação 3MF com {}',
		exportError: 'Falha ao exportar. Tente novamente.',
		exporting: 'A exportar…',
		exportMagnet: 'Exportar íman',
		favorites: 'Ícones em destaque',
		filled: 'Os espaços fechados são preenchidos com a cor da base.',
		format3mf: '3MF · Partes coloríveis',
		formatPng: 'PNG · Transparente',
		formatStl: 'STL · Modelo fundido',
		formatSvg: 'SVG · Vetor',
		front: 'Frente',
		frontHint: 'Vista frontal · Corresponde aos contornos exportados',
		frontLabel: 'Vista frontal do íman {}',
		help: 'Como funciona',
		helpBack:
			'Cole uma folha magnética no verso plano. O peso é estimado para PLA.',
		helpExport:
			'Abra o 3MF como projeto no Bambu Studio para colorir cada Logo part. Confirme a impressora antes de fatiar. O STL é fundido e não contém cores.',
		helpIntro:
			'Escolha um ícone e ajuste a forma, o tamanho e as cores. A base tem 3 mm e o relevo 1 mm por predefinição.',
		helpOutline:
			'O contorno acrescenta uma margem de 2,5 mm e preenche espaços fechados. As bases quadradas e circulares permitem deslocamentos em milímetros.',
		horizontal: 'Deslocamento horizontal',
		horizontalHint: 'Negativo: esquerda · Positivo: direita',
		icon: 'Ícone',
		iconColor: 'Cor do ícone',
		iconCount: 'Ícones: {}',
		iconScale: 'Escala do ícone',
		longestSide: 'Lado maior',
		magnetStyle: 'Estilo do íman',
		maintainerCredit:
			'Criado e mantido com ♥ por {}, membro da equipa Simple Icons.',
		miter: 'Em ponta',
		modelError:
			'Não foi possível gerar o modelo. Ajuste as opções e tente novamente.',
		name: 'Ímanes 3D',
		next: 'Página seguinte',
		noContours: 'O ícone não tem contornos fechados para gerar o modelo.',
		orbit: 'Arrastar para rodar · Deslocar para ampliar',
		outline: 'Contorno',
		outlineDesc: 'Segue o ícone',
		outlineHint: 'Predefinição: 2,5 mm.',
		outlineJoin: 'Junção dos cantos',
		outlineWidth: 'Largura do contorno',
		overhang:
			'O ícone ultrapassa a base. Reduza a escala, ajuste o deslocamento ou altere a forma da base.',
		parts: 'Base + {} partes do ícone · Atribua cores no Bambu Studio',
		pathCredit: 'Divisão de caminhos com {}',
		pngHint: 'Fundo transparente · Lado maior de 2048 px',
		position: 'Posição do ícone',
		positionHint: 'Ajustar o centro visual.',
		presets: 'Predefinições',
		previewLabel: 'Pré-visualização 3D do íman. Arraste para rodar.',
		previewUnavailable:
			'Pré-visualização 3D indisponível. Mude para a vista frontal. Pode continuar a exportar.',
		previous: 'Página anterior',
		printThickness: 'Espessura de impressão',
		radius: 'Raio dos cantos',
		ready: '{} pronto',
		recenter: 'Centrar',
		reliefHeight: 'Altura do relevo',
		resetOffsets: 'Repor deslocamentos',
		resetView: 'Repor vista',
		results: 'Resultados',
		round: 'Arredondados',
		searchIcons: 'Pesquisar ícones',
		size: 'Tamanho',
		sizeShape: 'Tamanho e forma',
		square: 'Quadrado arredondado',
		squareDesc: 'Cantos suaves',
		stlHint: 'Sem cores · Importar em milímetros',
		svgHint: 'Tamanho real em milímetros · Contornos da base e do ícone',
		swap: 'Trocar',
		thickness: 'Espessura',
		trySearch: 'Experimente outro nome de marca',
		value: 'Valor de {}',
		vertical: 'Deslocamento vertical',
		verticalHint: 'Negativo: baixo · Positivo: cima',
		view3d: 'Vista 3D',
		weight: 'Peso estimado',
		whiteBrand: 'Branco sobre cor da marca',
	},
	modal: {
		aliases: 'Nomes alternativos',
		color: 'Cor',
		copied: '{} copiado para a área de transferência',
		copy: 'Copiar {}',
		download: 'Baixar',
		guidelines: 'Guias da marca',
		license: 'Licença',
		source: 'Origem',
		sourceAndGuidelines: 'Origem e diretrizes',
		svgColored: 'SVG colorido',
		svgPath: 'Apenas caminho',
		svgPlain: 'SVG monocromático',
		title: 'Marca',
	},
	openGraph: {
		apply: 'Aplicar alterações',
		canvas: 'Definições da tela',
		clipboardUnavailable:
			'Este navegador não permite copiar imagens. Transfira a imagem.',
		copied: 'Imagem copiada para a área de transferência',
		copy: 'Copiar imagem',
		copyError:
			'Não foi possível copiar a imagem. Verifique as permissões da área de transferência ou transfira a imagem.',
		description: 'Crie uma imagem para partilhar com o Simple Icons.',
		download: 'Baixar {}',
		downloaded: 'Imagem transferida',
		export: 'Exportar imagem',
		exportError: 'Não foi possível exportar a imagem. Tente novamente.',
		exportHint:
			'As transferências usam o tamanho original da tela. As imagens são copiadas como PNG.',
		format: 'Formato do ficheiro',
		gap: 'Espaçamento',
		height: 'Altura',
		invalidSettings:
			'Utilize dimensões de 128–4096 px, ícones de 8–256 px e espaçamentos de 0–256 px. O ícone com as suas margens deve caber na tela.',
		loading: 'A carregar ícones…',
		originalSize: 'Exportação no tamanho original',
		preview: 'Pré-visualização',
		reset: 'Repor',
		shuffleIcons: 'Classificar aleatoriamente',
		size: 'Tamanho dos ícones',
		width: 'Largura',
	},
	preview: {
		available: 'disponíveis em simpleicons.org',
		brand: 'Marca',
		centered: 'O ícone deve estar centrado em (12, 12).',
		collinear: 'Remova o segmento colinear redundante.',
		copyScreenshot: 'Copiar visualização',
		downloadSvg: 'Baixar SVG',
		exportError: 'Não foi possível exportar a imagem. Tente novamente.',
		fix: 'Corrigir',
		iconCount: '{} ícones de marcas em SVG',
		imageTitle: 'Pré-visualização de {}',
		invalidFile: 'Carregue um ficheiro SVG que contenha um caminho.',
		invalidPath:
			'Introduza um caminho SVG válido com tamanho diferente de zero.',
		loadError: 'Não foi possível carregar os ícones. Tente novamente.',
		moreSuggestions: 'Mais sugestões',
		negativeZero: 'Substitua o zero negativo por zero.',
		path: 'Caminho',
		precision: 'Utilize no máximo três casas decimais.',
		savePreview: 'Salvar visualização',
		show: 'Mostrar',
		size: 'O lado mais comprido do ícone deve medir 24px.',
		uploadSvg: 'Carregar SVG',
	},
	search: {
		noIconsFound: 'Não foram encontrados ícones',
		searchByBrand: 'Pesquisar por marca...',
	},
	settings: {
		actual: 'Cores originais',
		actualTooltip:
			'Mostra as cores originais dos ícones. Alguns podem ser difíceis de distinguir.',
		contrast: 'Contraste',
		contrastTooltip:
			'Ajusta as cores dos ícones demasiado próximas da cor de fundo.',
		language: 'Mudar idioma',
		reset: 'Repor',
		themeAuto: 'Esquema de cores do sistema',
		themeDark: 'Esquema de cores escuras',
		themeLight: 'Esquema de cores claras',
		zoom: 'Zoom',
	},
	share: {
		actionIntentText: 'Simple Icons: {} ícones SVG para marcas populares',
		share: 'Compartilhe isso',
		yourMastodonInstance: 'A sua instância Mastodon',
	},
	thirdParties: {
		extensions: 'Extensões',
		libraries: 'Bibliotecas',
	},
};

export default translation;
