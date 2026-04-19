# Planning Guide

Uma landing page de clínica odontológica sofisticada que combina copywriting persuasivo com 7 estilos visuais distintos que podem ser alternados dinamicamente através de um menu gaveta, demonstrando versatilidade de design e permitindo que o usuário escolha a estética que mais ressoa.

**Experience Qualities**:
1. **Sofisticado** - A interface deve transmitir profissionalismo médico e modernidade tecnológica, inspirando confiança na expertise da clínica.
2. **Transformável** - A capacidade de alternar entre 7 estilos visuais radicalmente diferentes deve ser fluida e imediata, criando momentos de surpresa e encanto.
3. **Acolhedor** - Apesar da sofisticação técnica, o design deve manter uma atmosfera calorosa e humana, especialmente nas seções de atendimento infantil.

**Complexity Level**: Light Application (multiple features with basic state)
A aplicação gerencia estado de tema dinâmico e renderiza múltiplas seções de conteúdo, mas não possui fluxos complexos de navegação ou operações de dados persistentes.

## Essential Features

**Theme Switcher Sidebar**
- Functionality: Menu gaveta flutuante no lado esquerdo que revela 7 opções de estilos visuais
- Purpose: Demonstrar versatilidade de design e permitir personalização da experiência visual
- Trigger: Clique no ícone flutuante de paleta/configuração
- Progression: Usuário vê ícone flutuante → Clica no ícone → Sidebar desliza para dentro → Usuário seleciona um dos 7 estilos → Página transiciona instantaneamente para novo tema → Sidebar fecha automaticamente
- Success criteria: Transição visual suave (<300ms), todos os elementos da página refletem o novo tema, persistência do estado do tema durante a sessão

**Hero Section**
- Functionality: Seção de impacto inicial com título persuasivo, subtítulo e CTA primário
- Purpose: Capturar atenção imediata e comunicar proposta de valor única da clínica
- Trigger: Carregamento da página
- Progression: Carregamento → Animação de entrada do conteúdo → Leitura do título/subtítulo → Fixação no CTA WhatsApp
- Success criteria: Hierarquia visual clara, CTA destacado, adaptação perfeita aos 7 temas

**Services Showcase**
- Functionality: Apresentação de 5 especialidades odontológicas (Ortodontia, Implantodontia, Dentística, Endodontia, Odontopediatria)
- Purpose: Educar sobre serviços disponíveis com copywriting focado em benefícios
- Trigger: Scroll da página
- Progression: Usuário rola → Seções de serviços entram em viewport → Animações sutis de entrada → Leitura de benefícios → Interesse em agendamento
- Success criteria: Layout adapta-se ao estilo visual ativo, ícones relevantes, texto legível em todos os temas

**About Section**
- Functionality: Comunicar credibilidade e diferenciais da clínica
- Purpose: Construir confiança através de autoridade e infraestrutura tecnológica
- Trigger: Scroll até seção final
- Progression: Scroll → Seção entra em view → Leitura de credenciais → Reforço de confiança → Pronto para conversão
- Success criteria: Tom profissional, integração visual com tema ativo

**WhatsApp CTA**
- Functionality: Botão de conversão primário presente em múltiplas seções
- Purpose: Facilitar agendamento direto via WhatsApp
- Trigger: Clique no botão CTA
- Progression: Visualização do CTA → Clique → Abertura do WhatsApp com mensagem pré-preenchida
- Success criteria: Alta visibilidade em todos os temas, fácil identificação, funcionamento em mobile

## Edge Case Handling

- **Transições de Tema Incompletas**: Se usuário alternar temas muito rapidamente, garantir que a última seleção prevaleça sem bugs visuais
- **Viewport Estreito**: Em mobile, sidebar deve ocupar maior porcentagem da tela mas ainda permitir fechamento fácil
- **Sem JavaScript**: Tema padrão (Bento Grid) deve ser aplicado e página permanecer funcional
- **Texto Longo em Cards**: Layout deve acomodar variações de comprimento de texto sem quebrar

## Design Direction

O design deve evocar confiança médica profissional enquanto mantém uma sensação de modernidade tecnológica e acolhimento humano. Cada um dos 7 estilos deve criar uma atmosfera emocional distinta - do minimalismo Apple-like ao calor orgânico - mas todos devem manter a credibilidade médica.

## Color Selection

**Tema 1 - Bento Grid**
- **Primary Color**: oklch(0.55 0.18 220) - Azul médico moderno que comunica confiança e tecnologia
- **Secondary Colors**: oklch(0.95 0.01 220) - Azul muito claro para backgrounds, oklch(0.25 0.12 220) - Azul escuro para contraste
- **Accent Color**: oklch(0.70 0.20 160) - Verde-água vibrante para CTAs e elementos de destaque
- **Foreground/Background Pairings**: 
  - Background branco (oklch(0.99 0 0)): Texto principal oklch(0.25 0.05 220) - Ratio 11.2:1 ✓
  - Primary azul (oklch(0.55 0.18 220)): Texto branco oklch(0.99 0 0) - Ratio 5.8:1 ✓
  - Accent verde (oklch(0.70 0.20 160)): Texto escuro oklch(0.20 0.05 160) - Ratio 9.5:1 ✓

**Tema 2 - Glassmorphism**
- **Primary Color**: oklch(0.65 0.12 280) - Roxo suave translúcido
- **Background**: Gradientes pastéis multi-layer: oklch(0.90 0.08 220) → oklch(0.92 0.06 320)
- **Accent Color**: oklch(0.75 0.15 200) - Ciano brilhante para CTAs

**Tema 3 - Minimalismo Clínico**
- **Primary Color**: oklch(0.30 0.02 220) - Cinza escuro quase preto
- **Background**: oklch(0.99 0 0) - Branco puro dominante
- **Accent Color**: oklch(0.55 0.18 220) - Azul médico sutil apenas para CTAs

**Tema 4 - Neumorfismo**
- **Primary Color**: oklch(0.88 0.02 240) - Cinza-azul claro base
- **Shadows**: Sombras duplas (clara e escura) para criar profundidade 3D
- **Accent Color**: oklch(0.60 0.16 200) - Azul médio para elementos ativos

**Tema 5 - Brutalist Moderno**
- **Primary Color**: oklch(0.15 0 0) - Preto sólido para bordas e tipografia
- **Secondary Colors**: oklch(0.98 0 0) - Branco puro para contraste máximo
- **Accent Color**: oklch(0.65 0.28 30) - Laranja vibrante para CTAs e destaques

**Tema 6 - Corporate Trust**
- **Primary Color**: oklch(0.30 0.10 240) - Azul marinho profissional
- **Secondary Colors**: oklch(0.50 0.08 240) - Azul médio, oklch(0.85 0.02 240) - Azul acinzentado claro
- **Accent Color**: oklch(0.55 0.18 30) - Dourado corporativo para CTAs

**Tema 7 - Organic Wellness**
- **Primary Color**: oklch(0.50 0.10 140) - Verde terra natural
- **Secondary Colors**: oklch(0.75 0.06 80) - Bege caloroso, oklch(0.65 0.08 120) - Verde sálvia
- **Accent Color**: oklch(0.60 0.12 60) - Verde-amarelo vibrante para CTAs

## Font Selection

As fontes devem equilibrar profissionalismo médico com modernidade acessível, alternando entre sans-serif contemporâneas para a maioria dos temas e serif elegante para o tema Corporate Trust.

- **Typographic Hierarchy**:
  - H1 (Hero Title): 48px/tight (mobile: 32px) - Weight 700 - Letter spacing -0.02em
  - H2 (Section Titles): 36px/tight (mobile: 28px) - Weight 600 - Letter spacing -0.01em
  - H3 (Service Titles): 24px/snug (mobile: 20px) - Weight 600
  - Body (Descriptions): 18px/relaxed (mobile: 16px) - Weight 400 - Line height 1.7
  - CTA Buttons: 16px/none - Weight 600 - Letter spacing 0.01em

**Font Families** (via Google Fonts):
- **Temas 1, 2, 3, 4, 5, 7**: "Inter" - Sans-serif moderna e legível, excelente para UI médica
- **Tema 6 (Corporate)**: "Playfair Display" para títulos + "Inter" para corpo - Combinação editorial que transmite autoridade

## Animations

Animações devem ser sutis e propositais, reforçando hierarquia e guiando atenção sem distrair do conteúdo médico sério. Transições de tema devem ser imediatas mas suaves.

- **Theme Transitions**: 200ms ease-in-out em propriedades de cor e border-radius para evitar mudanças abruptas
- **Sidebar Drawer**: 300ms ease-out slide-in da esquerda, backdrop fade simultâneo
- **Scroll Animations**: Fade-up suave (translateY 20px → 0) ao entrar no viewport, stagger de 100ms entre elementos
- **CTA Hover**: Scale 1.02 + brightness increase em 150ms, comunicando interatividade
- **Card Hover**: Elevação de sombra ou border glow dependendo do tema, 200ms

## Component Selection

- **Components**: 
  - **Sheet** (Sidebar drawer para theme switcher) - Modificado com largura customizada e posição left
  - **Button** (CTAs de WhatsApp) - Variantes customizadas por tema, tamanhos lg e xl
  - **Card** (Service cards nos temas apropriados) - Conditional rendering baseado em tema
  - **ScrollArea** (Para sidebar se necessário) - Garantir acessibilidade em viewports baixos
  
- **Customizations**: 
  - Theme configuration object que mapeia cada tema para classes Tailwind específicas
  - Custom service cards que mudam estrutura (não apenas estilo) baseado no tema ativo
  - Floating action button customizado para abrir sidebar
  
- **States**: 
  - Buttons: Hover com scale/glow/brightness, active com slight depression, focus com ring
  - Theme buttons na sidebar: Selected state com background/border/checkmark
  - Mobile: Touch feedback com active states mais pronunciados
  
- **Icon Selection**: 
  - **Palette** (PhosphorIcons) - Theme switcher trigger button
  - **Tooth** - Brand/logo element
  - **WhatsAppLogo** - CTA buttons
  - **Check** - Selected theme indicator
  - Ícones de serviço: Tooth, Smiley, Sparkle, Heart, BabyCarriage (PhosphorIcons)
  
- **Spacing**: 
  - Container: max-w-7xl mx-auto px-6 (mobile: px-4)
  - Section vertical: py-20 (mobile: py-12)
  - Grid gaps: gap-6 (Bento), gap-8 (standard)
  - Card padding: p-8 (mobile: p-6)
  
- **Mobile**: 
  - Hero: Stack vertically, título reduz para 32px, CTA full-width
  - Services: Single column stack em vez de grid
  - Sidebar: Aumenta para w-80 (80% em telas muito pequenas)
  - Theme buttons: Grid de 1 coluna em vez de possível grid
  - Touch targets: Mínimo 44px de altura
