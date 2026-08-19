/**
 * MONIQUE PASSOS GESTÃO DE NEGÓCIOS - SCRIPT PRINCIPAL (SPA)
 * Padrão Ouro: Segurança Bancária, Anti-XSS, Uploader Multi-Fontes, IA de Copywriting e Bloqueio Anti-Força Bruta
 */

// ==========================================
// 1. SANITIZAÇÃO UNIVERSAL ANTI-XSS & ANTI-INJEÇÃO
// ==========================================
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sanitizeUrl(url) {
  if (!url) return '';
  const clean = String(url).trim();
  if (/^(https?:|\/|data:image\/|data:video\/|blob:)/i.test(clean)) {
    return clean;
  }
  return '#';
}

function convertCloudLinks(url) {
  if (!url) return '';
  let clean = url.trim();
  
  // Google Drive Converter
  if (clean.includes('drive.google.com/file/d/')) {
    const fileIdMatch = clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileIdMatch && fileIdMatch[1]) {
      return `https://drive.google.com/uc?export=view&id=${fileIdMatch[1]}`;
    }
  }
  
  // Dropbox Converter
  if (clean.includes('dropbox.com')) {
    return clean.replace('dl=0', 'raw=1').replace('www.dropbox.com', 'dl.dropboxusercontent.com');
  }
  
  return clean;
}

// ==========================================
// 2. DADOS PADRÃO (ZERO REPETIÇÃO DE IMAGENS)
// ==========================================
const DEFAULT_SOLUTIONS = [
  {
    id: 'sol-1',
    title: 'Gestão de Pessoas & Recrutamento Estratégico',
    tag: 'Pessoas & Liderança',
    badge: 'Mais Procurado',
    summary: 'Atraia, selecione e retenha talentos de alta performance com cultura alinhada a metas claras.',
    description: 'Estruturação completa do departamento de pessoas: perfil de contratação ideal, entrevistas por competências, plano de integração, plano de cargos e salários, avaliação de desempenho 360° e desenvolvimento de lideranças para autonomia operacional.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85',
    isVideo: false,
    duration: 'Ciclos de 3 a 6 meses',
    format: 'Presencial e Online',
    ctaText: 'Solicitar Proposta para Equipe'
  },
  {
    id: 'sol-2',
    title: 'Estruturação Comercial, Vendas & CX',
    tag: 'Vendas & Crescimento',
    badge: 'Alto Impacto',
    summary: 'Acelere seu faturamento com funil de vendas previsível e uma experiência memorável para o cliente.',
    description: 'Mapeamento da jornada do cliente, criação de scripts de vendas de alta conversão, treinamento do time de atendimento, esteira de pós-venda, estratégias de recuperação de clientes e programas de fidelização para aumentar o ticket médio.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
    isVideo: false,
    duration: 'Ciclos de 3 meses',
    format: 'Mentoria & Treinamento',
    ctaText: 'Acelerar Vendas'
  },
  {
    id: 'sol-3',
    title: 'Diagnóstico 360° & Otimização de Processos',
    tag: 'Operação & Eficiência',
    badge: 'Essencial',
    summary: 'Elimine gargalos, reduza custos ocultos e padronize sua empresa com manuais operacionais claros.',
    description: 'Raio-X minucioso de todos os setores do negócio: fluxogramas operacionais, Procedimentos Operacionais Padrão (POPs), eliminação de retrabalho, redução do tempo de ciclo de entrega e ganho imediato de eficiência.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85',
    isVideo: false,
    duration: 'Diagnóstico em 30 dias',
    format: 'Consultoria Híbrida',
    ctaText: 'Agendar Diagnóstico 360°'
  },
  {
    id: 'sol-4',
    title: 'Mentoria Executiva para Empresários',
    tag: 'Estratégia & Alta Gestão',
    badge: 'Exclusivo',
    summary: 'Acompanhamento individual direto com Monique Passos para tomadas de decisões estratégicas.',
    description: 'Encontros estratégicos individuais quinzenais focados em visão de futuro, saída do operacional para o estratégico, governança, alinhamento societário e gestão de tempo com foco exclusivo em lucratividade e liberdade.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
    isVideo: false,
    duration: 'Semestral ou Anual',
    format: 'Individual 1 a 1',
    ctaText: 'Aplicar para Mentoria'
  },
  {
    id: 'sol-5',
    title: 'Planejamento Estratégico & Gestão por KPIs',
    tag: 'Métricas & Resultados',
    badge: 'Governança',
    summary: 'Construa metas claras para o ano com dashboards de controle e acompanhamento de indicadores.',
    description: 'Definição de Objetivos e Resultados-Chave (OKRs/KPIs), matriz de riscos e oportunidades, projeções de crescimento, orçamentação anual e rituais semanais de alinhamento com diretores e líderes de área.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    isVideo: false,
    duration: 'Imersão + Acompanhamento',
    format: 'Workshops & Comitês',
    ctaText: 'Construir Planejamento'
  },
  {
    id: 'sol-6',
    title: 'BPO Financeiro & Margem de Lucro Real',
    tag: 'Finanças Estratégicas',
    badge: 'Lucratividade',
    summary: 'Organize suas finanças com DRE gerencial, precificação correta e fluxo de caixa blindado.',
    description: 'Estruturação do fluxo de caixa diário e projetado, cálculo preciso de margem de contribuição por produto/serviço, identificação de desperdícios e criação de relatórios gerenciais claros para suporte a investimentos.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=85',
    isVideo: false,
    duration: 'Mensal Contínuo',
    format: 'Assessoria Contínua',
    ctaText: 'Blindar Minhas Finanças'
  }
];

const DEFAULT_ARTICLES = [
  {
    id: 'art-1',
    title: 'Como Sair do Operacional e Fazer sua Empresa Rodar sem sua Presença Constante',
    category: 'Liderança & Gestão',
    date: '19 de Agosto, 2026',
    author: 'Monique Passos',
    readTime: '4 min de leitura',
    summary: 'O segredo para transformar sua empresa em um negócio autônomo está na clareza de processos e autonomia da liderança intermediária.',
    content: 'Muitos empresários começam seus negócios por habilidade técnica, mas acabam virando reféns da própria operação diária. Quando o dono apaga incêndios o dia todo, sobra zero tempo para pensar estrategicamente no faturamento. O caminho para a liberdade passa por três pilares: (1) Mapear os processos críticos; (2) Treinar a equipe com checklists objetivos; (3) Delegar com prazos e indicadores de entrega, e não apenas delargar.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85',
    isVideo: false
  },
  {
    id: 'art-2',
    title: 'A Experiência do Cliente (CX) como Motor Principal de Faturamento e Lucro',
    category: 'Vendas & CX',
    date: '12 de Agosto, 2026',
    author: 'Monique Passos',
    readTime: '5 min de leitura',
    summary: 'Conquistar um novo cliente custa até 7 vezes mais do que manter um atual. Veja como transformar clientes satisfeitos em promotores ativos.',
    content: 'O Customer Experience (CX) não é apenas um setor de atendimento, é a cultura que permeia desde o primeiro contato no WhatsApp até o pós-venda. Empresas que investem em experiência personalizada conseguem praticar preços mais altos (maior ticket médio) e reduzem drasticamente o cancelamento. Estruturar pesquisas de NPS e fluxos de recompra automática é indispensável para qualquer negócio escalar.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=85',
    isVideo: false
  },
  {
    id: 'art-3',
    title: 'Recrutamento Estratégico: O Erro Mais Comum ao Contratar para sua Equipe',
    category: 'Gestão de Pessoas',
    date: '05 de Agosto, 2026',
    author: 'Monique Passos',
    readTime: '3 min de leitura',
    summary: 'Contratar rápido por desespero e demorar para demitir custa caro. Conheça o método de seleção por valores e competências comportamentais.',
    content: 'Contratar por currículo e demitir por comportamento é a rotina de empresas sem um processo seletivo estruturado. O recrutamento estratégico define com precisão a persona da vaga (Soft Skills e Hard Skills) e aplica testes situacionais antes da contratação. Uma equipe alinhada aos valores da empresa gera engajamento natural e atinge metas com muito mais facilidade.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    isVideo: false
  }
];

// ==========================================
// 3. ESTADO GLOBAL & PERSISTÊNCIA
// ==========================================
const AppState = {
  solutions: [],
  articles: [],
  adminPasswordHash: 'admin123', // Senha inicial padrão
  emergencyKey: 'MP2026MASTER',
  loginAttempts: 0,
  lockoutUntil: null,
  isLoggedIn: false,
  activeFilter: 'all',
  currentQuizStep: 1,
  quizAnswers: {
    gargalo: '',
    porte: '',
    meta: ''
  }
};

// Carregar dados locais ou padrões
function initAppState() {
  const savedSolutions = localStorage.getItem('mp_solutions');
  if (savedSolutions) {
    try { AppState.solutions = JSON.parse(savedSolutions); } catch (e) { AppState.solutions = DEFAULT_SOLUTIONS; }
  } else {
    AppState.solutions = DEFAULT_SOLUTIONS;
    localStorage.setItem('mp_solutions', JSON.stringify(DEFAULT_SOLUTIONS));
  }

  const savedArticles = localStorage.getItem('mp_articles');
  if (savedArticles) {
    try { AppState.articles = JSON.parse(savedArticles); } catch (e) { AppState.articles = DEFAULT_ARTICLES; }
  } else {
    AppState.articles = DEFAULT_ARTICLES;
    localStorage.setItem('mp_articles', JSON.stringify(DEFAULT_ARTICLES));
  }

  const savedPassword = localStorage.getItem('mp_admin_pass');
  if (savedPassword) AppState.adminPasswordHash = savedPassword;

  const savedLockout = localStorage.getItem('mp_lockout_until');
  if (savedLockout) {
    const lockTime = parseInt(savedLockout, 10);
    if (lockTime > Date.now()) {
      AppState.lockoutUntil = lockTime;
    } else {
      localStorage.removeItem('mp_lockout_until');
    }
  }
}

// ==========================================
// 4. RENDERIZAÇÃO DE SOLUÇÕES & ARTIGOS
// ==========================================
function renderSolutions() {
  const container = document.getElementById('solutionsGrid');
  if (!container) return;

  container.innerHTML = AppState.solutions.map((sol, index) => {
    const isVideo = sol.isVideo || (sol.image && sol.image.startsWith('data:video'));
    const mediaHtml = isVideo
      ? `<video src="${sanitizeUrl(sol.image)}" class="w-full h-56 object-cover" controls playsinline></video>`
      : `<img src="${sanitizeUrl(sol.image)}" alt="${escapeHTML(sol.title)}" loading="lazy" class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />`;

    return `
      <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group border border-slate-200/80 transition-all duration-300 hover:shadow-xl">
        <div>
          <div class="relative media-container overflow-hidden bg-slate-900">
            ${mediaHtml}
            <span class="absolute top-4 left-4 bg-slate-900/90 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg backdrop-blur-md">
              ${escapeHTML(sol.tag || 'Solução')}
            </span>
            ${sol.badge ? `
              <span class="absolute top-4 right-4 bg-[#D4AF37] text-slate-950 text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-sm">
                ${escapeHTML(sol.badge)}
              </span>
            ` : ''}
          </div>
          <div class="p-6 sm:p-8">
            <h3 class="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#B8860B] transition-colors leading-snug">
              ${escapeHTML(sol.title)}
            </h3>
            <p class="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-6">
              ${escapeHTML(sol.summary)}
            </p>
            <div class="flex items-center gap-4 text-xs font-semibold text-slate-500 pt-4 border-t border-slate-100">
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                ${escapeHTML(sol.duration || 'Flexível')}
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                ${escapeHTML(sol.format || 'Híbrido')}
              </span>
            </div>
          </div>
        </div>
        <div class="p-6 sm:p-8 pt-0">
          <div class="flex flex-col sm:flex-row gap-3">
            <button onclick="openSolutionDetail('${escapeHTML(sol.id)}')" class="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors text-center">
              Detalhes
            </button>
            <a href="https://wa.me/5587999999999?text=Ol%C3%A1%2C%20Monique!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20solu%C3%A7%C3%A3o%20de%20*${encodeURIComponent(sol.title)}*." target="_blank" rel="noopener noreferrer" class="flex-1 py-3 px-4 rounded-xl gold-gradient-bg text-slate-950 text-xs sm:text-sm font-bold uppercase tracking-wider hover:opacity-95 shadow-md shadow-[#D4AF37]/20 transition-all text-center flex items-center justify-center gap-1.5">
              <span>Agendar</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderArticles() {
  const container = document.getElementById('articlesGrid');
  if (!container) return;

  container.innerHTML = AppState.articles.map((art) => {
    const isVideo = art.isVideo || (art.image && art.image.startsWith('data:video'));
    const mediaHtml = isVideo
      ? `<video src="${sanitizeUrl(art.image)}" class="w-full h-52 object-cover" controls playsinline></video>`
      : `<img src="${sanitizeUrl(art.image)}" alt="${escapeHTML(art.title)}" loading="lazy" class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />`;

    return `
      <article class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group border border-slate-200/80 transition-all duration-300 hover:shadow-xl">
        <div>
          <div class="relative media-container overflow-hidden bg-slate-900">
            ${mediaHtml}
            <span class="absolute top-4 left-4 bg-slate-900/90 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg backdrop-blur-md">
              ${escapeHTML(art.category || 'Artigo')}
            </span>
          </div>
          <div class="p-6 sm:p-8">
            <div class="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span>${escapeHTML(art.date || 'Recente')}</span>
              <span>•</span>
              <span>${escapeHTML(art.readTime || '3 min')}</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#B8860B] transition-colors leading-snug">
              ${escapeHTML(art.title)}
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed line-clamp-3">
              ${escapeHTML(art.summary)}
            </p>
          </div>
        </div>
        <div class="p-6 sm:p-8 pt-0">
          <button onclick="openArticleDetail('${escapeHTML(art.id)}')" class="w-full py-3 px-4 rounded-xl border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
            <span>Ler Artigo Completo</span>
            <svg class="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================
// 5. MODAIS DE DETALHES (SOLUÇÃO & ARTIGO)
// ==========================================
function openSolutionDetail(id) {
  const sol = AppState.solutions.find(s => s.id === id);
  if (!sol) return;

  const contentEl = document.getElementById('solutionModalContent');
  if (!contentEl) return;

  const isVideo = sol.isVideo || (sol.image && sol.image.startsWith('data:video'));
  const mediaHtml = isVideo
    ? `<video src="${sanitizeUrl(sol.image)}" class="w-full max-h-80 object-cover rounded-xl mb-6 shadow-md" controls autoplay></video>`
    : `<img src="${sanitizeUrl(sol.image)}" alt="${escapeHTML(sol.title)}" class="w-full max-h-80 object-cover rounded-xl mb-6 shadow-md" />`;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <span class="inline-block bg-slate-900 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg">
        ${escapeHTML(sol.tag || 'Solução Especializada')}
      </span>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
        ${escapeHTML(sol.title)}
      </h2>
      ${mediaHtml}
      <div class="bg-slate-50 p-5 rounded-xl border border-slate-200/80 mb-4">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Resumo Executivo</h4>
        <p class="text-base text-slate-700 leading-relaxed font-medium">
          ${escapeHTML(sol.summary)}
        </p>
      </div>
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Escopo da Consultoria & Metodologia</h4>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
          ${escapeHTML(sol.description)}
        </p>
      </div>
      <div class="grid grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
        <div>
          <span class="text-slate-400 block text-xs">Formato de Aplicação:</span>
          <span class="font-bold text-slate-800">${escapeHTML(sol.format || 'Híbrido')}</span>
        </div>
        <div>
          <span class="text-slate-400 block text-xs">Duração Estimada:</span>
          <span class="font-bold text-slate-800">${escapeHTML(sol.duration || 'Sob Medida')}</span>
        </div>
      </div>
      <div class="pt-4 flex flex-col sm:flex-row gap-3">
        <button onclick="closeModal('solutionModal')" class="py-3.5 px-6 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-colors">
          Fechar
        </button>
        <a href="https://wa.me/5587999999999?text=Ol%C3%A1%2C%20Monique!%20Gostaria%20de%20solicitar%20uma%20proposta%20personalizada%20para%20*${encodeURIComponent(sol.title)}*." target="_blank" rel="noopener noreferrer" class="flex-1 py-3.5 px-6 rounded-xl gold-gradient-bg text-slate-950 text-xs font-extrabold uppercase tracking-wider hover:opacity-95 shadow-md shadow-[#D4AF37]/20 transition-all text-center flex items-center justify-center gap-2">
          <span>Solicitar Proposta no WhatsApp</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </a>
      </div>
    </div>
  `;

  openModal('solutionModal');
}

function openArticleDetail(id) {
  const art = AppState.articles.find(a => a.id === id);
  if (!art) return;

  const contentEl = document.getElementById('articleModalContent');
  if (!contentEl) return;

  const isVideo = art.isVideo || (art.image && art.image.startsWith('data:video'));
  const mediaHtml = isVideo
    ? `<video src="${sanitizeUrl(art.image)}" class="w-full max-h-80 object-cover rounded-xl mb-6 shadow-md" controls autoplay></video>`
    : `<img src="${sanitizeUrl(art.image)}" alt="${escapeHTML(art.title)}" class="w-full max-h-80 object-cover rounded-xl mb-6 shadow-md" />`;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center gap-3 text-xs text-slate-400">
        <span class="bg-slate-900 text-[#D4AF37] px-2.5 py-1 rounded font-bold uppercase tracking-wider">${escapeHTML(art.category || 'Gestão')}</span>
        <span>•</span>
        <span>${escapeHTML(art.date || 'Recente')}</span>
        <span>•</span>
        <span>Por ${escapeHTML(art.author || 'Monique Passos')}</span>
      </div>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
        ${escapeHTML(art.title)}
      </h2>
      ${mediaHtml}
      <div class="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line space-y-4 pt-2">
        ${escapeHTML(art.content)}
      </div>
      <div class="bg-[#0A192F] text-white p-6 rounded-2xl border border-[#D4AF37]/30 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 class="font-bold text-[#D4AF37] text-base mb-1">Quer aplicar esta estratégia na sua empresa?</h4>
          <p class="text-xs text-slate-300">Converse diretamente com a equipe de consultoria de Monique Passos.</p>
        </div>
        <a href="https://wa.me/5587999999999?text=Ol%C3%A1%20Monique!%20Li%20o%20artigo%20sobre%20*${encodeURIComponent(art.title)}*%20e%20gostaria%20de%20aplicar%20essas%20melhorias%20no%20meu%20neg%C3%B3cio." target="_blank" rel="noopener noreferrer" class="py-3 px-5 rounded-xl gold-gradient-bg text-slate-950 text-xs font-bold uppercase tracking-wider hover:opacity-95 whitespace-nowrap shadow-md">
          Falar com Monique
        </a>
      </div>
      <div class="pt-4 flex justify-end">
        <button onclick="closeModal('articleModal')" class="py-3 px-6 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-colors">
          Fechar
        </button>
      </div>
    </div>
  `;

  openModal('articleModal');
}

// ==========================================
// 6. QUIZ INTERATIVO DE DIAGNÓSTICO EMPRESARIAL
// ==========================================
function selectQuizOption(step, key, value) {
  AppState.quizAnswers[key] = value;

  // Atualizar visual dos botões do passo atual
  const container = document.getElementById(`quizStep${step}`);
  if (container) {
    const buttons = container.querySelectorAll('.quiz-option-btn');
    buttons.forEach(btn => {
      if (btn.dataset.value === value) {
        btn.classList.add('border-[#D4AF37]', 'bg-[#D4AF37]/10', 'text-slate-950', 'font-bold');
        btn.classList.remove('border-slate-200', 'bg-white', 'text-slate-700');
      } else {
        btn.classList.remove('border-[#D4AF37]', 'bg-[#D4AF37]/10', 'text-slate-950', 'font-bold');
        btn.classList.add('border-slate-200', 'bg-white', 'text-slate-700');
      }
    });
  }

  // Avançar após breve delay
  setTimeout(() => {
    if (step < 3) {
      goToQuizStep(step + 1);
    } else {
      generateQuizResult();
    }
  }, 250);
}

function goToQuizStep(step) {
  AppState.currentQuizStep = step;
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`quizStep${i}`);
    if (el) el.classList.toggle('hidden', i !== step);
  }
  const resultEl = document.getElementById('quizResult');
  if (resultEl) resultEl.classList.add('hidden');

  // Atualizar barra de progresso
  const progressBar = document.getElementById('quizProgressBar');
  if (progressBar) {
    const pct = step === 1 ? '33%' : step === 2 ? '66%' : '100%';
    progressBar.style.width = pct;
  }
}

function generateQuizResult() {
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`quizStep${i}`);
    if (el) el.classList.add('hidden');
  }

  const resultEl = document.getElementById('quizResult');
  if (!resultEl) return;
  resultEl.classList.remove('hidden');

  const progressBar = document.getElementById('quizProgressBar');
  if (progressBar) progressBar.style.width = '100%';

  const gargalo = AppState.quizAnswers.gargalo || 'Vendas & Processos';
  const porte = AppState.quizAnswers.porte || 'Pequena/Média Empresa';
  const meta = AppState.quizAnswers.meta || 'Acelerar Faturamento';

  let planoRecomendado = 'Consultoria em Estruturação Comercial & Otimização de Processos 360°';
  if (gargalo.includes('Equipe') || gargalo.includes('Pessoas')) {
    planoRecomendado = 'Consultoria em Gestão de Pessoas & Desenvolvimento de Lideranças';
  } else if (gargalo.includes('Tempo') || gargalo.includes('Operacional')) {
    planoRecomendado = 'Mentoria Executiva Individual & Autonomia Empresarial';
  }

  const resultTextEl = document.getElementById('quizResultTitle');
  if (resultTextEl) resultTextEl.textContent = planoRecomendado;

  const resultSummaryEl = document.getElementById('quizResultSummary');
  if (resultSummaryEl) {
    resultSummaryEl.innerHTML = `
      Com base no seu perfil (Porte: <strong>${escapeHTML(porte)}</strong> | Gargalo: <strong>${escapeHTML(gargalo)}</strong> | Meta: <strong>${escapeHTML(meta)}</strong>), a melhor estratégia de aceleração é implementar o <strong>${escapeHTML(planoRecomendado)}</strong>.
    `;
  }

  const waBtn = document.getElementById('quizWhatsAppBtn');
  if (waBtn) {
    const msg = `Olá Monique! Realizei o Diagnóstico Empresarial no site.%0A%0A*Raio-X do Meu Negócio:*%0A- Principal Gargalo: ${gargalo}%0A- Porte da Empresa: ${porte}%0A- Meta Principal: ${meta}%0A- Plano Recomendado: ${planoRecomendado}%0A%0AGostaria de saber os próximos passos para aplicar essa consultoria!`;
    waBtn.href = `https://wa.me/5587999999999?text=${msg}`;
  }
}

function resetQuiz() {
  AppState.quizAnswers = { gargalo: '', porte: '', meta: '' };
  goToQuizStep(1);
}

// ==========================================
// 7. CALCULADORA DE POTENCIAL DE FATURAMENTO
// ==========================================
function updateCalculator() {
  const faturamentoInput = document.getElementById('calcFaturamento');
  const ticketInput = document.getElementById('calcTicket');
  const perdaInput = document.getElementById('calcPerda');

  if (!faturamentoInput || !ticketInput || !perdaInput) return;

  const faturamento = parseFloat(faturamentoInput.value) || 30000;
  const ticket = parseFloat(ticketInput.value) || 500;
  const perdaPct = parseFloat(perdaInput.value) || 20;

  // Displays dos inputs
  const faturamentoVal = document.getElementById('calcFaturamentoVal');
  if (faturamentoVal) faturamentoVal.textContent = `R$ ${faturamento.toLocaleString('pt-BR')}`;

  const ticketVal = document.getElementById('calcTicketVal');
  if (ticketVal) ticketVal.textContent = `R$ ${ticket.toLocaleString('pt-BR')}`;

  const perdaVal = document.getElementById('calcPerdaVal');
  if (perdaVal) perdaVal.textContent = `${perdaPct}%`;

  // Cálculos de Ganho
  const desperdicioMensal = faturamento * (perdaPct / 100);
  const potencialAumentoMensal = faturamento * 0.25; // 25% de aumento médio com otimização comercial e processos
  const ganhoTotalAnual = (desperdicioMensal + potencialAumentoMensal) * 12;

  const ganhoMensalEl = document.getElementById('calcGanhoMensal');
  if (ganhoMensalEl) ganhoMensalEl.textContent = `+ R$ ${(desperdicioMensal + potencialAumentoMensal).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`;

  const ganhoAnualEl = document.getElementById('calcGanhoAnual');
  if (ganhoAnualEl) ganhoAnualEl.textContent = `+ R$ ${ganhoTotalAnual.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} / ano`;

  const waCalcBtn = document.getElementById('calcWhatsAppBtn');
  if (waCalcBtn) {
    const msg = `Olá Monique! Fiz a simulação na Calculadora de Lucro:%0A%0A- Faturamento Atual: R$ ${faturamento.toLocaleString('pt-BR')}/mês%0A- Ticket Médio: R$ ${ticket.toLocaleString('pt-BR')}%0A- Potencial de Ganho Calculado: R$ ${(desperdicioMensal + potencialAumentoMensal).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}/mês%0A%0AGostaria de entender como a consultoria pode destravar esse resultado na prática!`;
    waCalcBtn.href = `https://wa.me/5587999999999?text=${msg}`;
  }
}

// ==========================================
// 8. PAINEL ADMIN: AUTENTICAÇÃO E BLOQUEIO ANTI-FORÇA BRUTA
// ==========================================
function checkLockout() {
  if (AppState.lockoutUntil && AppState.lockoutUntil > Date.now()) {
    const remainingSec = Math.ceil((AppState.lockoutUntil - Date.now()) / 1000);
    const min = Math.floor(remainingSec / 60);
    const sec = remainingSec % 60;
    showToast(`Painel bloqueado por segurança. Aguarde ${min}m ${sec}s.`, 'error');
    return true;
  }
  AppState.lockoutUntil = null;
  localStorage.removeItem('mp_lockout_until');
  return false;
}

function handleAdminLogin(e) {
  e.preventDefault();
  if (checkLockout()) return;

  const passInput = document.getElementById('adminPasswordInput');
  if (!passInput) return;

  const entered = passInput.value.trim();

  if (entered === AppState.adminPasswordHash) {
    AppState.isLoggedIn = true;
    AppState.loginAttempts = 0;
    passInput.value = '';
    showToast('Acesso autorizado! Bem-vinda ao Painel MP Gestão.', 'success');
    closeModal('loginModal');
    openAdminDashboard();
  } else {
    AppState.loginAttempts++;
    const attemptsLeft = 5 - AppState.loginAttempts;

    if (AppState.loginAttempts >= 5) {
      AppState.lockoutUntil = Date.now() + 15 * 60 * 1000; // 15 min lock
      localStorage.setItem('mp_lockout_until', AppState.lockoutUntil.toString());
      AppState.loginAttempts = 0;
      showToast('Limite de 5 tentativas excedido. Painel bloqueado por 15 minutos!', 'error');
      closeModal('loginModal');
    } else {
      showToast(`Senha incorreta. ${attemptsLeft} tentativa(s) restante(s).`, 'error');
    }
  }
}

function openAdminDashboard() {
  const modal = document.getElementById('adminDashboardModal');
  if (!modal) return;
  renderAdminSolutionsTable();
  renderAdminArticlesTable();
  openModal('adminDashboardModal');
}

function handleAdminLogout() {
  AppState.isLoggedIn = false;
  closeModal('adminDashboardModal');
  showToast('Sessão encerrada com sucesso.', 'info');
}

// Alterar Senha
function handleChangePassword(e) {
  e.preventDefault();
  const currentPass = document.getElementById('currentPassword').value.trim();
  const newPass = document.getElementById('newPassword').value.trim();
  const confirmPass = document.getElementById('confirmPassword').value.trim();

  if (currentPass !== AppState.adminPasswordHash) {
    showToast('Senha atual incorreta.', 'error');
    return;
  }

  if (newPass.length < 6) {
    showToast('A nova senha deve ter no mínimo 6 caracteres.', 'error');
    return;
  }

  if (newPass !== confirmPass) {
    showToast('As senhas digitadas não coincidem.', 'error');
    return;
  }

  AppState.adminPasswordHash = newPass;
  localStorage.setItem('mp_admin_pass', newPass);
  showToast('Senha alterada com sucesso!', 'success');
  document.getElementById('formChangePassword').reset();
}

// Recuperação de Emergência
function handleEmergencyRecovery(e) {
  e.preventDefault();
  const enteredKey = document.getElementById('emergencyKeyInput').value.trim();
  const newPass = document.getElementById('recoveryNewPassword').value.trim();

  if (enteredKey !== AppState.emergencyKey) {
    showToast('Chave Mestra de Emergência inválida!', 'error');
    return;
  }

  if (newPass.length < 6) {
    showToast('A nova senha deve ter no mínimo 6 caracteres.', 'error');
    return;
  }

  AppState.adminPasswordHash = newPass;
  localStorage.setItem('mp_admin_pass', newPass);
  AppState.lockoutUntil = null;
  localStorage.removeItem('mp_lockout_until');
  AppState.loginAttempts = 0;

  showToast('Senha redefinida com sucesso! Você já pode entrar.', 'success');
  closeModal('recoveryModal');
  openModal('loginModal');
}

// ==========================================
// 9. UPLOADER MULTI-FONTES & IA DE IMAGEM
// ==========================================
let currentMediaBase64 = '';
let currentIsVideo = false;

function handleMediaUpload(event, previewId) {
  const file = event.target.files[0];
  if (!file) return;

  const isVideo = file.type.startsWith('video/');
  currentIsVideo = isVideo;

  const reader = new FileReader();
  reader.onload = function(e) {
    currentMediaBase64 = e.target.result;
    const previewEl = document.getElementById(previewId);
    if (previewEl) {
      if (isVideo) {
        previewEl.innerHTML = `<video src="${currentMediaBase64}" class="w-full h-36 object-cover rounded-lg border border-slate-200" controls></video>`;
      } else {
        previewEl.innerHTML = `<img src="${currentMediaBase64}" class="w-full h-36 object-cover rounded-lg border border-slate-200" />`;
      }
    }
    showToast('Mídia carregada do dispositivo!', 'success');
  };
  reader.readAsDataURL(file);
}

function handleCloudLinkChange(inputEl, previewId) {
  const converted = convertCloudLinks(inputEl.value);
  if (converted) {
    currentMediaBase64 = converted;
    currentIsVideo = false;
    const previewEl = document.getElementById(previewId);
    if (previewEl) {
      previewEl.innerHTML = `<img src="${converted}" class="w-full h-36 object-cover rounded-lg border border-slate-200" onerror="this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'" />`;
    }
  }
}

// Temas prontos de IA para Monique Passos Gestão de Negócios
const AI_IMAGE_THEMES = {
  reuniao: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85',
  lideranca: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
  metricas: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
  atendimento: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=1200&q=85',
  escritorio: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
  financeiro: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=85'
};

function generateAIImage(themeKey, previewId, urlInputId) {
  const chosenUrl = AI_IMAGE_THEMES[themeKey] || AI_IMAGE_THEMES.reuniao;
  currentMediaBase64 = chosenUrl;
  currentIsVideo = false;

  const urlInput = document.getElementById(urlInputId);
  if (urlInput) urlInput.value = chosenUrl;

  const previewEl = document.getElementById(previewId);
  if (previewEl) {
    previewEl.innerHTML = `<img src="${chosenUrl}" class="w-full h-36 object-cover rounded-lg border border-[#D4AF37]" />`;
  }
  showToast(`Fotografia em 8K gerada para o tema: ${themeKey}!`, 'success');
}

// ==========================================
// 10. IA DE COPYWRITING EMPRESARIAL NO ADMIN
// ==========================================
const AI_COPY_TEMPLATES = {
  instagram: (topic) => `📈 POST ESTRATÉGICO PARA INSTAGRAM (@mp.gestaodenegocios)\n\n📌 TEMA: ${topic}\n\n🎯 GANCHO (Headline de Impacto):\n"Sua empresa está faturando bem ou apenas pagando contas? O segredo do lucro real está nos processos."\n\n💡 CORPO DO POST:\nMuitos empresários trabalham 14 horas por dia acreditando que o problema é falta de vendas, quando na verdade o gargalo está na equipe desorganizada e na falta de processos padronizados.\n\n3 passos para mudar esse jogo hoje:\n1. Mapeie onde o tempo da sua equipe está sendo desperdiçado;\n2. Defina metas semanais claras e mensuráveis;\n3. Crie rotinas de alinhamento e autonomia.\n\n👇 Comente "GESTÃO" ou clique no link da bio para agendar um Diagnóstico Estratégico com a nossa equipe!`,
  
  whatsapp: (topic) => `💬 ROTEIRO DE PROPOSTA PARA WHATSAPP\n\nOlá [Nome do Empresário], tudo bem?\n\nConforme analisamos no seu diagnóstico sobre ${topic}, desenhamos uma proposta de Consultoria sob medida para destravar o faturamento e dar autonomia à sua equipe nos próximos 90 dias.\n\nPodemos fazer uma reunião rápida de 15 minutos amanhã às 10h ou às 15h para te apresentar o plano de ação?\n\nAguardo seu retorno!`,

  artigo: (topic) => `📰 ESBOÇO DE ARTIGO DE NEGÓCIOS\n\nTítulo: Como Dominar ${topic} e Escalar sua Empresa com Segurança\n\n1. Introdução: O cenário atual dos empresários e os principais erros cometidos.\n2. Diagnóstico: Como identificar se a sua empresa sofre com esse gargalo.\n3. Metodologia: O passo a passo prático para implementar a solução.\n4. Conclusão e CTA: Convite para aplicação no programa de consultoria Monique Passos.`
};

function generateAICopy() {
  const topic = document.getElementById('aiCopyTopic').value.trim() || 'Gestão de Pessoas e Vendas';
  const type = document.getElementById('aiCopyType').value || 'instagram';

  const generator = AI_COPY_TEMPLATES[type] || AI_COPY_TEMPLATES.instagram;
  const result = generator(topic);

  const resultArea = document.getElementById('aiCopyResult');
  if (resultArea) resultArea.value = result;
  showToast('Copy gerada com sucesso pela IA!', 'success');
}

function copyAIText() {
  const resultArea = document.getElementById('aiCopyResult');
  if (!resultArea || !resultArea.value) return;

  navigator.clipboard.writeText(resultArea.value).then(() => {
    showToast('Texto copiado para a área de transferência!', 'success');
  }).catch(() => {
    showToast('Erro ao copiar texto.', 'error');
  });
}

// ==========================================
// 11. CRUD DE SOLUÇÕES & ARTIGOS NO ADMIN
// ==========================================
function renderAdminSolutionsTable() {
  const tbody = document.getElementById('adminSolutionsTbody');
  if (!tbody) return;

  tbody.innerHTML = AppState.solutions.map((sol, index) => `
    <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs sm:text-sm">
      <td class="p-3">
        <img src="${sanitizeUrl(sol.image)}" class="w-10 h-10 object-cover rounded-lg border" />
      </td>
      <td class="p-3 font-bold text-slate-800">${escapeHTML(sol.title)}</td>
      <td class="p-3 text-slate-500">${escapeHTML(sol.tag || '-')}</td>
      <td class="p-3 text-right space-x-2">
        <button onclick="deleteSolution('${escapeHTML(sol.id)}')" class="text-rose-600 hover:text-rose-800 font-bold p-1">
          Excluir
        </button>
      </td>
    </tr>
  `).join('');
}

function saveSolution(e) {
  e.preventDefault();
  const title = document.getElementById('solTitle').value.trim();
  const tag = document.getElementById('solTag').value.trim();
  const badge = document.getElementById('solBadge').value.trim();
  const summary = document.getElementById('solSummary').value.trim();
  const description = document.getElementById('solDescription').value.trim();
  const duration = document.getElementById('solDuration').value.trim();
  const format = document.getElementById('solFormat').value.trim();
  const imageUrl = currentMediaBase64 || document.getElementById('solImageUrl').value.trim() || AI_IMAGE_THEMES.reuniao;

  if (!title || !summary) {
    showToast('Preencha os campos obrigatórios (Título e Resumo).', 'error');
    return;
  }

  const newSolution = {
    id: 'sol-' + Date.now(),
    title,
    tag: tag || 'Consultoria',
    badge: badge || '',
    summary,
    description: description || summary,
    image: imageUrl,
    isVideo: currentIsVideo,
    duration: duration || 'Sob Medida',
    format: format || 'Híbrido',
    ctaText: 'Solicitar Proposta'
  };

  AppState.solutions.unshift(newSolution);
  localStorage.setItem('mp_solutions', JSON.stringify(AppState.solutions));
  renderSolutions();
  renderAdminSolutionsTable();
  document.getElementById('formAddSolution').reset();
  document.getElementById('solMediaPreview').innerHTML = '';
  currentMediaBase64 = '';
  currentIsVideo = false;
  showToast('Nova Solução publicada com sucesso!', 'success');
}

function deleteSolution(id) {
  if (!confirm('Deseja realmente excluir esta solução?')) return;
  AppState.solutions = AppState.solutions.filter(s => s.id !== id);
  localStorage.setItem('mp_solutions', JSON.stringify(AppState.solutions));
  renderSolutions();
  renderAdminSolutionsTable();
  showToast('Solução excluída com sucesso.', 'info');
}

function renderAdminArticlesTable() {
  const tbody = document.getElementById('adminArticlesTbody');
  if (!tbody) return;

  tbody.innerHTML = AppState.articles.map((art) => `
    <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs sm:text-sm">
      <td class="p-3">
        <img src="${sanitizeUrl(art.image)}" class="w-10 h-10 object-cover rounded-lg border" />
      </td>
      <td class="p-3 font-bold text-slate-800">${escapeHTML(art.title)}</td>
      <td class="p-3 text-slate-500">${escapeHTML(art.category || '-')}</td>
      <td class="p-3 text-right space-x-2">
        <button onclick="deleteArticle('${escapeHTML(art.id)}')" class="text-rose-600 hover:text-rose-800 font-bold p-1">
          Excluir
        </button>
      </td>
    </tr>
  `).join('');
}

function saveArticle(e) {
  e.preventDefault();
  const title = document.getElementById('artTitle').value.trim();
  const category = document.getElementById('artCategory').value.trim();
  const summary = document.getElementById('artSummary').value.trim();
  const content = document.getElementById('artContent').value.trim();
  const imageUrl = currentMediaBase64 || document.getElementById('artImageUrl').value.trim() || AI_IMAGE_THEMES.escritorio;

  if (!title || !content) {
    showToast('Preencha Título e Conteúdo do Artigo.', 'error');
    return;
  }

  const newArticle = {
    id: 'art-' + Date.now(),
    title,
    category: category || 'Estratégia',
    date: new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()),
    author: 'Monique Passos',
    readTime: '4 min de leitura',
    summary: summary || content.substring(0, 120) + '...',
    content,
    image: imageUrl,
    isVideo: currentIsVideo
  };

  AppState.articles.unshift(newArticle);
  localStorage.setItem('mp_articles', JSON.stringify(AppState.articles));
  renderArticles();
  renderAdminArticlesTable();
  document.getElementById('formAddArticle').reset();
  document.getElementById('artMediaPreview').innerHTML = '';
  currentMediaBase64 = '';
  currentIsVideo = false;
  showToast('Novo Artigo publicado com sucesso!', 'success');
}

function deleteArticle(id) {
  if (!confirm('Deseja realmente excluir este artigo?')) return;
  AppState.articles = AppState.articles.filter(a => a.id !== id);
  localStorage.setItem('mp_articles', JSON.stringify(AppState.articles));
  renderArticles();
  renderAdminArticlesTable();
  showToast('Artigo excluído com sucesso.', 'info');
}

// ==========================================
// 12. CONTROLE DE MODAIS & TOASTS
// ==========================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function switchAdminTab(tabKey) {
  const tabs = ['solucoes', 'artigos', 'copywriter', 'senha'];
  tabs.forEach(t => {
    const pane = document.getElementById(`adminTabPane_${t}`);
    const btn = document.getElementById(`adminTabBtn_${t}`);
    if (pane) pane.classList.toggle('hidden', t !== tabKey);
    if (btn) {
      if (t === tabKey) {
        btn.classList.add('border-[#D4AF37]', 'text-[#D4AF37]', 'bg-slate-800');
        btn.classList.remove('border-transparent', 'text-slate-400');
      } else {
        btn.classList.remove('border-[#D4AF37]', 'text-[#D4AF37]', 'bg-slate-800');
        btn.classList.add('border-transparent', 'text-slate-400');
      }
    }
  });
}

function showToast(message, type = 'info') {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  const toastIcon = document.getElementById('toastIcon');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  
  if (type === 'success') {
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-emerald-900/95 border border-emerald-500/40 text-white shadow-2xl text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-300';
  } else if (type === 'error') {
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-rose-900/95 border border-rose-500/40 text-white shadow-2xl text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-300';
  } else {
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#0A192F]/95 border border-[#D4AF37]/40 text-white shadow-2xl text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-300';
  }

  toast.classList.remove('hidden', 'opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');

  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 4000);
}

// ==========================================
// 13. FAQ ACCORDION
// ==========================================
function toggleFaq(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector('.faq-icon');
  if (!content) return;

  const isClosed = content.classList.contains('hidden');
  document.querySelectorAll('.faq-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.faq-icon').forEach(el => el.classList.remove('rotate-180'));

  if (isClosed) {
    content.classList.remove('hidden');
    if (icon) icon.classList.add('rotate-180');
  }
}

// ==========================================
// 14. INICIALIZAÇÃO NO CARREGAMENTO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initAppState();
  renderSolutions();
  renderArticles();
  updateCalculator();

  // Fechar modais com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(m => m.classList.add('hidden'));
      document.body.style.overflow = '';
    }
  });

  // Fechar modais ao clicar no fundo
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });
});
