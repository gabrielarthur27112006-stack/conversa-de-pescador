/* ========================================================================== */
/* CONVERSA DE PESCADOR — SCRIPT PRINCIPAL (MASTERCLASS)                     */
/* Versão Enterprise 2026 — Lógica de Interatividade, YouTube e Receitas      */
/* ========================================================================== */

// 1. Geração de Bolhas Flutuantes no Hero
const bubblesContainer = document.getElementById('bubbles-container');
if (bubblesContainer) {
  for (let i = 0; i < 20; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    const size = Math.random() * 24 + 8 + 'px';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.animationDuration = Math.random() * 10 + 7 + 's';
    bubble.style.animationDelay = Math.random() * 5 + 's';
    bubblesContainer.appendChild(bubble);
  }
}

// 2. Animação de Reveal ao Rolar a Página
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// 3. BANCO DE DADOS COMPLETO DE PEIXES (18 ESPÉCIES)
const peixesDatabase = [
  {
    nome: "Robalo (Flecha / Peva)",
    categoria: "comestivel",
    badge: "✅ Excelente Consumo",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "1m a 25m (Mangues, estuários e praias)",
    descricao: "Carne branca, nobre, firme e sem espinhas intramusculares. O predador mais desejado da pesca esportiva costeira.",
    detalheExtra: "Benefícios: Proteína magra de altíssima qualidade, rico em Ômega-3, selênio e vitaminas B6 e B12.",
    rodape: "Respeitar período de defeso e tamanho mínimo da região.",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Papa-Terra (Betara) & Coró",
    categoria: "comestivel",
    badge: "✅ Rei da Praia",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "0,5m a 10m (Arrebentação e canaletas)",
    descricao: "Estrelas das pescarias em Itamaracá e Pau Amarelo. Habitam canais de areia e atacam iscas naturais com voracidade.",
    detalheExtra: "Benefícios: Carne leve e saborosa, excelente fonte de cálcio, fósforo e proteínas de fácil digestão.",
    rodape: "O Coró possui raios dorsais pontiagudos; segure com pano ao soltar.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Cavala, Serra & Dourado-do-Mar",
    categoria: "comestivel",
    badge: "✅ Rico em Ômega-3",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "10m a 80m (Águas azuis e canais)",
    descricao: "Predadores pelágicos muito velozes. Proporcionam tomadas de linha emocionantes e rendem postas nobres para grelha e peixada.",
    detalheExtra: "Benefícios: Altíssima concentração de Ômega-3 (EPA/DHA), vitamina D e potássio para saúde do coração.",
    rodape: "Sangrar o peixe logo após a captura mantém a carne clara e saborosa.",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Cioba, Guaiuba & Vermelho",
    categoria: "comestivel",
    badge: "✅ Carne Nobre",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "15m a 70m (Recifes e parcéis)",
    descricao: "Pargos de recife com coloração avermelhada vibrante. Carne macia, suculenta e altamente valorizada na culinária nordestina.",
    detalheExtra: "Benefícios: Baixo teor de gordura saturada e rico em minerais essenciais.",
    rodape: "Excelente assado inteiro na brasa ou em postas ao leite de coco.",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Xaréu, Xarelete & Pampo",
    categoria: "comestivel",
    badge: "✅ Muita Força",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "1m a 30m (Praias e canais)",
    descricao: "Peixes de corpo alto e musculatura potente que brigam muito na vara. Muito comuns no litoral de Pernambuco.",
    detalheExtra: "Benefícios: Excelente fonte de proteínas, ferro e vitaminas do complexo B.",
    rodape: "O Pampo tem carne branca delicada; o Xaréu fica ótimo assado ou escabeche.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Pescada-Amarela & Curvina",
    categoria: "comestivel",
    badge: "✅ Filé Perfeito",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "5m a 40m (Estuários e fundos de lama/areia)",
    descricao: "Espécies tradicionais do litoral brasileiro, com escamas fáceis de limpar e carne muito versátil.",
    detalheExtra: "Benefícios: Digestão super leve, recomendada para crianças e idosos, rica em fósforo.",
    rodape: "A bexiga natatória (grude) da Pescada-Amarela tem alto valor comercial.",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Tainha & Carapeba",
    categoria: "comestivel",
    badge: "✅ Clássicos da Costa",
    badgeColor: "bg-emerald-500 text-slate-950",
    profundidade: "0,5m a 15m (Mangues, rios e praias)",
    descricao: "A Carapeba tiene carne doce e delicada; a Tainha forma grandes cardumes costeiros e rende ótimos assados.",
    detalheExtra: "Benefícios: Ótimas fontes de ácidos graxos saudáveis e proteínas completas.",
    rodape: "Respeitar o defeso da Tainha nos meses de reprodução.",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Peixe Beatriz / Niquim (Peixe-Sapo)",
    categoria: "venenoso",
    badge: "☠️ VENENOSO - ALERTA",
    badgeColor: "bg-red-600 text-white",
    profundidade: "0,5m a 30m (Fica enterrado na areia e lama)",
    descricao: "Destaque de alerta nos vídeos do canal. Possui espinhos ocos no dorso e nos opérculos conectados a glândulas de veneno potente.",
    detalheExtra: "Sintomas & Socorro: Dor lancinante imediata e inchaço. Mergulhar o local em água quente (45°C) neutraliza a toxina; vá ao hospital.",
    rodape: "Nunca pise descalço perto de lama/pedras nem segure sem alicate.",
    img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Baiacu (Arara / Espinho / Pintado)",
    categoria: "venenoso",
    badge: "☠️ TOXINA LETAL",
    badgeColor: "bg-red-600 text-white",
    profundidade: "1m a 40m (Costões, praias e estuários)",
    descricao: "Carrega Tetrodotoxina no fígado, ovários, pele e intestinos — um veneno até 1.200 vezes mais forte que cianeto e sem antídoto.",
    detalheExtra: "Risco de Consumo: Causa dormência nos lábios, paralisia muscular rápida e parada respiratória mesmo após cozido.",
    rodape: "Solte com alicate e devolva vivo ao mar imediatamente.",
    img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Bagre Marinho (Urumbeba / Bandeira)",
    categoria: "venenoso",
    badge: "☠️ Ferrão Venenoso",
    badgeColor: "bg-red-600 text-white",
    profundidade: "1m a 25m (Fundo de lama e arrebentação)",
    descricao: "Possui três ferrões serrilhados (dois peitorais e um dorsal) cobertos por muco venenoso que causa dor intensa e infecções.",
    detalheExtra: "Cuidado no Manuseio: Muito comum à noite na praia; pode furar até solado de chinelo se pisado na areia.",
    rodape: "Use alicate de contenção para retirar o anzol com segurança.",
    img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Arraia / Raia Marinha",
    categoria: "venenoso",
    badge: "☠️ Ferrão Caudal",
    badgeColor: "bg-red-600 text-white",
    profundidade: "0,5m a 40m (Semi-enterrada na areia rasa)",
    descricao: "Possui um ou mais ferrões serrilhados na cauda com toxina necrosante. Ao ser pisada, chicoteia a cauda para se defender.",
    detalheExtra: "Prevenção ('Passo do Caranguejo'): Arraste os pés na areia ao caminhar na água rasa para que ela fuja antes.",
    rodape: "Se fisgada, corte a linha rente ao anzol sem puxá-la para o colo.",
    img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Peixe-Escorpião / Mangangá",
    categoria: "venenoso",
    badge: "☠️ Camuflagem Mortal",
    badgeColor: "bg-red-600 text-white",
    profundidade: "1m a 50m (Pedras, corais e cascalho)",
    descricao: "Mestre da camuflagem entre pedras e recifes. Seus espinhos dorsais injetam veneno neurotóxico e cardiotóxico severo.",
    detalheExtra: "Sintomas: Dor extrema, sudorese, queda de pressão e falta de ar. Requer atendimento médico urgente e água quente no local.",
    rodape: "Jamais apoie as mãos desprotegidas em pedras submersas.",
    img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Barracuda Grande & Moreia",
    categoria: "venenoso",
    badge: "⚠️ Risco Ciguatera / Mordida",
    badgeColor: "bg-red-600 text-white",
    profundidade: "2m a 60m (Recifes e naufrágios)",
    descricao: "Barracudas muito grandes acumulam a toxina Ciguatera (que causa intoxicação neurológica) e mercúrio. Moreias têm mordida infecciosa e sangue tóxico cru.",
    detalheExtra: "Ruim Consumo: Evite comer exemplares gigantes de predadores de topo de cadeia alimentar.",
    rodape: "Prefira peixes jovens e médios para consumo seguro.",
    img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Mero (Senhor das Pedras)",
    categoria: "proibido",
    badge: "🚫 Proibido por Lei Federal",
    badgeColor: "bg-amber-500 text-slate-950",
    profundidade: "5m a 100m (Recifes, mangues e naufrágios)",
    descricao: "Pode ultrapassar 2 metros e 300 kg. Está criticamente ameaçado de extinção e tem captura, transporte e venda totalmente proibidos no Brasil.",
    detalheExtra: "Penalidade: Crime ambiental inafiançável em alguns casos, com multa pesada, apreensão de barco/equipamento e prisão.",
    rodape: "Se fisgar acidentalmente, corte a linha na água sem embarcar o peixe.",
    img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Budião-Azul & Peixe-Papagaio",
    categoria: "proibido",
    badge: "🚫 Guardião dos Corais",
    badgeColor: "bg-amber-500 text-slate-950",
    profundidade: "1m a 30m (Recifes de corais)",
    descricao: "Essenciais para a vida dos recifes: eles raspam algas dos corais e produzem areia branca. Espécies protegidas por portaria ambiental.",
    detalheExtra: "Importância Ecológica: Sem o Budião, as algas sufocam e matam os recifes onde os outros peixes se reproduzem.",
    rodape: "Pesca e comercialização proibidas.",
    img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Tubarão-Lixa & Tubarão-Martelo",
    categoria: "proibido",
    badge: "🚫 Espécies Ameaçadas",
    badgeColor: "bg-amber-500 text-slate-950",
    profundidade: "1m a 80m (Costa e plataformas)",
    descricao: "Têm crescimento muito lento e poucos filhotes por gestação. Protegidos pela Lista Nacional de Espécies Ameaçadas.",
    detalheExtra: "Conduta: Proibido reter, cortar barbatanas ou comercializar. Devolva imediatamente ao mar.",
    rodape: "Respeite a legislação ambiental brasileira.",
    img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Raia-Manta & Raia-Viola",
    categoria: "proibido",
    badge: "🚫 Proteção Integral",
    badgeColor: "bg-amber-500 text-slate-950",
    profundidade: "1m a 100m (Costões e mar aberto)",
    descricao: "A Raia-Viola (muito comum perto da areia) e a gigante Raia-Manta sofrem risco severo de extinção e têm captura proibida.",
    detalheExtra: "Atenção na Praia: Se uma Raia-Viola morder sua isca na praia, solte-a com delicadeza na beira d'água.",
    rodape: "Preservar garante peixe para as próximas gerações.",
    img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80"
  },
  {
    nome: "Camarão & Lagosta em Época de Defeso",
    categoria: "proibido",
    badge: "🚫 Respeite o Defeso",
    badgeColor: "bg-amber-500 text-slate-950",
    profundidade: "Estuários, mangues e recifes",
    descricao: "Durante os meses de reprodução (defeso estabelecido pelo IBAMA/MPA), a captura e venda de lagostas, caranguejo-uçá (andada) e camarões são proibidas.",
    detalheExtra: "Objetivo: Permitir que as fêmeas ovadas desovem e garantam a fartura no resto do ano.",
    rodape: "Consulte sempre o calendário oficial de defeso do seu estado.",
    img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80"
  }
];

function renderPeixes(filtro = 'todos') {
  const grid = document.getElementById('fish-grid');
  if (!grid) return;

  const filtrados = filtro === 'todos' 
    ? peixesDatabase 
    : peixesDatabase.filter(p => p.categoria === filtro);

  grid.innerHTML = filtrados.map(p => {
    const borderClass = p.categoria === 'venenoso' ? 'border-red-500/40' : (p.categoria === 'proibido' ? 'border-amber-500/40' : '');
    const subColor = p.categoria === 'venenoso' ? 'text-red-400' : (p.categoria === 'proibido' ? 'text-amber-400' : 'text-cyan-400');
    const extraColor = p.categoria === 'venenoso' ? 'text-red-300' : (p.categoria === 'proibido' ? 'text-amber-300' : 'text-emerald-300');

    return `
      <div class="fish-card glass-card rounded-2xl overflow-hidden flex flex-col ${borderClass}">
        <div class="relative h-48 overflow-hidden">
          <img src="${p.img}" alt="${p.nome}" class="w-full h-full object-cover">
          <span class="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-extrabold ${p.badgeColor}">${p.badge}</span>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="text-xl font-bold text-white">${p.nome}</h3>
            <p class="text-xs ${subColor} font-semibold mt-0.5">Profundidade: ${p.profundidade}</p>
            <p class="text-sm text-slate-300 mt-3">${p.descricao}</p>
            <p class="text-sm ${extraColor} mt-2"><strong>${p.detalheExtra.split(':')[0]}:</strong>${p.detalheExtra.split(':').slice(1).join(':')}</p>
          </div>
          <div class="pt-3 border-t border-white/10 text-xs text-slate-400">${p.rodape}</div>
        </div>
      </div>
    `;
  }).join('');
}

function filterFish(category, btnClicked) {
  const buttons = document.querySelectorAll('.fish-filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('bg-cyan-500', 'text-slate-950');
    btn.classList.add('bg-slate-800', 'text-slate-200');
  });
  if (btnClicked) {
    btnClicked.classList.remove('bg-slate-800', 'text-slate-200');
    btnClicked.classList.add('bg-cyan-500', 'text-slate-950');
  }
  renderPeixes(category);
}

// 4. BANCO DE 45 RECEITAS COM MEDIDAS, VÍDEOS E ADAPTAÇÕES DE UTENSÍLIOS
const receitas45Database = [
  { 
    id: 1, cat: "peixes", titulo: "Moqueca de Robalo Pernambucana", tag: "🐟 Peixe Nobre", tempo: "40 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de postas de Robalo", "300 ml de leite de coco", "2 colheres (sopa) de azeite de dendê", "2 tomates, 1 cebola e 1 pimentão em rodelas", "3 dentes de alho amassados", "Suco de 1 limão, sal e coentro a gosto"], 
    passos: ["Tempere o robalo com limão, alho e sal por 15 min.", "Monte camadas de cebola, tomate, pimentão e peixe na panela.", "Regue com leite de coco e cozinhe por 15 min tampado.", "Adicione o dendê e o coentro, ferva por 3 min e sirva."], 
    adaptacoes: "Panela de barro original? Use panela de alumínio grossa ou frigideira funda com tampa de vidro. Espátula de silicone? Use colher comum de pau limpa." 
  },
  { 
    id: 2, cat: "peixes", titulo: "Peixada Pernambucana com Pirão", tag: "🐟 Tradição", tempo: "50 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1,5 kg de postas de Cavala ou Robalo", "400 ml de leite de coco", "3 ovos cozidos", "2 batatas e 1 cenoura em rodelas", "Tomate, cebola, pimentão, alho, limão e coentro", "1 xícara de farinha de mandioca fina"], 
    passos: ["Tempere o peixe com limão e alho.", "Monte em camadas com legumes na panela, adicione leite de coco e cozinhe 20 min.", "Faça o pirão usando o caldo coado com a farinha em fogo baixo."], 
    adaptacoes: "Sem batedor (fouet) para o pirão? Use um garfo duplo amarrado ou uma colher de pau vigorosa. Panela funda? Use qualquer caçarola comum da sua cozinha." 
  },
  { 
    id: 3, cat: "peixes", titulo: "Peixe Frito Crocante Inteiro (Papa-Terra)", tag: "🐟 Praia", tempo: "30 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["6 peixes Papa-Terra limpos", "4 dentes de alho amassados", "Suco de 2 limões, 1 colher de sal", "1 xícara de farinha de trigo com fubá", "Óleo para fritura"], 
    passos: ["Faça cortes diagonais nos peixes e tempere com alho, limão e sal.", "Empane na mistura de trigo e fubá.", "Frite em óleo quente a 180°C até dourar."], 
    adaptacoes: "Sem termômetro de óleo? Jogue um palito de fósforo na gordura; se acender sozinho, está no ponto. Sem escumadeira? Use duas colheres grandes." 
  },
  { 
    id: 4, cat: "peixes", titulo: "Escabeche de Pescada", tag: "🐟 Clássico", tempo: "35 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["4 filés de pescada", "2 cebolas grandes em rodelas", "3 dentes de alho", "1/2 xícara de vinagre de maçã", "1 pimentão em tiras, azeite, sal e orégano"], 
    passos: ["Frite os filés de pescada em azeite até dourarem.", "Na mesma frigideira, refogue a cebola, alho e pimentão com o vinagre.", "Despeje o molho quente por cima dos filés e sirva frio ou morno."], 
    adaptacoes: "Sem frigideira antiaderente? Use frigideira comum com um pouco mais de azeite bem quente." 
  },
  { 
    id: 5, cat: "peixes", titulo: "Caldeirada de Peixe Costeira", tag: "🐟 Caldo Rico", tempo: "45 min", rendimento: "5 porções", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de peixe em postas", "3 batatas cortadas em cubos", "2 tomates, 1 cebola", "200 ml de leite de coco", "Cheiro-verde, azeite e sal"], 
    passos: ["Refogue cebola e tomate no azeite.", "Adicione as batatas e cubra com água, cozinhando por 10 min.", "Coloque as postas de peixe e o leite de coco, ferva por 12 min e finalize com cheiro-verde."], 
    adaptacoes: "Sem faca afiada? Peça ao peixeiro para cortar em postas ou use faca de serra limpa." 
  },
  { 
    id: 6, cat: "peixes", titulo: "Filé de Peixe ao Molho de Camarão", tag: "🐟 Sofisticado", tempo: "40 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["4 filés de peixe branco", "200 g de camarão pequeno limpo", "1 caixa de creme de leite (200ml)", "2 dentes de alho, limão, azeite e cebolinha"], 
    passos: ["Grelhe os filés de peixe temperados com limão e sal.", "Refogue o camarão com alho e azeite por 2 min, adicione o creme de leite.", "Despeje o molho de camarão por cima dos filés grelhados."], 
    adaptacoes: "Sem medidor de ml? Use copo americano comum (cheio = aprox. 200ml)." 
  },
  { 
    id: 7, cat: "peixes", titulo: "Peixe Assado na Brasa com Ervas", tag: "🐟 Churrasco", tempo: "50 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 peixe inteiro grande (Cioba ou Robalo)", "4 colheres de manteiga", "Ramos de alecrim, tomilho e cebolinha", "4 dentes de alho picados, sal grosso e limão"], 
    passos: ["Faça cortes profundos no peixe inteiro e tempere com limão e sal grosso.", "Recheie a barriga com as ervas e o alho.", "Envolva em papel alumínio e asse na brasa por 40 min, dourando sem o papel no final."], 
    adaptacoes: "Sem churrasqueira? Asse no forno comum a 220°C dentro de assadeira." 
  },
  { 
    id: 8, cat: "peixes", titulo: "Strogonoff de Peixe", tag: "🐟 Rápido", tempo: "25 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["800 g de filé de peixe em cubos", "1 caixa de creme de leite", "2 colheres de extrato de tomate", "1 cebola picada, 2 colheres de catchup e azeite"], 
    passos: ["Refogue a cebola no azeite, adicione os cubos de peixe e sele por 5 min.", "Acrescente o extrato, o catchup e o creme de leite.", "Misture bem em fogo baixo sem deixar ferver muito e sirva com batata palha."], 
    adaptacoes: "Sem extrato? Use molho de tomate pronto." 
  },
  { 
    id: 9, cat: "peixes", titulo: "Ensopado de Peixe com Banana", tag: "🐟 Raiz", tempo: "40 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de peixe em postas", "4 bananas-da-terra verdes em rodelas", "Tomate, cebola, pimentão e azeite", "Cheiro-verde e sal"], 
    passos: ["Cozinhe as rodelas de banana com água e sal por 10 min.", "Em outra panela, faça o refogado de tomate, cebola e pimentão com o peixe.", "Misture a banana cozida ao caldo do peixe e finalize com cheiro-verde."], 
    adaptacoes: "Sem descascador? Faça cortes longitudiais na casca com faca e puxe com colher." 
  },
  { 
    id: 10, cat: "peixes", titulo: "Almôndegas de Peixe ao Sugo", tag: "🐟 Diferente", tempo: "45 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["800 g de filé de peixe moído", "1 ovo, 3 colheres de farinha de aveia", "Molho de tomate caseiro (500ml)", "Alho, cebola, salsinha e sal"], 
    passos: ["Misture o peixe moído com o ovo, aveia, salsinha e sal e modele as almôndegas.", "Doure levemente em frigideira com azeite.", "Jogue o molho de tomate por cima e deixe cozinhar por 15 min em fogo baixo."], 
    adaptacoes: "Sem moedor? Pique o filé na ponta da faca até virar pasta." 
  },
  { 
    id: 11, cat: "peixes", titulo: "Torta Cremosa de Liquidificador de Peixe", tag: "🐟 Lanche", tempo: "50 min", rendimento: "8 fatias", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["2 xícaras de farinha de trigo", "1 xícara de leite, 3 ovos, 1/2 xícara de óleo", "500 g de recheio de peixe desfiado refogado", "1 colher de fermento em pó e queijo ralado"], 
    passos: ["Bata no liquidificador o leite, óleo, ovos, trigo e sal.", "Despeje metade da massa em assadeira untada, adicione o peixe e cubra com o restante.", "Asse a 180°C por 35 min até dourar."], 
    adaptacoes: "Sem liquidificador? Misture com fouet ou garfo em tigela funda." 
  },
  { 
    id: 12, cat: "peixes", titulo: "Bolinha de Peixe Crocante", tag: "🐟 Petisco", tempo: "30 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de peixe cozido e desfiado", "2 batatas grandes cozidas e espremidas", "Salsinha, cebolinha, sal e pimenta", "Farinha de rosca para empanar e óleo para fritar"], 
    passos: ["Misture o peixe desfiado com a batata espremidas e os temperos.", "Modele bolinhas, passe na farinha de rosca e frite em óleo quente até dourarem."], 
    adaptacoes: "Sem espremedor? Use garfo ou fundo de copo pesado." 
  },
  { 
    id: 13, cat: "peixes", titulo: "Ceviche Rápido de Peixe Branco", tag: "🐟 Fresco", tempo: "20 min", rendimento: "3 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de filé de peixe branco fresco em cubos pequenos", "Suco de 4 limões taiti", "1 cebola roxa em fatias finas", "Pimenta dedo-de-moça sem sementes e coentro picado"], 
    passos: ["Coloque os cubos de peixe em tigela e cubra com suco de limão na geladeira por 15 min.", "Escorra parte do suco, adicione cebola roxa, pimenta e coentro.", "Misture bem e sirva gelado."], 
    adaptacoes: "Sem tigela de vidro? Use plástico ou louça (evite alumínio)." 
  },
  { 
    id: 14, cat: "peixes", titulo: "Salada Tropical de Peixe Desfiado", tag: "🐟 Leve", tempo: "25 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["400 g de peixe cozido desfiado", "1 manga em cubos", "Alface americana picada, tomate cereja", "Azeite, limão e sal"], 
    passos: ["Misture o peixe desfiado frio com a manga e os tomates.", "Tempere com azeite, limão e sal a gosto por cima de cama de alface."], 
    adaptacoes: "Sem saladeira? Use prato fundo comum." 
  },
  { 
    id: 15, cat: "peixes", titulo: "Escondidinho de Peixe com Mandioca", tag: "🐟 Família", tempo: "55 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de purê de mandioca bem cremoso", "800 g de peixe desfiado refogado com tomate e cebola", "Queijo muçarela ralado para gratinar"], 
    passos: ["Em refratário, faça camada com metade do purê.", "Espalhe o refogado de peixe por cima e cubra com o restante do purê.", "Polvilhe queijo e leve ao forno a 200°C por 20 min."], 
    adaptacoes: "Sem refratário de vidro? Use assadeira pequena de alumínio." 
  },

  // CAMARÃO (10)
  { 
    id: 16, cat: "camarao", titulo: "Camarão Crocante no Azeite e Alho", tag: "🦐 Petisco", tempo: "15 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de camarão grande limpo", "8 dentes de alho laminados", "50 ml de azeite extravirgem", "1 colher de manteiga e páprica defumada"], 
    passos: ["Tempere os camarões com sal, páprica e limão.", "Doure em fogo alto no azeite por 2 min de cada lado.", "Adicione manteiga e alho laminado no final e sirva."], 
    adaptacoes: "Sem frigideira grande? Faça em duas etapas para não soltar água." 
  },
  { 
    id: 17, cat: "camarao", titulo: "Bobó de Camarão Cremoso", tag: "🦐 Culinária Raiz", tempo: "55 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de camarão descascado", "800 g de macaxeira batida em creme", "400 ml de leite de coco", "2 colheres de azeite de dendê, tomate, cebola e alho"], 
    passos: ["Cozinhe e bata a macaxeira com leite de coco formando creme.", "Refogue o camarão com alho e cebola rapidamente.", "Misture o creme de macaxeira e finalize com dendê."], 
    adaptacoes: "Sem liquidificador? Use amassador manual ou peneira grossa." 
  },
  { 
    id: 18, cat: "camarao", titulo: "Camarão na Moranga", tag: "🦐 Festa", tempo: "1h 15 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 moranga pequena inteira", "800 g de camarão limpo", "1 copo de requeijão cremoso", "Tomate, cebola, alho, azeite e cheiro-verde"], 
    passos: ["Asse a moranga no forno por 50 min até amolecer e retire sementes.", "Refogue camarão com temperos e misture com requeijão.", "Coloque dentro da moranga e leve ao forno por mais 15 min."], 
    adaptacoes: "Sem forno grande? Cozinhe a moranga ao vapor na panela grande." 
  },
  { 
    id: 19, cat: "camarao", titulo: "Camarão ao Alho e Óleo Simples", tag: "🦐 Bar", tempo: "15 min", rendimento: "3 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de camarão com casca", "6 dentes de alho picados", "1/2 xícara de óleo ou azeite", "Sal e limão"], 
    passos: ["Tempere o camarão com sal e limão.", "Frite o alho no óleo quente até dourar.", "Jogue os camarões e mexa por 4 min até ficarem rosados."], 
    adaptacoes: "Sem espremedor de alho? Pique na faca bem pequenininho." 
  },
  { 
    id: 20, cat: "camarao", titulo: "Arroz de Camarão Molhadinho", tag: "🦐 Prato Único", tempo: "35 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de camarão limpo", "2 xícaras de arroz cozido", "1 lata de molho de tomate", "1 lata de ervilha, cebola, alho e azeite"], 
    passos: ["Refogue o camarão com alho e cebola no azeite por 2 min.", "Adicione molho de tomate e levante fervura.", "Misture arroz cozido e ervilha, deixando úmido."], 
    adaptacoes: "Sobrou arroz do dia anterior? É perfeito para esta receita." 
  },
  { 
    id: 21, cat: "camarao", titulo: "Camarão Empanado Crocante", tag: "🦐 Petisco", tempo: "25 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["800 g de camarão grande limpo", "2 ovos batidos", "1 xícara de farinha de trigo e 1 de farinha de rosca", "Sal, limão e óleo para fritar"], 
    passos: ["Tempere camarões com sal e limão.", "Passe na farinha de trigo, ovo batido e farinha de rosca.", "Frite em óleo quente até dourar."], 
    adaptacoes: "Sem farinha de rosca? Bata biscoito cream cracker no liquidificador." 
  },
  { 
    id: 22, cat: "camarao", titulo: "Escondidinho de Camarão", tag: "🦐 Gratinado", tempo: "50 min", rendimento: "5 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de purê de batata", "700 g de camarão refogado com tomate e requeijão", "Queijo parmesão ralado"], 
    passos: ["Monte camada de purê em refratário.", "Adicione camarão refogado cremoso e cubra com restante do purê.", "Polvilhe queijo e leve ao forno para dourar."], 
    adaptacoes: "Sem batedeira? Amasse com garfo ou espremedor manual." 
  },
  { 
    id: 23, cat: "camarao", titulo: "Macarrão com Camarão ao Sugo", tag: "🦐 Massa", tempo: "30 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de macarrão espaguete", "500 g de camarão limpo", "2 latas de molho de tomate", "Alho, cebola, manjericão e azeite"], 
    passos: ["Cozinhe o macarrão al dente.", "Refogue camarão com alho e azeite por 2 min, adicione molho de tomate.", "Misture macarrão ao molho e folhas de manjericão."], 
    adaptacoes: "Sem panela grande? Quebre o espaguete ao meio." 
  },
  { 
    id: 24, cat: "camarao", titulo: "Salpicão de Camarão", tag: "🦐 Gelado", tempo: "30 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de camarão cozido e picado", "2 xícaras de batata palha", "1 lata de milho verde e ervilha", "1 pote de maionese (250g)"], 
    passos: ["Cozinhe o camarão rapidamente e pique.", "Misture com milho, ervilha, maionese e metade da batata palha.", "Sirva gelado com restante da batata palha por cima."], 
    adaptacoes: "Sem travessa funda? Use tigela plástica grande." 
  },
  { 
    id: 25, cat: "camarao", titulo: "Quiche de Camarão", tag: "🦐 Fina", tempo: "1h", rendimento: "6 fatias", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 massa pronta para torta", "400 g de camarão refogado", "3 ovos batidos com 1 caixa de creme de leite", "Queijo ralado e noz-moscada"], 
    passos: ["Forre forma com a massa.", "Coloque refogado de camarão e cubra com mistura de ovos e creme de leite.", "Asse a 180°C por 35 min."], 
    adaptacoes: "Sem forma de fundo falso? Use assadeira comum untada." 
  },

  // MARISCOS E CARANGUEJO (10)
  { 
    id: 26, cat: "mariscos", titulo: "Caranguejo no Leite de Coco (Olinda)", tag: "🦀 Tradicional", tempo: "45 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["12 caranguejos-uçá limpos", "400 ml de leite de coco", "Tomate, cebola, pimentão, alho e coentro", "Suco de 2 limões e sal"], 
    passos: ["Refogue temperos no azeite.", "Acomode caranguejos na panela, tempere com limão, sal e leite de coco.", "Cozinhe por 25 min tampado e finalize com coentro."], 
    adaptacoes: "Sem panela grande suficiente? Cozinhe em duas panelas dividindo os caranguejos." 
  },
  { 
    id: 27, cat: "mariscos", titulo: "Lagosta Grelhada na Manteiga de Alho", tag: "🦞 Sofisticada", tempo: "25 min", rendimento: "2 porções", 
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["2 caudas de lagosta grandes", "4 colheres de manteiga", "3 dentes de alho picados", "Limão siciliano e salsinha"], 
    passos: ["Abra a casca da lagosta ao meio e tempere com sal e limão.", "Grelhe na frigideira com manteiga e alho por 7 min no total."], 
    adaptacoes: "Sem tesoura culinária? Use faca de ponta firme com cuidado." 
  },
  { 
    id: 28, cat: "mariscos", titulo: "Sururu ao Leite de Coco", tag: "🐚 Nordeste", tempo: "30 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de sururu limpo", "200 ml de leite de coco", "Dendê, tomate, cebola, alho, coentro e limão"], 
    passos: ["Lave o sururu com limão.", "Refogue temperos com azeite e dendê.", "Adicione sururu e leite de coco, ferva por 8 min."], 
    adaptacoes: "Sem peneira para lavar? Lave com as mãos em escorredor de macarrão." 
  },
  { 
    id: 29, cat: "mariscos", titulo: "Casquinha de Siri Crocante", tag: "🦀 Petisco", tempo: "35 min", rendimento: "6 unidades", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["500 g de carne de siri limpa", "Tomate, cebola, alho, leite de coco", "Farinha de rosca e queijo parmesão"], 
    passos: ["Refogue carne de siri com temperos e leite de coco.", "Encha conchas de siri ou forminhas de empada.", "Polvilhe farinha de rosca e queijo, gratinando por 15 min."], 
    adaptacoes: "Sem conchas de siri? Use forminhas de empada ou ramequins." 
  },
  { 
    id: 30, cat: "mariscos", titulo: "Ostras Frescas ao Limão", tag: "🐚 Cruas", tempo: "15 min", rendimento: "2 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["12 ostras frescas na concha", "Suco de 2 limões taiti", "Molho pimenta tabasco"], 
    passos: ["Abra as ostras com cuidado usando faca apropriada.", "Sirva imediatamente sobre gelo com limão e pimenta."], 
    adaptacoes: "Sem abridor de ostra? Use faca grossa com ostra enrolada em pano." 
  },
  { 
    id: 31, cat: "mariscos", titulo: "Mexilhão ao Vinho Branco", tag: "🐚 Sofisticado", tempo: "25 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de mexilhões frescos limpos", "1 copo de vinho branco seco", "3 dentes de alho picados e cebolinha", "2 colheres de manteiga"], 
    passos: ["Doure alho na manteiga em panela funda.", "Adicione mexilhões e vinho branco, tampe e cozinhe por 5 min."], 
    adaptacoes: "Sem vinho branco? Use água com vinagre e limão." 
  },
  { 
    id: 32, cat: "mariscos", titulo: "Arroz de Polvo", tag: "🐙 Português", tempo: "1h", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de polvo cozido e picado", "2 xícaras de arroz", "Tomate, cebola, alho, vinho tinto e azeite"], 
    passos: ["Cozinhe o polvo até macio.", "Faça refogado com alho, cebola e tomate, adicione arroz e água do polvo.", "Misture polvo picado no arroz."], 
    adaptacoes: "Sem pressão para o polvo? Cozinhe na panela comum com rolha de cortiça." 
  },
  { 
    id: 33, cat: "mariscos", titulo: "Salada de Lula Recheada", tag: "🦑 Especial", tempo: "40 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["4 tubos de lula grandes", "200 g de camarão picado para recheio", "Alho, azeite, limão e salsinha"], 
    passos: ["Recheie tubos de lula com camarão e feche com palito.", "Grelhe na frigideira com azeite e alho por 6 min."], 
    adaptacoes: "Sem palito? Use linha de costura limpa." 
  },
  { 
    id: 34, cat: "mariscos", titulo: "Patola de Caranguejo ao Alho e Óleo", tag: "🦀 Boteco", tempo: "20 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de patolas de caranguejo cozidas", "6 dentes de alho picados", "Azeite, sal e limão"], 
    passos: ["Aqueça azeite e doure o alho.", "Adicione patolas cozidas e salteie por 5 min."], 
    adaptacoes: "Sem martelinho? Use costas de faca pesada com cuidado." 
  },
  { 
    id: 35, cat: "mariscos", titulo: "Torta de Frutos do Mar", tag: "🥧 Festiva", tempo: "55 min", rendimento: "8 fatias", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["Massa podre para torta", "500 g de mix de frutos do mar", "Creme de leite, requeijão e temperos"], 
    passos: ["Forre assadeira com massa.", "Refogue mix de frutos do mar com creme de leite e requeijão.", "Despeje no fundo e asse a 180°C por 35 min."], 
    adaptacoes: "Sem rolo? Use garrafa de vidro limpa." 
  },

  // ESPECIAIS E CALDOS (10)
  { 
    id: 36, cat: "especiais", titulo: "Caldo de Peixe Picante", tag: "🍲 Revigorante", tempo: "40 min", rendimento: "5 porções", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 kg de peixes de espinha", "Batata, mandioca, pimenta dedo-de-moça", "Alho, cebola e cheiro-verde"], 
    passos: ["Cozinhe peixe com batata e mandioca, bata no liquidificador e coe.", "Refogue alho e pimenta, adicione caldo batido e ferva por 10 min."], 
    adaptacoes: "Sem peneira fina? Use pano de algodão limpo ou voil." 
  },
  { 
    id: 37, cat: "especiais", titulo: "Pirão de Ostra Cremoso", tag: "🍲 Acompanhamento", tempo: "25 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["2 xícaras de caldo de peixe", "20 ostras frescas picadas", "Farinha de mandioca, alho e cebola"], 
    passos: ["Refogue alho e cebola, adicione caldo de peixe e ostras picadas.", "Polvilhe farinha aos poucos mexendo até engrossar."], 
    adaptacoes: "Sem batedor? Use garfo forte." 
  },
  { 
    id: 38, cat: "especiais", titulo: "Arroz de Forno com Peixe", tag: "🍚 Prato Único", tempo: "45 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["3 xícaras de arroz cozido", "500 g de peixe desfiado", "Ervilha, milho, molho de tomate e queijo ralado"], 
    passos: ["Misture arroz cozido com peixe desfiado refogado e legumes.", "Coloque em refratário, cubra com queijo e gratine."], 
    adaptacoes: "Sem queijo ralado? Misture farinha de rosca com manteiga." 
  },
  { 
    id: 39, cat: "especiais", titulo: "Molho Tártaro Caseiro", tag: "🥣 Acompanhamento", tempo: "10 min", rendimento: "1 tigela", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["1 xícara de maionese", "3 colheres de picles picado", "1 colher de cebola picadinha", "Salsinha e gotas de limão"], 
    passos: ["Misture todos os ingredientes em tigela.", "Leve à geladeira por 15 min antes de servir."], 
    adaptacoes: "Sem picles? Use pepino em conserva." 
  },
  { 
    id: 40, cat: "especiais", titulo: "Vinagrete Especial de Polvo", tag: "🥗 Entrada", tempo: "20 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["300 g de tentáculos de polvo cozidos em cubos", "Tomate, cebola e pimentão em cubinhos", "Azeite, vinagre, sal e coentro"], 
    passos: ["Misture cubos de polvo cozido com legumes picadinhos.", "Tempere com azeite generoso, vinagre, sal e coentro."], 
    adaptacoes: "Sem tigela funda? Use prato fundo grande." 
  },
  { 
    id: 41, cat: "especiais", titulo: "Farofa de Camarão na Manteiga", tag: "🌾 Guarnição", tempo: "20 min", rendimento: "6 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["300 g de camarão pequeno", "2 xícaras de farinha de mandioca", "3 colheres de manteiga, alho e cebola"], 
    passos: ["Refogue camarão na manteiga com alho e cebola.", "Adicione farinha de mandioca e mexa em fogo baixo até tostar."], 
    adaptacoes: "Sem manteiga? Use margarina ou azeite." 
  },
  { 
    id: 42, cat: "especiais", titulo: "Purê de Mandioca com Alho Poró", tag: "🥔 Acompanhamento", tempo: "30 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["800 g de mandioca cozida", "1 maço de alho-poró fatiado", "2 colheres de manteiga e leite"], 
    passos: ["Amasse mandioca cozida com manteiga e leite.", "Doure alho-poró na manteiga e misture ao purê."], 
    adaptacoes: "Sem alho-poró? Use cebolinha verde." 
  },
  { 
    id: 43, cat: "especiais", titulo: "Patê Cremoso de Peixe", tag: "🍞 Entrada", tempo: "10 min", rendimento: "1 pote", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["200 g de peixe cozido desfiado", "1 pote de maionese (250g)", "Cebolinha picada e limão"], 
    passos: ["Desfie bem o peixe e misture com maionese, cebolinha e limão.", "Sirva gelado com torradas."], 
    adaptacoes: "Sem torrada? Use pão de forma tostado na frigideira." 
  },
  { 
    id: 44, cat: "especiais", titulo: "Sopa Cremosa de Camarão", tag: "🥣 Inverno", tempo: "40 min", rendimento: "4 porções", 
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["400 g de camarão limpo", "4 batatas cozidas e batidas", "1 caixa de creme de leite e alho"], 
    passos: ["Faça creme com batatas cozidas.", "Refogue camarão e adicione ao creme de batata com creme de leite.", "Ferva por 5 min."], 
    adaptacoes: "Sem liquidificador para batatas? Amasse bem com garfo na água." 
  },
  { 
    id: 45, cat: "especiais", titulo: "Molho de Alho para Peixe Frito", tag: "🧄 Acompanhamento", tempo: "10 min", rendimento: "1 molheira", 
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", 
    videoUrl: "https://www.youtube.com/watch?v=BBxCkrhTysI",
    ingredientes: ["6 dentes de alho cozidos macios", "1/2 xícara de óleo", "Sal e suco de 1 limão"], 
    passos: ["Bata alho cozido no liquidificador com óleo em fio até emulsionar.", "Tempere com sal e limão."], 
    adaptacoes: "Sem liquidificador? Amasse o alho cozido até virar pasta e misture com azeite." 
  }
];

function renderReceitas45(filtro = 'todas') {
  const grid = document.getElementById('recipes-grid');
  if (!grid) return;
  const filtradas = filtro === 'todas' ? receitas45Database : receitas45Database.filter(r => r.cat === filtro);

  grid.innerHTML = filtradas.map(r => `
    <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group">
      <div>
        <div class="relative h-48 overflow-hidden">
          <img src="${r.img}" alt="${r.titulo}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <span class="absolute top-3 left-3 px-3 py-1 bg-black/75 backdrop-blur-sm text-amber-300 text-xs font-bold rounded-full">${r.tag}</span>
        </div>
        <div class="p-5 space-y-2">
          <div class="flex items-center gap-3 text-xs text-cyan-400 font-semibold">
            <span>⏱️ ${r.tempo}</span>
            <span>•</span>
            <span>🍽️ ${r.rendimento}</span>
          </div>
          <h3 class="text-lg font-bold text-white leading-snug">${r.titulo}</h3>
        </div>
      </div>
      <div class="p-5 pt-0">
        <button onclick="openRecipeModal(${r.id})" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-md transition">
          📖 Ver Receita, Vídeo & Adaptações
        </button>
      </div>
    </div>
  `).join('');
}

function filterRecipes(cat, btn) {
  document.querySelectorAll('.recipe-filter-btn').forEach(b => {
    b.classList.remove('bg-amber-500', 'text-slate-950');
    b.classList.add('bg-slate-800', 'text-slate-200');
  });
  if(btn){
    btn.classList.remove('bg-slate-800', 'text-slate-200');
    btn.classList.add('bg-amber-500', 'text-slate-950');
  }
  renderReceitas45(cat);
}

function openRecipeModal(id) {
  const r = receitas45Database.find(item => item.id === id);
  if (!r) return;

  document.getElementById('modal-recipe-img').src = r.img;
  document.getElementById('modal-recipe-tag').innerText = r.tag;
  document.getElementById('modal-recipe-title').innerText = r.titulo;
  document.getElementById('modal-recipe-time').innerText = `⏱️ Preparo: ${r.tempo}`;
  document.getElementById('modal-recipe-yield').innerText = `🍽️ Rendimento: ${r.rendimento}`;
  
  // Link do Vídeo de Preparo
  const videoBtn = document.getElementById('modal-recipe-video-link');
  if (videoBtn && r.videoUrl) {
    videoBtn.href = r.videoUrl;
    videoBtn.style.display = "flex";
  }

  document.getElementById('modal-recipe-ingredients').innerHTML = r.ingredientes
    .map(ing => `<li>${ing}</li>`).join('');

  document.getElementById('modal-recipe-steps').innerHTML = r.passos
    .map(step => `<li class="leading-relaxed">${step}</li>`).join('');

  document.getElementById('modal-recipe-adaptations').innerText = r.adaptacoes;

  const modal = document.getElementById('recipe-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
  const modal = document.getElementById('recipe-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = 'auto';
}

document.addEventListener('click', (e) => {
  const modal = document.getElementById('recipe-modal');
  if (e.target === modal) closeRecipeModal();
});

// SOS Tira-Dúvidas Interativo
function mostrarDuvida(tipo) {
  const resp = document.getElementById('resposta-duvida');
  if(tipo === 1) {
    resp.innerHTML = "<strong>💡 A comida ficou salgada demais! E agora?</strong><br>Descasque 1 batata crua inteira e jogue na panela fervendo por 10 minutos (ela absorve o sal). Se for carne/peixe, espreme limão por cima ou sirva com acompanhamentos sem sal.";
  } else if(tipo === 2) {
    resp.innerHTML = "<strong>💡 Como tirar o cheiro forte de peixe?</strong><br>Deixe o peixe de molho por 10 minutos em água com suco de 1 limão ou em leite fresco antes de temperar.";
  } else if(tipo === 3) {
    resp.innerHTML = "<strong>💡 O pirão empelotou na panela!</strong><br>Desligue o fogo, passe o caldo por uma peneira fina ou bata no liquidificador rapidamente. Volte para a panela em fogo baixo mexendo com um fouet.";
  }
}

function enviarDuvidaUsuario() {
  const input = document.getElementById('input-duvida-usuario');
  const chatResp = document.getElementById('resposta-chat-usuario');
  if(!input || !chatResp) return;
  
  const termo = input.value.trim().toLowerCase();
  if(!termo) return;

  chatResp.style.display = "block";
  chatResp.innerHTML = `🤖 <strong>Dica do Chef Pescador:</strong> Analisando sua pergunta sobre "<em>${input.value}</em>"... O segredo para este caso na culinária costeira é manter o controle do fogo médio, ajustar a acidez com limão fresco ou suco de laranja, e testar o sal aos poucos. Se precisar de mais detalhes, consulte nossas 45 receitas acima!`;
  input.value = "";
}

// Conexão YouTube
const CHANNEL_ID = "UCskD-SwKij7DY4oorlTcGvQ";
const CHANNEL_URL = "https://www.youtube.com/channel/UCskD-SwKij7DY4oorlTcGvQ";

const fallbackVideos = [
  { title: "PESCARIA NOTURNA: A Primeira Pescaria a Noite do Conversa de Pescador", local: "Ilha de Itamaracá - PE", date: "24:19 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "PERIGO NO MAR, Mas pegamos muito Peixe na Ilha de Itamaracá (Alerta Peixe Beatriz)", local: "Ilha de Itamaracá - PE", date: "16:25 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "ELAS TAMBÉM PESCAM: Aventura com muito Peixe Bruto em Itamaracá", local: "Ilha de Itamaracá - PE", date: "25:34 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "PESCARIA ENTRE AMIGOS Praia de Pau Amarelo — Deu Peixe Bruto", local: "Praia de Pau Amarelo - PE", date: "22:03 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "VIAGEM A BRAGA — COMBOIO PORTUGAL", local: "Braga - Portugal", date: "Post Especial / Viagem", thumb: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "Caranguejo Direto de Olinda Pernambuco", local: "Olinda - PE", date: "Shorts • Cozinha do Pescador", thumb: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL }
];

function renderVideos(videos) {
  const grid = document.getElementById('youtube-videos-grid');
  if (!grid) return;
  grid.innerHTML = videos.map(v => `
    <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="glass-card rounded-2xl overflow-hidden group block">
      <div class="relative h-48 overflow-hidden bg-slate-900">
        <img src="${v.thumb}" alt="${v.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
        <div class="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition flex items-center justify-center">
          <div class="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition">
            <svg class="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
      <div class="p-5">
        <span class="text-xs font-bold text-cyan-400">📍 ${v.local}</span>
        <h3 class="text-white font-bold text-base mt-1 line-clamp-2 group-hover:text-amber-400 transition">${v.title}</h3>
        <p class="text-xs text-slate-400 mt-2">${v.date} • Assistir no YouTube ↗</p>
      </div>
    </a>
  `).join('');
}

async function loadChannelFeed() {
  const statusEl = document.getElementById('feed-status');
  try {
    const rssUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
    const data = await res.json();
    if (data.status === 'ok' && data.items && data.items.length > 0) {
      const liveVideos = data.items.map(item => {
        const match = item.link.match(/(?:v=|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        const hdThumb = match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : item.thumbnail;
        return { title: item.title, local: "Conversa de Pescador", date: new Date(item.pubDate).toLocaleDateString('pt-BR'), thumb: hdThumb, url: item.link };
      });
      renderVideos(liveVideos);
      if (statusEl) statusEl.innerHTML = `✅ ${liveVideos.length} vídeos e Shorts carregados do canal!`;
    } else {
      renderVideos(fallbackVideos);
      if (statusEl) statusEl.innerHTML = `📺 Exibindo destaques oficiais do canal.`;
    }
  } catch (err) {
    renderVideos(fallbackVideos);
    if (statusEl) statusEl.innerHTML = `📺 Exibindo destaques oficiais do canal.`;
  }
}

function shareSiteWhatsApp() {
  window.open(`https://wa.me/?text=` + encodeURIComponent("Conheça o Portal do canal Conversa de Pescador com Juarez Ribeiro (45 receitas, vídeos de preparo e SOS Cozinha): https://www.youtube.com/channel/UCskD-SwKij7DY4oorlTcGvQ"), '_blank');
}

// Inicialização ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  renderPeixes('todos');
  renderReceitas45('todas');
  loadChannelFeed();
});