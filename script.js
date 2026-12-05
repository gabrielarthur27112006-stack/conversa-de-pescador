/* ========================================================================== */
/* CONVERSA DE PESCADOR — SCRIPT PRINCIPAL (MASTERCLASS ENTERPRISE)          */
/* Canal Oficial: Juarez Ribeiro (@conversadepescador192)                     */
/* Inclui: 18 Espécies de Peixes, 45 Receitas Detalhadas + Adaptações,        */
/* Vídeos Reais de Culinária por Prato, SOS Cozinha Pro & Montador de Traia   */
/* ========================================================================== */

// ==========================================================================
// 1. EFEITO VISUAL DE BOLHAS FLUTUANTES NO HERO
// ==========================================================================
const bubblesContainer = document.getElementById('bubbles-container');
if (bubblesContainer) {
  for (let i = 0; i < 22; i++) {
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

// ==========================================================================
// 2. ANIMAÇÃO DE REVEAL AO ROLAR A PÁGINA (INTERSECTION OBSERVER)
// ==========================================================================
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// ==========================================================================
// 3. ENCICLOPÉDIA COMPLETA DE PEIXES (18 ESPÉCIES DETALHADAS)
// ==========================================================================
const peixesDatabase = [
  // --- BONS PARA CONSUMO (7 ESPÉCIES) ---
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
    descricao: "A Carapeba tem carne doce e delicada; a Tainha forma grandes cardumes costeiros e rende ótimos assados.",
    detalheExtra: "Benefícios: Ótimas fontes de ácidos graxos saudáveis e proteínas completas.",
    rodape: "Respeitar o defeso da Tainha nos meses de reprodução.",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80"
  },

  // --- VENENOSOS E RUIM CONSUMO (6 ESPÉCIES) ---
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

  // --- PROIBIDOS POR LEI / DEFESO (5 ESPÉCIES) ---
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

// ==========================================================================
// 4. LIVRO DE 45 RECEITAS COM GRAMATURAS, VÍDEOS DE CULINÁRIA E ADAPTAÇÕES
// ==========================================================================
const receitas45Database = [
  // --- CATEGORIA: PEIXES (15 RECEITAS) ---
  {
    id: 1,
    cat: "peixes",
    titulo: "Moqueca de Robalo Pernambucana",
    tag: "🐟 Peixe Nobre",
    tempo: "40 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 kg (1.000 g) de postas de Robalo fresco limpas",
      "300 ml de leite de coco natural",
      "2 colheres (sopa) de azeite de dendê (30 ml)",
      "2 colheres (sopa) de azeite de oliva (30 ml)",
      "2 tomates maduros grandes (300 g) em rodelas",
      "1 cebola roxa grande (180 g) em rodelas",
      "1 pimentão verde e 1/2 pimentão vermelho em rodelas",
      "3 dentes de alho amassados",
      "Suco de 1 limão taiti, 1 colher (chá) de sal e coentro fresco a gosto"
    ],
    passos: [
      "Tempere as postas de robalo com o suco de limão, o alho amassado e o sal. Deixe marinar por 15 minutos.",
      "Forre o fundo de uma panela larga com metade das rodelas de cebola, tomate e pimentões regados com azeite de oliva.",
      "Acomode as postas de robalo por cima e cubra com o restante das verduras.",
      "Despeje os 300 ml de leite de coco, tampe a panela e cozinhe em fogo médio por 15 minutos sem mexer com colher.",
      "Adicione as 2 colheres de azeite de dendê e bastante coentro picado, deixe ferver por mais 3 minutos e sirva com arroz branco."
    ],
    adaptacoes: "Não tem panela de barro? Use qualquer panela de alumínio grossa, inox ou frigideira funda com tampa. Não tem espátula de silicone? Balance a panela pelas alças ou use uma colher comum de pau com delicadeza para não quebrar as postas."
  },
  {
    id: 2,
    cat: "peixes",
    titulo: "Peixada Pernambucana Completa com Pirão",
    tag: "🐟 Tradição",
    tempo: "50 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1,5 kg (1.500 g) de postas de Cavala, Cioba ou Robalo",
      "400 ml de leite de coco",
      "3 ovos cozidos descascados",
      "2 batatas inglesas médias (300 g) em rodelas",
      "1 cenoura média (150 g) em rodelas finas",
      "2 tomates, 1 cebola grande e 1 pimentão em rodelas",
      "4 dentes de alho, suco de 2 limões, sal e 1 maço de coentro",
      "1 xícara (chá) de farinha de mandioca fina (140 g) para o pirão"
    ],
    passos: [
      "Tempere as postas de peixe com limão, alho e sal por 20 minutos.",
      "Monte camadas na panela com cebola, tomate, pimentão, batata, cenoura e o peixe por cima.",
      "Adicione os 400 ml de leite de coco e 250 ml de água filtrada. Cozinhe tampado por 20 minutos em fogo médio.",
      "Coloque os ovos cozidos inteiros nos últimos 5 minutos e salpique o coentro.",
      "Para o pirão: retire 2 conchas grandes do caldo coado, leve a uma panelinha em fogo baixo e vá jogando a farinha aos poucos mexendo sem parar até engrossar."
    ],
    adaptacoes: "Sem batedor (fouet) para o pirão? Use um garfo comum ou uma colher de pau mexendo rápido para não empelotar. Sem concha grande? Use uma xícara com cabo para transferir o caldo."
  },
  {
    id: 3,
    cat: "peixes",
    titulo: "Peixe Inteiro Frito Crocante (Papa-Terra / Coró)",
    tag: "🐟 Praia",
    tempo: "30 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "6 a 8 peixes Papa-Terra ou Coró limpos e escamados (aprox. 1,2 kg)",
      "4 dentes de alho amassados",
      "Suco de 2 limões taiti",
      "1 colher (sopa) rasa de sal (15 g) e pimenta-do-reino",
      "100 g de farinha de trigo misturada com 100 g de fubá mimoso",
      "500 ml de óleo vegetal para fritura"
    ],
    passos: [
      "Faça 3 cortes diagonais profundos de cada lado dos peixes para o tempero penetrar bem.",
      "Esfregue o alho, o sal, a pimenta e o limão por dentro e por fora dos peixes e deixe descansar 15 minutos.",
      "Empane os peixes na mistura de farinha de trigo com fubá, batendo o excesso.",
      "Aqueça o óleo em fogo médio-alto e frite 2 peixes por vez por cerca de 4 minutos de cada lado até ficarem bem dourados e crocantes.",
      "Escorra em papel toalha e sirva com rodelas de limão."
    ],
    adaptacoes: "Sem termômetro de óleo? Jogue um palito de fósforo na gordura fria; quando ele acender sozinho, o óleo atingiu a temperatura ideal. Sem papel toalha? Escorra em uma peneira ou escorredor de macarrão limpo."
  },
  {
    id: 4,
    cat: "peixes",
    titulo: "Escabeche de Pescada Dourada",
    tag: "🐟 Clássico",
    tempo: "35 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "800 g de filés ou postas de Pescada",
      "2 cebolas grandes (350 g) cortadas em rodelas",
      "3 dentes de alho fatiados",
      "120 ml (1/2 xícara) de vinagre de maçã ou álcool",
      "60 ml de azeite de oliva",
      "1 pimentão em tiras, 1 colher (chá) de orégano e sal a gosto"
    ],
    passos: [
      "Tempere o peixe com sal e alho e doure os filés em frigideira com metade do azeite. Reserve em uma travessa.",
      "Na mesma frigideira, coloque o restante do azeite e refogue a cebola e o pimentão até murcharem levemente.",
      "Adicione o vinagre e o orégano, deixe levantar fervura por 2 minutos.",
      "Despeje esse molho bem quente por cima dos filés de peixe e sirva."
    ],
    adaptacoes: "Sem frigideira antiaderente? Use uma frigideira comum de alumínio bem aquecida com um fio a mais de óleo para o filé não grudar."
  },
  {
    id: 5,
    cat: "peixes",
    titulo: "Caldeirada de Peixe Costeira",
    tag: "🐟 Caldo Rico",
    tempo: "45 min",
    rendimento: "5 porções",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 kg de peixe firme em postas (Cavala ou Cação)",
      "450 g (3 unidades) de batatas cortadas em cubos médios",
      "2 tomates maduros e 1 cebola grande picados",
      "200 ml de leite de coco",
      "300 ml de água filtrada",
      "3 colheres (sopa) de azeite, cheiro-verde e sal a gosto"
    ],
    passos: [
      "Refogue a cebola, o alho e o tomate no azeite por 3 minutos.",
      "Adicione os cubos de batata e os 300 ml de água, cozinhando tampado por 10 minutos.",
      "Acomode as postas de peixe temperadas com sal e limão, despeje o leite de coco e cozinhe por mais 12 minutos.",
      "Finalize com bastante cheiro-verde picado."
    ],
    adaptacoes: "Sem tábua de corte grande? Use um prato raso firme ou peça o peixe já cortado em postas na peixaria."
  },
  {
    id: 6,
    cat: "peixes",
    titulo: "Filé de Peixe ao Molho Cremoso de Camarão",
    tag: "🐟 Sofisticado",
    tempo: "40 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "800 g (4 filés) de peixe branco (Pescada ou Tilápia)",
      "250 g de camarão pequeno descascado e limpo",
      "200 ml (1 caixinha) de creme de leite",
      "2 colheres (sopa) de manteiga ou azeite",
      "3 dentes de alho picados, suco de 1 limão, sal e cebolinha"
    ],
    passos: [
      "Tempere os filés com limão e sal e grelhe em frigideira untada por 3 minutos de cada lado. Transfira para um prato.",
      "Na mesma frigideira, derreta a manteiga, doure o alho e salteie os camarões por 2 minutos.",
      "Abaixe o fogo, acrescente o creme de leite e a cebolinha, mexendo por 1 minuto.",
      "Cubra os filés grelhados com o molho de camarão e sirva."
    ],
    adaptacoes: "Sem grelha elétrica ou grill? Faça na frigideira comum de casa tampada por 2 minutos para manter o filé suculento."
  },
  {
    id: 7,
    cat: "peixes",
    titulo: "Peixe Assado Inteiro com Ervas e Alho",
    tag: "🐟 Churrasco / Forno",
    tempo: "50 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 peixe inteiro limpo de aprox. 1,5 kg (Cioba, Robalo ou Tainha)",
      "60 g (4 colheres de sopa) de manteiga amolecida",
      "4 dentes de alho bem amassados",
      "Ramos de alecrim, coentro e cebolinha",
      "Suco de 2 limões e 1 colher (sopa) de sal"
    ],
    passos: [
      "Faça 4 cortes profundos na lateral do peixe e tempere por dentro e por fora com limão e sal.",
      "Misture a manteiga com o alho e passe por todo o peixe, colocando as ervas dentro da barriga.",
      "Envolva em papel alumínio e asse em forno pré-aquecido a 200°C (ou na churrasqueira) por 35 minutos.",
      "Abra o papel alumínio e deixe dourar por mais 10 minutos."
    ],
    adaptacoes: "Sem papel alumínio em casa? Asse em uma assadeira untada cobrindo o peixe com rodelas de batata e tomate para não ressecar."
  },
  {
    id: 8,
    cat: "peixes",
    titulo: "Strogonoff Cremoso de Peixe",
    tag: "🐟 Rápido",
    tempo: "25 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "800 g de filé de peixe firme cortado em cubos",
      "200 ml (1 caixinha) de creme de leite",
      "2 colheres (sopa) de extrato de tomate (40 g)",
      "2 colheres (sopa) de catchup",
      "1 cebola média picada, 2 colheres de azeite, sal e batata palha"
    ],
    passos: [
      "Refogue a cebola no azeite até ficar transparente.",
      "Adicione os cubos de peixe temperados com sal e limão e sele por 5 minutos.",
      "Acrescente o extrato de tomate, o catchup e 50 ml de água, misturando delicadamente.",
      "Desligue o fogo, incorpore o creme de leite e sirva com arroz branco e batata palha."
    ],
    adaptacoes: "Sem extrato de tomate? Use 100 ml de molho de tomate pronto tradicional."
  },
  {
    id: 9,
    cat: "peixes",
    titulo: "Ensopado Nordestino de Peixe com Banana-da-Terra",
    tag: "🐟 Raiz",
    tempo: "40 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 kg de postas de peixe",
      "3 bananas-da-terra de vez cortadas em rodelas grossas",
      "2 tomates, 1 cebola e 1 pimentão picados",
      "200 ml de leite de coco e 200 ml de água",
      "Coentro, azeite, limão e sal a gosto"
    ],
    passos: [
      "Cozinhe as rodelas de banana-da-terra em água fervente por 8 minutos e escorra.",
      "Em uma panela larga, refogue tomate, cebola e pimentão no azeite, acomode o peixe e adicione o leite de coco e a água.",
      "Cozinhe por 15 minutos, junte as rodelas de banana cozidas nos últimos 3 minutos e finalize com coentro."
    ],
    adaptacoes: "Sem descascador de legumes? Faça um corte superficial na casca da banana de ponta a ponta com uma faca comum e descole com os dedos."
  },
  {
    id: 10,
    cat: "peixes",
    titulo: "Almôndegas de Peixe ao Molho Sugo",
    tag: "🐟 Diferente",
    tempo: "45 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "800 g de filé de peixe sem espinhas bem picado ou moído",
      "1 ovo inteiro",
      "4 colheres (sopa) de farinha de aveia ou farinha de rosca (50 g)",
      "500 ml de molho de tomate caseiro ou pronto",
      "2 dentes de alho, salsinha picada e sal a gosto"
    ],
    passos: [
      "Misture o peixe picado com o ovo, a farinha, o alho, a salsinha e o sal até dar liga.",
      "Modele bolinhas do tamanho de uma noz e doure levemente em frigideira com um fio de azeite.",
      "Despeje o molho de tomate na panela e deixe cozinhar em fogo baixo por 15 minutos."
    ],
    adaptacoes: "Sem processador ou moedor? Pique o filé de peixe bem fininho na ponta de uma faca comum até formar uma pasta uniforme."
  },
  {
    id: 11,
    cat: "peixes",
    titulo: "Torta Cremosa de Liquidificador de Peixe",
    tag: "🐟 Lanche",
    tempo: "50 min",
    rendimento: "8 fatias",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "240 g (2 xícaras de chá) de farinha de trigo",
      "240 ml (1 xícara de chá) de leite",
      "120 ml (1/2 xícara) de óleo",
      "3 ovos inteiros e 1 colher (sopa) de fermento em pó",
      "500 g de peixe cozido e desfiado refogado com tomate, cebola e azeitonas"
    ],
    passos: [
      "Bata no liquidificador o leite, o óleo, os ovos, a farinha de trigo e uma pitada de sal por 2 minutos. Misture o fermento por último.",
      "Despeje metade da massa em uma assadeira untada, espalhe o recheio de peixe frio e cubra com o restante da massa.",
      "Asse em forno médio a 180°C por 35 minutos até dourar."
    ],
    adaptacoes: "Sem liquidificador? Bata os ovos, o leite e o óleo em uma tigela fundo usando um garfo ou batedor manual, incorporando a farinha aos poucos."
  },
  {
    id: 12,
    cat: "peixes",
    titulo: "Bolinho de Peixe Crocante com Batata",
    tag: "🐟 Petisco",
    tempo: "30 min",
    rendimento: "6 porções (20 unidades)",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "500 g de peixe cozido na água e sal e bem desfiado",
      "300 g (2 unidades médias) de batatas cozidas e espremidas",
      "1 gema de ovo",
      "3 colheres (sopa) de cheiro-verde picado e sal a gosto",
      "100 g de farinha de rosca para empanar e óleo para fritar"
    ],
    passos: [
      "Misture muito bem o peixe desfiado, o purê de batata seco, a gema e os temperos.",
      "Modele os bolinhos com as mãos, passe na farinha de rosca e frite em óleo quente até ficarem dourados."
    ],
    adaptacoes: "Sem espremedor de batatas? Amasse as batatas quentes com um garfo firme ou com o fundo de um copo de vidro resistente."
  },
  {
    id: 13,
    cat: "peixes",
    titulo: "Ceviche Refrescante de Peixe Branco",
    tag: "🐟 Fresco",
    tempo: "20 min",
    rendimento: "3 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "500 g de filé de peixe branco bem fresco (Robalo ou Pescada) em cubos de 1,5 cm",
      "150 ml de suco de limão taiti espremido na hora (aprox. 4 limões)",
      "1 cebola roxa média cortada em fatias bem finas",
      "1/2 pimenta dedo-de-moça picadinha sem sementes",
      "Coentro fresco picado, 1 fio de azeite e sal a gosto"
    ],
    passos: [
      "Coloque os cubos de peixe gelados em uma tigela, tempere com sal e cubra com o suco de limão.",
      "Deixe marinar na geladeira por 15 minutos até o peixe ficar esbranquiçado por fora.",
      "Misture a cebola roxa, a pimenta, o coentro e o azeite e sirva imediatamente."
    ],
    adaptacoes: "Sem tigela de vidro? Use uma vasilha de plástico limpo ou louça (nunca use vasilha de alumínio, pois o limão reage com o metal)."
  },
  {
    id: 14,
    cat: "peixes",
    titulo: "Salada Tropical de Peixe Desfiado com Manga",
    tag: "🐟 Leve",
    tempo: "25 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "400 g de peixe cozido no vapor ou grelhado e desfiado em lascas",
      "1 manga tommy firme cortada em cubos",
      "1 pé de alface americana rasgada",
      "150 g de tomate-cereja cortados ao meio",
      "3 colheres (sopa) de azeite, suco de 1 limão e sal"
    ],
    passos: [
      "Em uma travessa, disponha as folhas de alface.",
      "Espalhe as lascas de peixe frio, os cubos de manga e os tomates.",
      "Regue com o molho batido de azeite, limão e sal na hora de servir."
    ],
    adaptacoes: "Sem saladeira funda? Monte em pratos rasos individuais ou em uma travessa comum de servir."
  },
  {
    id: 15,
    cat: "peixes",
    titulo: "Escondidinho de Peixe com Purê de Macaxeira",
    tag: "🐟 Família",
    tempo: "55 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 kg de macaxeira (mandioca) cozida e amassada",
      "200 ml de leite e 2 colheres (sopa) de manteiga para o purê",
      "800 g de peixe desfiado refogado com tomate, cebola e cheiro-verde",
      "150 g de queijo muçarela ralado para gratinar"
    ],
    passos: [
      "Prepare um purê liso levando a macaxeira amassada ao fogo com leite, manteiga e sal.",
      "Em um refratário, coloque metade do purê, espalhe todo o refogado de peixe e cubra com o restante do purê.",
      "Polvilhe o queijo muçarela e leve ao forno a 200°C por 20 minutos até borbulhar e dourar."
    ],
    adaptacoes: "Sem refratário de vidro? Monte e asse normalmente dentro de uma forma de bolo ou assadeira pequena de alumínio."
  },

  // --- CATEGORIA: CAMARÃO (10 RECEITAS) ---
  {
    id: 16,
    cat: "camarao",
    titulo: "Camarão Crocante no Azeite e Alho Dourado",
    tag: "🦐 Petisco",
    tempo: "15 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de camarão grande limpo (sem a tripa dorsal)",
      "8 dentes de alho cortados em lâminas finas",
      "60 ml (4 colheres de sopa) de azeite extravirgem",
      "1 colher (sopa) de manteiga gelada (20 g)",
      "1 colher (chá) de páprica defumada, suco de 1 limão, sal e coentro"
    ],
    passos: [
      "Tempere os camarões secos com sal, páprica e limão apenas 10 minutos antes de fritar.",
      "Aqueça bem uma frigideira larga com azeite em fogo alto e sele os camarões por 2 minutos de cada lado.",
      "Abaixe o fogo, junte a manteiga e o alho laminado, mexendo por 1 minuto até dourar sem queimar.",
      "Finalize com coentro picado e sirva."
    ],
    adaptacoes: "Sem frigideira grande? Frite os camarões em 2 ou 3 levas pequenas para não juntar água na panela."
  },
  {
    id: 17,
    cat: "camarao",
    titulo: "Bobó de Camarão Cremoso na Mandioca",
    tag: "🦐 Culinária Raiz",
    tempo: "55 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de camarão descascado e limpo",
      "800 g de macaxeira descascada e cozida",
      "400 ml de leite de coco",
      "2 colheres (sopa) de azeite de dendê (30 ml)",
      "2 tomates, 1 cebola, 1 pimentão, 4 dentes de alho e coentro"
    ],
    passos: [
      "Bata a macaxeira cozida com o leite de coco e 200 ml da água do cozimento até obter um creme liso.",
      "Refogue a cebola, o alho, o tomate e o pimentão no azeite. Adicione os camarões temperados e cozinhe por 3 minutos.",
      "Despeje o creme de macaxeira na panela com os camarões, mexa em fogo baixo por 5 minutos e finalize com dendê e coentro."
    ],
    adaptacoes: "Sem liquidificador para bater a macaxeira? Passe a mandioca cozida por uma peneira grossa ou amasse muito bem com garfo."
  },
  {
    id: 18,
    cat: "camarao",
    titulo: "Camarão Cremoso na Moranga",
    tag: "🦐 Festa",
    tempo: "1h 15 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 abóbora moranga média (aprox. 2 kg)",
      "800 g de camarão limpo",
      "200 g (1 copo) de requeijão cremoso",
      "200 ml de creme de leite",
      "2 tomates picados, 1 cebola, 3 dentes de alho, azeite e cheiro-verde"
    ],
    passos: [
      "Abra uma tampa no topo da moranga, retire as sementes, tempere por dentro com sal e envolva em papel alumínio.",
      "Asse no forno a 200°C por 50 minutos até a polpa ficar macia.",
      "Refogue o camarão com alho, cebola e tomate por 3 minutos. Junte o creme de leite e o requeijão.",
      "Despeje o creme de camarão dentro da moranga quente e leve ao forno por mais 10 minutos."
    ],
    adaptacoes: "Sem forno grande? Cozinhe a moranga cortada em pedaços grandes no vapor usando uma panela comum com escorredor de macarrão."
  },
  {
    id: 19,
    cat: "camarao",
    titulo: "Camarão ao Alho e Óleo Tradicional de Praia",
    tag: "🦐 Bar",
    tempo: "15 min",
    rendimento: "3 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "500 g de camarão inteiro com casca (limpo nas costas)",
      "6 dentes de alho bem picados",
      "100 ml de óleo de soja ou azeite",
      "1 colher (chá) de sal e suco de 1 limão"
    ],
    passos: [
      "Tempere o camarão com sal e limão.",
      "Aqueça o óleo em fogo alto e frite o alho rapidamente sem deixar escurecer demais.",
      "Jogue os camarões na panela e mexa constantemente por 4 minutos até mudarem de cor e ficarem rosados."
    ],
    adaptacoes: "Sem espremedor de alho? Amasse os dentes de alho na tábua usando a lateral larga de uma faca comum com uma pitada de sal."
  },
  {
    id: 20,
    cat: "camarao",
    titulo: "Arroz de Camarão Molhadinho",
    tag: "🦐 Prato Único",
    tempo: "35 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "500 g de camarão limpo",
      "350 g (2 xícaras) de arroz branco já cozido",
      "340 g (1 sachê ou lata) de molho de tomate",
      "150 g de ervilha fresca ou em lata",
      "1 cebola picada, 3 dentes de alho, azeite e cheiro-verde"
    ],
    passos: [
      "Refogue a cebola e o alho no azeite, junte os camarões temperados e salteie por 2 minutos.",
      "Adicione o molho de tomate e 100 ml de água, deixando ferver por 3 minutos.",
      "Misture o arroz cozido, a ervilha e o cheiro-verde, mexendo até ficar bem cremoso e úmido."
    ],
    adaptacoes: "Ideal para reaproveitar arroz pronto que sobrou na geladeira."
  },
  {
    id: 21,
    cat: "camarao",
    titulo: "Camarão Empanado Super Crocante",
    tag: "🦐 Petisco",
    tempo: "25 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "800 g de camarão grande descascado (mantendo a pontinha do rabo)",
      "2 ovos inteiros batidos",
      "120 g (1 xícara) de farinha de trigo",
      "150 g (1 xícara) de farinha de rosca ou panko",
      "Sal, limão, pimenta-do-reino e 500 ml de óleo para fritar"
    ],
    passos: [
      "Tempere os camarões com sal, pimenta e limão.",
      "Passe cada camarão primeiro na farinha de trigo, depois no ovo batido e por último na farinha de rosca apertando levemente.",
      "Frite em óleo quente por 2 a 3 minutos até dourarem por igual."
    ],
    adaptacoes: "Sem farinha de rosca em casa? Bata 10 biscoitos tipo cream cracker no liquidificador ou esfarele dentro de um saco plástico limpo."
  },
  {
    id: 22,
    cat: "camarao",
    titulo: "Escondidinho de Camarão com Requeijão",
    tag: "🦐 Gratinado",
    tempo: "50 min",
    rendimento: "5 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de batata inglesa cozida e espremida",
      "700 g de camarão limpo refogado com 2 tomates e 1 cebola",
      "200 g de requeijão cremoso",
      "100 g de queijo parmesão ou muçarela ralado"
    ],
    passos: [
      "Faça um purê macio misturando a batata quente com 1 colher de manteiga, 100 ml de leite e sal.",
      "Misture o requeijão ao refogado de camarão já pronto.",
      "Coloque metade do purê em uma travessa, recheie com o camarão cremoso, cubra com o restante do purê e queijo ralado, levando ao forno para gratinar."
    ],
    adaptacoes: "Sem batedeira ou espremedor? Amasse as batatas ainda quentes com um garfo grande diretamente na panela."
  },
  {
    id: 23,
    cat: "camarao",
    titulo: "Espaguete com Camarão ao Molho Sugo",
    tag: "🦐 Massa",
    tempo: "30 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "500 g de macarrão tipo espaguete",
      "500 g de camarão limpo",
      "600 ml de molho de tomate pelati ou tradicional",
      "4 dentes de alho picados, 3 colheres de azeite e folhas de manjericão"
    ],
    passos: [
      "Cozinhe o espaguete em água fervente com sal até ficar al dente.",
      "Enquanto isso, doure o alho no azeite, salteie os camarões por 2 minutos e despeje o molho de tomate.",
      "Escorra o macarrão e misture diretamente na panela do molho com manjericão fresco."
    ],
    adaptacoes: "Sem panela alta para cozinhar o espaguete inteiro? Quebre o macarrão ao meio antes de colocar na água."
  },
  {
    id: 24,
    cat: "camarao",
    titulo: "Salpicão Refrescante de Camarão",
    tag: "🦐 Gelado",
    tempo: "30 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "500 g de camarão cozido no vapor com sal e picado",
      "150 g de batata palha crocante",
      "1 lata de milho verde e 1 lata de ervilha escorridos",
      "1 cenoura ralada fina",
      "250 g (1 pote pequeno) de maionese e salsinha picada"
    ],
    passos: [
      "Em uma tigela grande, misture o camarão frio, o milho, a ervilha, a cenoura ralada, a salsinha e a maionese.",
      "Leve à geladeira por 20 minutos e cubra com a batata palha na hora de servir."
    ],
    adaptacoes: "Sem ralador de cenoura? Pique a cenoura em tirinhas bem finas usando uma faca comum."
  },
  {
    id: 25,
    cat: "camarao",
    titulo: "Quiche Cremosa de Camarão",
    tag: "🦐 Fina",
    tempo: "1h",
    rendimento: "6 fatias",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "250 g de farinha de trigo e 125 g de manteiga gelada (para a massa)",
      "400 g de camarão refogado com alho e cebola",
      "3 ovos inteiros batidos com 200 ml de creme de leite",
      "100 g de queijo gruyère ou muçarela ralado e sal"
    ],
    passos: [
      "Misture a farinha com a manteiga até virar farofa, adicione 2 colheres de água gelada e forre o fundo e as laterais de uma forma.",
      "Espalhe o camarão refogado sobre a massa e despeje a mistura de ovos, creme de leite e queijo.",
      "Asse em forno pré-aquecido a 180°C por 35 minutos até dourar."
    ],
    adaptacoes: "Sem forma de fundo falso? Use qualquer assadeira redonda ou refratário untado com manteiga e farinha."
  },

  // --- CATEGORIA: MARISCOS E CARANGUEJO (10 RECEITAS) ---
  {
    id: 26,
    cat: "mariscos",
    titulo: "Caranguejo no Leite de Coco e Coentro (Olinda)",
    tag: "🦀 Tradicional",
    tempo: "45 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "12 caranguejos-uçá bem lavados e escovados",
      "400 ml de leite de coco fresco",
      "2 tomates maduros, 1 cebola grande e 1 pimentão picados",
      "5 dentes de alho amassados",
      "1 maço de coentro e cebolinha, suco de 2 limões, sal e 500 ml de água"
    ],
    passos: [
      "Refogue o alho, a cebola, o tomate e o pimentão em uma panela funda com 2 colheres de azeite.",
      "Acomode os caranguejos limpos na panela, tempere com limão e sal, e despeje o leite de coco e a água.",
      "Tampe e cozinhe em fogo médio-alto por 25 minutos, balançando a panela ocasionalmente. Finalize com coentro fresco."
    ],
    adaptacoes: "Não tem um caldeirão gigante em casa? Divida os caranguejos e os temperos igualmente em duas panelas comuns grandes."
  },
  {
    id: 27,
    cat: "mariscos",
    titulo: "Lagosta Aberta na Manteiga de Alho e Limão",
    tag: "🦞 Sofisticada",
    tempo: "25 min",
    rendimento: "2 porções",
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "2 caudas de lagosta grandes limpas (aprox. 300 g cada)",
      "60 g (4 colheres de sopa) de manteiga de garrafa ou sem sal",
      "4 dentes de alho bem picadinhos",
      "Suco de 1 limão siciliano ou taiti, salsinha e sal"
    ],
    passos: [
      "Corte a casca superior da cauda no sentido do comprimento e puxe a carne delicadamente para repousar sobre a casca.",
      "Tempere com sal e limão e sele a carne na frigideira com manteiga por 3 minutos.",
      "Vire com a casca para baixo, junte o alho e a manteiga restante, regando a carne com uma colher por mais 4 minutos."
    ],
    adaptacoes: "Sem tesoura culinária? Use uma faca comum de ponta firme apoiando a lagosta sobre uma tábua."
  },
  {
    id: 28,
    cat: "mariscos",
    titulo: "Sururu ao Leite de Coco Nordestino",
    tag: "🐚 Nordeste",
    tempo: "30 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de sururu desconchado e bem lavado",
      "200 ml de leite de coco",
      "1 colher (sopa) de azeite de dendê",
      "2 tomates, 1 cebola, 3 dentes de alho, suco de 1 limão, coentro e sal"
    ],
    passos: [
      "Lave o sururu delicadamente com água e suco de limão para retirar qualquer resíduo de areia.",
      "Refogue os temperos picados no azeite e dendê por 3 minutos.",
      "Adicione o sururu e o leite de coco, deixe ferver por 8 minutos e finalize com coentro."
    ],
    adaptacoes: "Sem peneira fina para lavar o sururu? Lave dentro de um escorredor de arroz ou macarrão comum."
  },
  {
    id: 29,
    cat: "mariscos",
    titulo: "Casquinha de Siri Gratinada",
    tag: "🦀 Petisco",
    tempo: "35 min",
    rendimento: "6 unidades",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "500 g de carne de siri catada e limpa",
      "150 ml de leite de coco",
      "1 tomate picado sem sementes, 1 cebola picada e 2 dentes de alho",
      "50 g de farinha de rosca e 50 g de queijo parmesão ralado"
    ],
    passos: [
      "Refogue o alho, a cebola e o tomate no azeite, acrescente a carne de siri e o leite de coco, cozinhando até secar levemente.",
      "Distribua nas conchas de siri, polvilhe farinha de rosca e queijo parmesão e gratine no forno por 15 minutos."
    ],
    adaptacoes: "Não tem conchas naturais de siri? Asse em forminhas de empada de alumínio, xícaras refratárias ou ramequins pequenos."
  },
  {
    id: 30,
    cat: "mariscos",
    titulo: "Ostras Frescas Naturais ao Limão",
    tag: "🐚 Cruas",
    tempo: "15 min",
    rendimento: "2 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "12 ostras frescas vivas na concha",
      "2 limões taiti cortados em gomos",
      "Gelo picado para servir e molho de pimenta a gosto"
    ],
    passos: [
      "Lave bem as conchas por fora com escova limpa.",
      "Abra a junta da ostra com cuidado, solte o músculo interno e sirva imediatamente sobre cama de gelo com limão."
    ],
    adaptacoes: "Sem abridor profissional de ostras? Enrole a ostra em um pano de prato dobrado para proteger a mão e use uma faca curta de ponta arredondada."
  },
  {
    id: 31,
    cat: "mariscos",
    titulo: "Mexilhões ao Vinho Branco e Alho",
    tag: "🐚 Sofisticado",
    tempo: "25 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de mexilhões frescos na concha bem escovados",
      "200 ml de vinho branco seco",
      "4 dentes de alho picados e 30 g de manteiga",
      "Cebolinha picada e pimenta-do-reino"
    ],
    passos: [
      "Derreta a manteiga em panela funda e doure levemente o alho.",
      "Jogue os mexilhões e o vinho branco, tampe imediatamente e cozinhe em fogo alto por 5 minutos até todas as conchas abrirem.",
      "Descarte as conchas que não abrirem e sirva com cebolinha."
    ],
    adaptacoes: "Sem vinho branco em casa? Substitua por 180 ml de água filtrada misturada com 2 colheres de vinagre de maçã e suco de meio limão."
  },
  {
    id: 32,
    cat: "mariscos",
    titulo: "Arroz de Polvo à Portuguesa",
    tag: "🐙 Português",
    tempo: "1h",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de polvo limpo",
      "350 g (2 xícaras) de arroz agulhinha ou carolino",
      "1 cebola grande, 4 dentes de alho e 2 tomates picados",
      "60 ml de azeite extravirgem e 1 maço de coentro"
    ],
    passos: [
      "Cozinhe o polvo inteiro em água com 1 cebola por 35 minutos até ficar macio. Reserve a água roxa do cozimento e corte o polvo em rodelas.",
      "Refogue alho, cebola e tomate no azeite, junte o arroz e 800 ml do caldo do polvo.",
      "Quando o arroz estiver quase cozido, misture o polvo cortado e finalize com muito coentro."
    ],
    adaptacoes: "Sem panela de pressão para amaciar o polvo? Cozinhe em panela comum tampada com 1 rolha de cortiça limpa dentro da água (ajuda a amaciar as fibras)."
  },
  {
    id: 33,
    cat: "mariscos",
    titulo: "Lula Recheada Grelhada no Azeite",
    tag: "🦑 Especial",
    tempo: "40 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "4 tubos de lula grandes limpos",
      "250 g de camarão picadinho refogado com alho e salsinha (recheio)",
      "3 colheres (sopa) de azeite, suco de 1 limão e sal"
    ],
    passos: [
      "Recheie cada tubo de lula com o camarão refogado deixando 2 cm livres na ponta e feche com palito.",
      "Grelhe em frigideira quente com azeite por 3 minutos de cada lado sem passar do ponto."
    ],
    adaptacoes: "Sem palito de dente de madeira? Feche a ponta da lula dando um ponto simples com linha de costura branca limpa."
  },
  {
    id: 34,
    cat: "mariscos",
    titulo: "Patola de Caranguejo Salteada no Alho e Óleo",
    tag: "🦀 Boteco",
    tempo: "20 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "1 kg de patolas de caranguejo pré-cozidas e levemente trincadas",
      "6 dentes de alho picados",
      "60 ml de azeite de oliva, sal e limão"
    ],
    passos: [
      "Aqueça o azeite em frigideira larga e doure o alho.",
      "Adicione as patolas e salteie por 5 minutos em fogo alto para aquecer por dentro e absorver o sabor do alho."
    ],
    adaptacoes: "Sem martelinho próprio para quebrar as patolas? Dê uma batida leve na casca usando as costas (parte cega) de uma faca pesada."
  },
  {
    id: 35,
    cat: "mariscos",
    titulo: "Torta Festiva de Frutos do Mar",
    tag: "🥧 Festiva",
    tempo: "55 min",
    rendimento: "8 fatias",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "300 g de farinha de trigo e 150 g de manteiga (massa)",
      "500 g de mix de frutos do mar (camarão, lula e marisco)",
      "200 ml de creme de leite, 100 g de requeijão, tomate, cebola e coentro"
    ],
    passos: [
      "Prepare a massa podre e forre uma assadeira.",
      "Refogue os frutos do mar com temperos por 4 minutos, junte o creme de leite e o requeijão.",
      "Recheie a massa e asse a 180°C por 35 minutos."
    ],
    adaptacoes: "Sem rolo de abrir massa? Use uma garrafa de vidro lisa bem lavada ou abra pressionando com a palma das mãos."
  },

  // --- CATEGORIA: ESPECIAIS E CALDOS (10 RECEITAS) ---
  {
    id: 36,
    cat: "especiais",
    titulo: "Caldo de Peixe Revigorante Picante",
    tag: "🍲 Revigorante",
    tempo: "40 min",
    rendimento: "5 porções",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "1 kg de peixes com espinha ou cabeça de peixe nobre",
      "300 g de batata e 300 g de macaxeira descascadas",
      "1 pimenta dedo-de-moça, 4 dentes de alho, 1 cebola e cheiro-verde"
    ],
    passos: [
      "Cozinhe o peixe com a batata e a macaxeira em 1,5 litro de água por 25 minutos.",
      "Retire as espinhas grandes, bata o caldo com os legumes no liquidificador e coe.",
      "Volte ao fogo com alho refogado, pimenta e cheiro-verde, fervendo por 5 minutos."
    ],
    adaptacoes: "Sem peneira fina para coar? Passe o caldo por um escorredor forrado com um pano de prato limpo e fino."
  },
  {
    id: 37,
    cat: "especiais",
    titulo: "Pirão Cremoso de Ostra Fresca",
    tag: "🍲 Acompanhamento",
    tempo: "25 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "500 ml de caldo de peixe temperado",
      "20 ostras frescas sem casca picadas",
      "120 g (1 xícara) de farinha de mandioca fina",
      "2 dentes de alho, 1 cebola picada e 2 colheres de azeite"
    ],
    passos: [
      "Refogue o alho e a cebola no azeite, despeje o caldo de peixe e deixe ferver.",
      "Junte as ostras picadas e vá polvilhando a farinha de mandioca aos poucos mexendo sem parar até engrossar."
    ],
    adaptacoes: "Sem fouet? Use um garfo comum mexendo rapidamente."
  },
  {
    id: 38,
    cat: "especiais",
    titulo: "Arroz de Forno Gratinado com Peixe",
    tag: "🍚 Prato Único",
    tempo: "45 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "500 g (3 xícaras) de arroz branco cozido",
      "500 g de peixe cozido desfiado",
      "1 lata de milho e ervilha, 200 ml de molho de tomate e 150 g de muçarela ralada"
    ],
    passos: [
      "Misture o arroz com o peixe desfiado, o milho, a ervilha e o molho de tomate.",
      "Transfira para uma assadeira, cubra com queijo e leve ao forno para gratinar por 15 minutos."
    ],
    adaptacoes: "Sem queijo para gratinar? Misture 3 colheres de farinha de rosca com 1 colher de manteiga derretida e espalhe por cima para ficar crocante."
  },
  {
    id: 39,
    cat: "especiais",
    titulo: "Molho Tártaro Caseiro do Pescador",
    tag: "🥣 Acompanhamento",
    tempo: "10 min",
    rendimento: "1 tigela (300 g)",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "250 g (1 pote) de maionese de boa qualidade",
      "3 colheres (sopa) de picles picadinho",
      "1 colher (sopa) de cebola bem picada, 2 colheres de salsinha e suco de meio limão"
    ],
    passos: [
      "Misture todos os ingredientes em uma tigela até ficar homogêneo.",
      "Mantenha na geladeira por 15 minutos antes de servir com peixe frito ou camarão."
    ],
    adaptacoes: "Sem picles em conserva? Use azeitonas verdes picadinhas ou pepino comum bem picado."
  },
  {
    id: 40,
    cat: "especiais",
    titulo: "Vinagrete Especial de Polvo",
    tag: "🥗 Entrada",
    tempo: "20 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "300 g de tentáculos de polvo cozidos cortados em rodelas finas",
      "2 tomates sem sementes, 1 cebola roxa e 1/2 pimentão em cubinhos",
      "60 ml de azeite extravirgem, 30 ml de vinagre, coentro e sal"
    ],
    passos: [
      "Misture o polvo frio com todos os legumes picados.",
      "Tempere com azeite, vinagre, sal e coentro fresco."
    ],
    adaptacoes: "Sem tigela de salada? Misture e sirva em uma travessa comum ou prato fundo."
  },
  {
    id: 41,
    cat: "especiais",
    titulo: "Farofa Crocante de Camarão na Manteiga",
    tag: "🌾 Guarnição",
    tempo: "20 min",
    rendimento: "6 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "300 g de camarão sete-barbas ou pequeno limpo",
      "280 g (2 xícaras) de farinha de mandioca torrada",
      "50 g (3 colheres de sopa) de manteiga, 3 dentes de alho, 1 cebola e cheiro-verde"
    ],
    passos: [
      "Derreta a manteiga, doure o alho e a cebola e salteie os camarões por 3 minutos.",
      "Abaixe o fogo, adicione a farinha de mandioca e mexa por 4 minutos até tostar."
    ],
    adaptacoes: "Sem manteiga? Faça com margarina ou azeite de oliva."
  },
  {
    id: 42,
    cat: "especiais",
    titulo: "Purê Aveludado de Mandioca com Alho-Poró",
    tag: "🥔 Acompanhamento",
    tempo: "30 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "800 g de mandioca cozida sem o fio central",
      "1 talo de alho-poró fatiado fino",
      "40 g de manteiga e 200 ml de leite integral"
    ],
    passos: [
      "Amasse a mandioca cozida com a manteiga e o leite em fogo baixo até ficar cremosa.",
      "Doure o alho-poró em 1 colher de manteiga e misture ao purê."
    ],
    adaptacoes: "Sem alho-poró? Substitua por cebolinha verde fatiada ou cebola roxa caramelizada."
  },
  {
    id: 43,
    cat: "especiais",
    titulo: "Patê Cremoso de Peixe para Torradas",
    tag: "🍞 Entrada",
    tempo: "10 min",
    rendimento: "1 pote (350 g)",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "200 g de peixe cozido ou assado bem desfiado",
      "200 g de maionese ou cream cheese",
      "2 colheres (sopa) de cebolinha picada, gotas de limão e sal"
    ],
    passos: [
      "Misture todos os ingredientes com um garfo até virar uma pasta cremosa.",
      "Sirva gelado."
    ],
    adaptacoes: "Sem torradas prontas? Corte pão francês ou pão de forma em fatias e toste rapidamente na frigideira seca."
  },
  {
    id: 44,
    cat: "especiais",
    titulo: "Creme Quente de Camarão com Batata",
    tag: "🥣 Inverno",
    tempo: "40 min",
    rendimento: "4 porções",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    ingredientes: [
      "400 g de camarão limpo",
      "600 g (4 unidades) de batatas cozidas",
      "200 ml de creme de leite, 3 dentes de alho, azeite e cheiro-verde"
    ],
    passos: [
      "Bata as batatas cozidas com 500 ml da água do cozimento até formar um creme.",
      "Refogue o camarão no alho e azeite, despeje o creme de batata e o creme de leite, fervendo por 5 minutos."
    ],
    adaptacoes: "Sem liquidificador para bater a batata? Amasse as batatas bem fininhas com um garfo na própria panela."
  },
  {
    id: 45,
    cat: "especiais",
    titulo: "Creme de Alho Especial para Peixe Frito",
    tag: "🧄 Acompanhamento",
    tempo: "10 min",
    rendimento: "1 molheira (250 ml)",
    img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80",
    ingredientes: [
      "6 dentes de alho descascados e aferventados por 3 minutos",
      "120 ml de óleo vegetal gelado ou azeite",
      "Suco de 1 limão e 1/2 colher (chá) de sal"
    ],
    passos: [
      "Coloque o alho aferventado, o sal e o limão no liquidificador.",
      "Bata despejando o óleo em fio contínuo pela tampa até ganhar consistência de maionese cremosa."
    ],
    adaptacoes: "Sem liquidificador? Amasse o alho cozido até virar pasta e misture vigorosamente com 150 g de maionese pronta e limão."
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
  if (btn) {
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

  // Link direto para vídeos reais de culinária ensinando a preparar ESTA receita específica
  const videoBtn = document.getElementById('modal-recipe-video-link');
  if (videoBtn) {
    const buscaReceita = encodeURIComponent(`Receita como fazer ${r.titulo} passo a passo`);
    videoBtn.href = `https://www.youtube.com/results?search_query=${buscaReceita}`;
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

// ==========================================================================
// 5. SOS COZINHA PRO (TIRA-DÚVIDAS INTERATIVO E CHAT DE SUPORTE)
// ==========================================================================
function mostrarDuvida(tipo) {
  const resp = document.getElementById('resposta-duvida');
  if (!resp) return;
  if (tipo === 1) {
    resp.innerHTML = "<strong>💡 A comida ficou salgada demais! E agora?</strong><br>Descasque <strong>1 batata inglesa crua inteira</strong> e jogue na panela fervendo por 10 minutos (ela absorve o excesso de sal do caldo). Se for peixe grelhado ou frito, esprema gotas de limão por cima e sirva com arroz sem sal.";
  } else if (tipo === 2) {
    resp.innerHTML = "<strong>💡 Como tirar o cheiro forte de peixe?</strong><br>Lave o peixe em água corrente e deixe de molho por 10 minutos em água com <strong>suco de 1 limão espremido</strong> ou em <strong>leite fresco</strong> antes de temperar. Enxágue rapidamente e tempere normalmente.";
  } else if (tipo === 3) {
    resp.innerHTML = "<strong>💡 O pirão empelotou na panela!</strong><br>Desligue o fogo imediatamente, passe o caldo com os pelotões por uma peneira fina ou bata rapidamente no liquidificador. Depois volte para a panela em fogo baixo mexendo sempre com um garfo ou fouet.";
  }
}

function enviarDuvidaUsuario() {
  const input = document.getElementById('input-duvida-usuario');
  const chatResp = document.getElementById('resposta-chat-usuario');
  if (!input || !chatResp) return;

  const pergunta = input.value.trim();
  if (!pergunta) return;

  const pLower = pergunta.toLowerCase();
  let respostaTecnica = "Mantenha o fogo médio para não ressecar a carne do peixe, acerte a acidez com limão fresco e prove o sal aos poucos.";

  if (pLower.includes("forno") || pLower.includes("tempo")) {
    respostaTecnica = "Filés finos levam cerca de 15 a 20 minutos a 200°C. Peixes inteiros grandes (1,5 kg) levam cerca de 35 minutos cobertos com papel alumínio + 10 minutos abertos para dourar.";
  } else if (pLower.includes("queim") || pLower.includes("grud")) {
    respostaTecnica = "Não raspe o fundo queimado da panela! Transfira imediatamente o peixe e o caldo limpo de cima para outra panela limpa, adicione um pouco de leite de coco ou água morna e ajuste o tempero.";
  } else if (pLower.includes("camar")) {
    respostaTecnica = "O camarão cozinha em 2 a 3 minutos de cada lado. Se ele fechar formando um 'C', está perfeito e macio; se fechar formando um 'O' apertado, passou do ponto e ficou borrachudo.";
  } else if (pLower.includes("sal")) {
    respostaTecnica = "Coloque 1 batata crua descascada dentro do caldo fervendo por 10 minutos para sugar o excesso de sal, ou acrescente mais leite de coco sem sal.";
  }

  chatResp.classList.remove('hidden');
  chatResp.style.display = "block";
  chatResp.innerHTML = `🤖 <strong>Chef do Pescador responde sobre "<em>${pergunta}</em>":</strong><br>${respostaTecnica}`;
  input.value = "";
}

// ==========================================================================
// 6. MONTADOR INTELIGENTE DE TRAIA DE PESCA
// ==========================================================================
const traiaDados = {
  praia: {
    vara: "Vara de Praia (Surfcasting) 3,90m a 4,20m • Casting 100g–200g",
    molinete: "Molinete Long Cast tamanho 5000 a 7000",
    linha: "Monofilamento 0,25mm + líder 0,50mm • Anzol Maruseigo nº 12 a 16",
    chumbo: "Pirâmide ou Garatéia 100g a 130g",
    isca: "Camarão descascado, corrupto vivo, tatuíra ou sardinha"
  },
  mangue: {
    vara: "Vara leve de carbono 1,80m a 2,10m • 12 a 20 lbs",
    molinete: "Molinete 2500/3000 ou Carretilha perfil baixo",
    linha: "Multifilamento 0,18mm + Líder Fluorcarbono 0,40mm",
    chumbo: "Chumbo oliva 10g a 20g ou Jig Head",
    isca: "Camarão vivo, soft artificial ou plug de meia-água"
  },
  noturna: {
    vara: "Vara 3,60m a 4,20m com ponteira fluorescente / Starlight",
    molinete: "Molinete 5000 a 8000 com fricção regulada",
    linha: "Linha 0,35mm a 0,40mm + encastoado",
    chumbo: "Chumbo pirâmide 120g para travar na areia",
    isca: "Sardinha inteira, lula ou camarão fresco"
  },
  embarcado: {
    vara: "Vara curta 1,65m a 1,95m • 20 a 40 lbs",
    molinete: "Molinete 4000/5000 ou Carretilha perfil alto",
    linha: "Multifilamento 0,28mm + Líder 0,55mm • Anzol Circle Hook",
    chumbo: "Chumbo oliva ou bola 40g a 100g",
    isca: "Manjuba, sardinha ou jumping jig"
  }
};

function calcularTraia() {
  const selectEl = document.getElementById('calc-ambiente');
  const resEl = document.getElementById('resultado-traia');
  if (!selectEl || !resEl) return;

  const tipo = selectEl.value;
  const d = traiaDados[tipo];
  resEl.innerHTML = `
    <p><strong class="text-cyan-400">🎣 Vara Ideal:</strong> ${d.vara}</p>
    <p><strong class="text-cyan-400">⚙️ Molinete/Carretilha:</strong> ${d.molinete}</p>
    <p><strong class="text-cyan-400">🧵 Linha & Anzol:</strong> ${d.linha}</p>
    <p><strong class="text-cyan-400">⚓ Chumbada:</strong> ${d.chumbo}</p>
    <p><strong class="text-amber-400">🦐 Melhores Iscas:</strong> ${d.isca}</p>
  `;
}

// ==========================================================================
// 7. COMPARTILHAMENTO NO WHATSAPP
// ==========================================================================
function shareSiteWhatsApp() {
  const texto = encodeURIComponent("🎣 Conheça o Portal Oficial do canal *Conversa de Pescador com Juarez Ribeiro* (816 inscritos)! 45 receitas detalhadas com vídeos de preparo, guia de peixes e pescarias em Itamaracá e Olinda: https://www.youtube.com/@conversadepescador192");
  window.open(`https://wa.me/?text=${texto}`, '_blank');
}

function copiarTextoDivulgacao() {
  const textoEl = document.getElementById('texto-divulgacao');
  const texto = textoEl ? textoEl.innerText.trim() : "Conheça o Portal Oficial Conversa de Pescador: https://www.youtube.com/@conversadepescador192";
  navigator.clipboard.writeText(texto).then(() => {
    const btn = document.getElementById('btn-copiar');
    if (btn) {
      btn.innerText = "✅ Convite Copiado!";
      setTimeout(() => { btn.innerText = "📋 Copiar Convite"; }, 2500);
    }
  });
}

// ==========================================================================
// 8. CONEXÃO YOUTUBE COM VÍDEOS E CAPAS REAIS DO CANAL (@conversadepescador192)
// ==========================================================================
const CHANNEL_ID = "UCskD-SwKij7DY4oorlTcGvQ";
const CHANNEL_URL = "https://www.youtube.com/@conversadepescador192";

const fallbackVideos = [
  {
    title: "PESCARIA E ENCONTRO DE YOUTUBERS NA ILHA DE ITAMARACÁ",
    local: "Ilha de Itamaracá - PE",
    date: "23:05 • Vídeo Real do Canal",
    thumb: "https://i.ytimg.com/vi/BBxCkrhTysI/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=BBxCkrhTysI"
  },
  {
    title: "PESCARIA ENTRE AMIGOS NA ILHA DE ITAMARACÁ — MUITA RESENHA E PEIXE",
    local: "Ilha de Itamaracá - PE",
    date: "Vídeo Real do Canal",
    thumb: "https://i.ytimg.com/vi/hT_cBOVLYAU/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=hT_cBOVLYAU"
  },
  {
    title: "PESCARIA DE VARA EM CASA CAIADA — OLINDA PE",
    local: "Casa Caiada, Olinda - PE",
    date: "25:34 • Vídeo Real do Canal",
    thumb: "https://i.ytimg.com/vi/DlFyqQNScws/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=DlFyqQNScws"
  },
  {
    title: "PESCARIA NA BEIRA MAR DE OLINDA",
    local: "Beira Mar, Olinda - PE",
    date: "Vídeo Real do Canal",
    thumb: "https://i.ytimg.com/vi/7vcagzP3np4/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=7vcagzP3np4"
  },
  {
    title: "PICADINHO DE CHARQUE — Hoje tem Cozinha do Pescador",
    local: "Olinda - PE",
    date: "Culinária Real do Canal",
    thumb: "https://i.ytimg.com/vi/xt7FoJHd4wY/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=xt7FoJHd4wY"
  },
  {
    title: "Ver Todos os 111 Vídeos e Shorts no Canal Oficial",
    local: "YouTube • @conversadepescador192",
    date: "816 Inscritos",
    thumb: "juarez.jpg",
    url: "https://www.youtube.com/@conversadepescador192/videos"
  }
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
  renderVideos(fallbackVideos);
  try {
    const rssUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
    const data = await res.json();

    if (data.status === 'ok' && data.items && data.items.length > 0) {
      const liveVideos = data.items.map(item => {
        const match = item.link.match(/(?:v=|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        const hdThumb = match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : item.thumbnail;
        return {
          title: item.title,
          local: "Conversa de Pescador",
          date: new Date(item.pubDate).toLocaleDateString('pt-BR'),
          thumb: hdThumb,
          url: item.link
        };
      });
      renderVideos(liveVideos);
      if (statusEl) statusEl.innerHTML = `✅ Todos os ${liveVideos.length} vídeos e Shorts mais recentes do canal <strong>Conversa de Pescador</strong> (816 inscritos) foram carregados com sucesso!`;
    } else {
      if (statusEl) statusEl.innerHTML = `📺 Exibindo vídeos e capas reais do canal Conversa de Pescador.`;
    }
  } catch (err) {
    if (statusEl) statusEl.innerHTML = `📺 Exibindo vídeos e capas reais do canal Conversa de Pescador.`;
  }
}

// ==========================================================================
// 9. INICIALIZAÇÃO GERAL AO CARREGAR A PÁGINA
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderPeixes('todos');
  renderReceitas45('todas');
  calcularTraia();
  loadChannelFeed();
});