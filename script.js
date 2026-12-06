/* ========================================================================== */
/* CONVERSA DE PESCADOR — SCRIPT PRINCIPAL (MASTERCLASS ENTERPRISE)          */
/* Canal Oficial: Juarez Ribeiro (@conversadepescador192)                     */
/* Inclui: 18 Espécies de Peixes, TODAS AS 19 RECEITAS DOS VÍDEOS DO CANAL,   */
/* Radar Náutico, Simulador Desafio & Central de Abas Interativas Avançadas   */
/* ========================================================================== */

// 1. Geração de Bolhas Flutuantes no Hero com Alta Fidelidade
const bubblesContainer = document.getElementById('bubbles-container');
if (bubblesContainer) {
  for (let i = 0; i < 24; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    const size = Math.random() * 26 + 8 + 'px';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.animationDuration = Math.random() * 10 + 7 + 's';
    bubble.style.animationDelay = Math.random() * 5 + 's';
    bubblesContainer.appendChild(bubble);
  }
}

// 2. Animação de Reveal ao Rolar a Página (Intersection Observer)
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// 3. ENCICLOPÉDIA COMPLETA DE PEIXES (18 ESPÉCIES)
const peixesDatabase = [
  { nome: "Robalo (Flecha / Peva)", categoria: "comestivel", badge: "✅ Excelente Consumo", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "1m a 25m (Mangues e praias)", descricao: "Carne branca, nobre, firme e sem espinhas intramusculares. O predador mais desejado da pesca esportiva costeira.", detalheExtra: "Benefícios: Proteína magra e Ômega-3 de alta qualidade.", rodape: "Respeitar período de defeso e tamanho mínimo regional.", img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80" },
  { nome: "Papa-Terra (Betara) & Coró", categoria: "comestivel", badge: "✅ Rei da Praia", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "0,5m a 10m (Arrebentação)", descricao: "Estrelas das pescarias em Itamaracá e Pau Amarelo. Atacam iscas naturais nas canaletas de areia.", detalheExtra: "Benefícios: Carne leve, excelente fonte de cálcio e fósforo.", rodape: "O Coró possui raios dorsais pontiagudos; segure com cuidado.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80" },
  { nome: "Cavala, Serra & Dourado-do-Mar", categoria: "comestivel", badge: "✅ Rico em Ômega-3", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "10m a 80m (Águas azuis)", descricao: "Predadores pelágicos muito velozes que rendem postas nobres para grelha e moqueca.", detalheExtra: "Benefícios: Altíssima concentração de Ômega-3 e vitamina D.", rodape: "Sangrar o peixe após a captura mantém a carne clara.", img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80" },
  { nome: "Cioba, Guaiuba & Vermelho", categoria: "comestivel", badge: "✅ Carne Nobre", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "15m a 70m (Recifes)", descricao: "Pargos de recife com carne macia e suculenta muito valorizada na culinária nordestina.", detalheExtra: "Benefícios: Baixo teor de gordura saturada e minerais.", rodape: "Excelente assado inteiro ou em postas ao leite de coco.", img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80" },
  { nome: "Xaréu, Xarelete & Pampo", categoria: "comestivel", badge: "✅ Muita Força", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "1m a 30m (Praias e canais)", descricao: "Peixes de corpo alto e musculatura potente muito comuns em Pernambuco.", detalheExtra: "Benefícios: Fonte excelente de proteínas e vitaminas B.", rodape: "O Pampo tem carne branca delicada.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80" },
  { nome: "Pescada-Amarela & Curvina", categoria: "comestivel", badge: "✅ Filé Perfeito", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "5m a 40m (Estuários)", descricao: "Espécies tradicionais do litoral com escamas fáceis de limpar e carne versátil.", detalheExtra: "Benefícios: Digestão leve, ideal para crianças e idosos.", rodape: "Excelente para filé frito ou moqueca.", img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80" },
  { nome: "Tainha & Carapeba", categoria: "comestivel", badge: "✅ Clássicos da Costa", badgeColor: "bg-emerald-500 text-slate-950", profundidade: "0,5m a 15m (Mangues e praias)", descricao: "A Carapeba tem carne doce; a Tainha forma grandes cardumes costeiros.", detalheExtra: "Benefícios: Ótimas fontes de ácidos graxos saudáveis.", rodape: "Respeitar o defeso da Tainha nos meses de reprodução.", img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80" },
  { nome: "Peixe Beatriz / Niquim (Peixe-Sapo)", categoria: "venenoso", badge: "☠️ VENENOSO - ALERTA", badgeColor: "bg-red-600 text-white", profundidade: "0,5m a 30m (Areia e lama)", descricao: "Possui espinhos ocos no dorso e opérculos ligados a glândulas de veneno potente.", detalheExtra: "Socorro: Mergulhar o local em água quente (45°C) neutraliza a toxina; procure hospital.", rodape: "Nunca pise descalço perto de lama ou pedras.", img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Baiacu (Arara / Espinho / Pintado)", categoria: "venenoso", badge: "☠️ TOXINA LETAL", badgeColor: "bg-red-600 text-white", profundidade: "1m a 40m", descricao: "Carrega Tetrodotoxina no fígado e pele — veneno letal mesmo após cozido.", detalheExtra: "Risco: Paralisia muscular rápida e parada respiratória.", rodape: "Solte com alicate e devolva vivo ao mar imediatamente.", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80" },
  { nome: "Bagre Marinho (Urumbeba / Bandeira)", categoria: "venenoso", badge: "☠️ Ferrão Venenoso", badgeColor: "bg-red-600 text-white", profundidade: "1m a 25m", descricao: "Possui três ferrões serrilhados cobertos por muco venenoso que causa infecções.", detalheExtra: "Cuidado: Muito comum à noite na areia da praia.", rodape: "Use alicate de contenção para retirar o anzol.", img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Arraia / Raia Marinha", categoria: "venenoso", badge: "☠️ Ferrão Caudal", badgeColor: "bg-red-600 text-white", profundidade: "0,5m a 40m", descricao: "Possui ferrões serrilhados na cauda com toxina necrosante severa.", detalheExtra: "Prevenção: Arraste os pés na areia rasa ('Passo do Caranguejo').", rodape: "Se fisgada, corte a linha rente ao anzol.", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80" },
  { nome: "Peixe-Escorpião / Mangangá", categoria: "venenoso", badge: "☠️ Camuflagem Mortal", badgeColor: "bg-red-600 text-white", profundidade: "1m a 50m (Pedras)", descricao: "Camuflado entre pedras; espinhos dorsais injetam veneno severo.", detalheExtra: "Sintomas: Dor extrema e queda de pressão.", rodape: "Jamais apoie mãos desprotegidas em pedras submersas.", img: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Barracuda Grande & Moreia", categoria: "venenoso", badge: "⚠️ Risco Ciguatera / Mordida", badgeColor: "bg-red-600 text-white", profundidade: "2m a 60m", descricao: "Barracudas gigantes acumulam toxina Ciguatera; moreias têm mordida infecciosa.", detalheExtra: "Consumo: Evite exemplares gigantes de topo de cadeia.", rodape: "Prefira peixes jovens e médios.", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80" },
  { nome: "Mero (Senhor das Pedras)", categoria: "proibido", badge: "🚫 Proibido por Lei Federal", badgeColor: "bg-amber-500 text-slate-950", profundidade: "5m a 100m", descricao: "Criticamente ameaçado de extinção; captura e venda totalmente proibidas no Brasil.", detalheExtra: "Penalidade: Crime ambiental com multa pesada e prisão.", rodape: "Corte a linha na água sem embarcar o peixe.", img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Budião-Azul & Peixe-Papagaio", categoria: "proibido", badge: "🚫 Guardião dos Corais", badgeColor: "bg-amber-500 text-slate-950", profundidade: "1m a 30m (Recifes)", descricao: "Raspam algas dos corais e produzem areia branca; protegidos por lei ambiental.", detalheExtra: "Ecologia: Essenciais para a saúde dos recifes.", rodape: "Pesca e comercialização proibidas.", img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Tubarão-Lixa & Tubarão-Martelo", categoria: "proibido", badge: "🚫 Espécies Ameaçadas", badgeColor: "bg-amber-500 text-slate-950", profundidade: "1m a 80m", descricao: "Protegidos pela Lista Nacional de Espécies Ameaçadas de Extinção.", detalheExtra: "Conduta: Proibido reter ou comercializar barbatanas.", rodape: "Devolva imediatamente ao mar vivo.", img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Raia-Manta & Raia-Viola", categoria: "proibido", badge: "🚫 Proteção Integral", badgeColor: "bg-amber-500 text-slate-950", profundidade: "1m a 100m", descricao: "Sofrem risco severo de extinção e têm captura proibida por portaria.", detalheExtra: "Atenção: Solte delicadamente na beira d'água se fisgada.", rodape: "Preservar garante o futuro da pesca.", img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80" },
  { nome: "Camarão & Lagosta em Defeso", categoria: "proibido", badge: "🚫 Respeite o Defeso", badgeColor: "bg-amber-500 text-slate-950", profundidade: "Estuários e recifes", descricao: "Captura proibida nos meses de reprodução estabelecidos pelo IBAMA/MPA.", detalheExtra: "Objetivo: Permitir a desova das fêmeas e fartura futura.", rodape: "Consulte o calendário oficial de defeso estadual.", img: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80" }
];

function renderPeixes(filtro = 'todos') {
  const grid = document.getElementById('fish-grid');
  if (!grid) return;
  const filtrados = filtro === 'todos' ? peixesDatabase : peixesDatabase.filter(p => p.categoria === filtro);
  grid.innerHTML = filtrados.map(p => {
    const borderClass = p.categoria === 'venenoso' ? 'border-red-500/40' : (p.categoria === 'proibido' ? 'border-amber-500/40' : '');
    const subColor = p.categoria === 'venenoso' ? 'text-red-400' : (p.categoria === 'proibido' ? 'text-amber-400' : 'text-cyan-400');
    return `
      <div class="fish-card glass-card rounded-2xl overflow-hidden flex flex-col ${borderClass}">
        <div class="relative h-48 overflow-hidden"><img src="${p.img}" alt="${p.nome}" class="w-full h-full object-cover"><span class="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-extrabold ${p.badgeColor}">${p.badge}</span></div>
        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div><h3 class="text-xl font-bold text-white">${p.nome}</h3><p class="text-xs ${subColor} font-semibold mt-0.5">Profundidade: ${p.profundidade}</p><p class="text-sm text-slate-300 mt-3">${p.descricao}</p></div>
          <div class="pt-3 border-t border-white/10 text-xs text-slate-400">${p.rodape}</div>
        </div>
      </div>
    `;
  }).join('');
}

function filterFish(category, btn) {
  document.querySelectorAll('.fish-filter-btn').forEach(b => { b.classList.remove('bg-cyan-500', 'text-slate-950'); b.classList.add('bg-slate-800', 'text-slate-200'); });
  if (btn) { btn.classList.remove('bg-slate-800', 'text-slate-200'); btn.classList.add('bg-cyan-500', 'text-slate-950'); }
  renderPeixes(category);
}

// 4. AS 19 RECEITAS OFICIAIS DOS VÍDEOS DO CANAL
const receitas19VideosDatabase = [
  {
    id: 1, cat: "mariscos", titulo: "Caranguejo Gigante de Coco com Pirão", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "4 porções (12 a 13 unidades)", img: "https://i.ytimg.com/vi/WL_vfvGY-BA/hqdefault.jpg", videoUrl: "https://youtu.be/WL_vfvGY-BA?si=cg-MXqmawIj8T2S9",
    ingredientes: ["12 a 13 caranguejos-uçá machos grandes vivos", "200 ml de leite de coco", "2 tomates maduros grandes em cubos", "1 cebola roxa grande picada", "1 pimentão verde picado", "5 dentes de alho amassados", "1 maço inteiro de coentro e cebolinha", "Suco de 2 limões taiti", "2 colheres (sopa) de azeite e 1 colher de colorau", "1 xícara de farinha de mandioca fina para o pirão"],
    passos: ["Abata e escove os caranguejos em água corrente, retirando a sujeira da carapaça.", "Em uma panela grande, refogue o alho, cebola, tomate e pimentão no azeite.", "Acomode os caranguejos, adicione limão, sal, colorau, leite de coco e água até a metade.", "Tampe e cozinhe por 25 minutos até as carapaças ficarem bem vermelhes.", "Retire parte do caldo para fazer o pirão batendo com a farinha de mandioca em fogo baixo."],
    adaptacoes: "Sem panela gigante? Divida os caranguejos em duas panelas comuns. Sem batedor para o pirão? Use um garfo forte."
  },
  {
    id: 2, cat: "camarao_especiais", titulo: "Fatia Parida (Rabanada Tradicional)", tag: "🍞 Vídeo Oficial • Juarez Ribeiro", tempo: "25 min", rendimento: "4 porções (5 pães)", img: "https://i.ytimg.com/vi/sxqn4-gJWw8/hqdefault.jpg", videoUrl: "https://youtu.be/sxqn4-gJWw8?si=_W2RiVU_9xW5Zh3P",
    ingredientes: ["5 pães franceses adormecidos (50 g cada) cortados em rodelas", "300 ml de leite integral", "3 ovos inteiros com 1 pitada de sal", "120 g (6 colheres de sopa) de açúcar refinado", "3 colheres (sopa) bem cheias de canela em pó", "500 ml de óleo vegetal para fritura"],
    passos: ["Misture o açúcar com bastante canela em pó em um recipiente fundo e reserve.", "Quebre os 3 ovos, coloque uma pitada de sal para dar contraste e bata manualmente como se fosse omelete.", "Aqueça o óleo na frigideira em fogo controlado para não queimar.", "Passe cada fatia de pão rapidamente no leite, depois mergulhe no ovo batido e coloque direto no óleo quente, virando para dourar dos dois lados.", "Escorra em papel toalha e passe imediatamente no açúcar com canela."],
    adaptacoes: "Sem batedeira? Bata os ovos manualmente com um garfo comum. Pode substituir o leite por vinho ou mel, como na tradição portuguesa citada no vídeo."
  },
  {
    id: 3, cat: "peixes", titulo: "Salada de Bacalhau de Virada de Ano", tag: "🥗 Vídeo Oficial • Juarez Ribeiro", tempo: "40 min", rendimento: "2 travessas (8 porções)", img: "https://i.ytimg.com/vi/GrJnjd62YPc/hqdefault.jpg", videoUrl: "https://youtu.be/GrJnjd62YPc?si=2YZ5xU6j5WChQmIa",
    ingredientes: ["800 g de bacalhau dessalgado e desfiado", "1 kg de batatas inglesas cozidas cortadas em rodelas", "4 ovos cozidos cortados em rodelas", "1 pimentão amarelo e 1 pimentão verde (parte em cubos e parte em rodelas)", "2 tomates maduros e 2 cebolas grandes (parte em cubos e parte em rodelas)", "1 vidro de azeitonas verdes (150 g)", "200 ml de azeite português extra virgem e 1 colher (chá) de colorau"],
    passos: ["Refogue o bacalhau desfiado no azeite com cebola, pimentão e um pouco de colorau para dar cor e aroma, reservando um pouco do molho.", "Forre o fundo de uma travessa com uma camada de rodelas de batata cozida, seguida de verduras em cubinhos e lascas de bacalhau regadas com um pouco do molho.", "Repita as camadas de batata, verduras e bacalhau.", "Decore o topo com rodelas de pimentão amarelo, verde, tomate, cebola, ovos cozidos e azeitonas.", "Finalize com um fio fino de azeite português, cubra com plástico filme e leve à geladeira por 2 horas."],
    adaptacoes: "Não encontrou pimentão amarelo ou achou caro? Use apenas o pimentão verde e o tomate para dar o colorido."
  },
  {
    id: 4, cat: "peixes", titulo: "Bolinhos de Bacalhau à Moda de Portugal", tag: "🥟 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "20+ bolinhos", img: "https://i.ytimg.com/vi/ZGhHCdpBgB0/hqdefault.jpg", videoUrl: "https://youtu.be/ZGhHCdpBgB0?si=vJmvGt6wu_TmTq2L",
    ingredientes: ["400 g de bacalhau dessalgado, refogado no azeite com colorau e bem desfiado (sem espinhas)", "1 kg (aprox. 5 unidades) de batatas inglesas cozidas", "2 ovos inteiros batidos com garfo", "1 cebola média bem picadinha", "1/2 pimentão verde bem picadinho (ou salsinha/coentro)", "100 g de azeitonas picadas (toque especial do Juarez)", "Pimenta em pó a gosto e azeite para fritar"],
    passos: ["Amasse as batatas cozidas com um garfo até formar um purê firme e liso.", "Incorpore o bacalhau desfiado (conferindo para não ficar nenhuma espinha), os ovos batidos, a cebola, o pimentão, a pimenta e as azeitonas.", "Modele os bolinhos em formato triangular usando duas colheres.", "Frite de 4 em 4 unidades no azeite quente para não esfriar a gordura, virando até dourarem."],
    adaptacoes: "Sem amassador de batatas profissional? Use um garfo comum ou espumadeira, exatamente como o Juarez mostra no vídeo."
  },
  {
    id: 5, cat: "camarao_especiais", titulo: "Tempurá Crocante de Legumes com Camarão", tag: "🍤 Vídeo Oficial • Juarez Ribeiro", tempo: "35 min", rendimento: "10 unidades grandes", img: "https://i.ytimg.com/vi/ZcFqUhnjUic/hqdefault.jpg", videoUrl: "https://youtu.be/ZcFqUhnjUic?si=_2VILqzNNdpx9nr7",
    ingredientes: ["200 g de repolho cortado em tirinhas bem finas", "150 g (1 unidade) de cenoura ralada em tiras grossas", "1 cebola grande fatiada", "200 g de camarões limpos pré-grelhados e picados", "200 g de farinha de trigo (ou massa fina de tapioca) + 100 g de amido de milho (maizena)", "250 ml de água bem gelada", "Sal, ajinomoto e cominho com pimenta a gosto; 500 ml de óleo para fritura"],
    passos: ["Misture a farinha com o amido de milho e vá adicionando a água bem gelada aos poucos batendo com fouet até obter uma massa líquida parecida com mingau ralo (sem empelotar).", "Misture o repolho, a cenoura, a cebola e os pedaços de camarão na massa, temperando com sal e ajinomoto.", "Pegue porções com uma escumadeira ou colher grande e mergulhe no óleo bem quente, virando até dourar como um pastel crocante.", "Escorra em refratário forrado com papel toalha."],
    adaptacoes: "Sem farinha de trigo em casa? Você pode usar massa fina de tapioca peneirada como o Juarez testou no vídeo!"
  },
  {
    id: 6, cat: "mariscos", titulo: "Marisco (Sarnambi) Fresco na Água e Sal", tag: "🐚 Vídeo Oficial • Juarez Ribeiro", tempo: "20 min", rendimento: "3 porções", img: "https://i.ytimg.com/vi/sxvm3TA2dcE/hqdefault.jpg", videoUrl: "https://youtu.be/sxvm3TA2dcE?si=BCKtXLjWLep3HMqQ",
    ingredientes: ["1 kg de mariscos frescos (sarnambi) colhidos na areia e bem lavados", "1 litro de água filtrada", "1 colher (sopa) rasa de sal", "2 limões taiti cortados em bandas para servir"],
    passos: ["Lave muito bem os mariscos em água corrente para retirar toda a areia da praia.", "Coloque-os em uma panela com água e sal e leve ao fogo alto por 10 a 15 minutos.", "Assim que a água ferver e todas as conchinhas abrirem naturalmente, desligue o fogo.", "Sirva na própria concha pingando suco de limão fresco na hora de comer."],
    adaptacoes: "Não precisa de nenhum utensílio especial: uma panela comum com tampa e um escorredor simples resolvem."
  },
  {
    id: 7, cat: "camarao_especiais", titulo: "Bobó de Camarão Cremoso com Jerimum (Abóbora)", tag: "🎃 Vídeo Oficial • Juarez Ribeiro", tempo: "50 min", rendimento: "6 porções", img: "https://i.ytimg.com/vi/dghPGZ3OorQ/hqdefault.jpg", videoUrl: "https://youtu.be/dghPGZ3OorQ?si=_kxnSEkPXWoqT2wE",
    ingredientes: ["1 kg de jerimum (abóbora) descascado e cozido", "300 g a 400 g de camarão descascado (reserve as cascas e cabeças)", "200 ml de leite de coco", "200 ml (1 caixinha) de creme de leite", "2 tomates, 1 cebola, 1 pimentão e 1 maço de coentro/cebolinha", "2 colheres (sopa) de azeite, colorau, cominho com pimenta e sal"],
    passos: ["Ferva as cascas e cabeças lavadas do camarão em água com verduras e colorau para fazer um caldo saboroso e coe.", "Amasse metade do jerimum cozido com garfo (para dar textura) e bata a outra metade no liquidificador com o caldo das cascas de camarão.", "Dê uma refogada rápida nos camarões limpos no azeite (sem deixar endurecer) e reserve.", "Refogue as verduras picadas no mesmo azeite, junte o creme e o purê de jerimum, o leite de coco e o creme de leite.", "Quando ferver, adicione os camarões refogados e finalize com coentro fresco."],
    adaptacoes: "Sem liquidificador? Amasse todo o jerimum cozido bem fininho com um garfo e misture com o caldo coado."
  },
  {
    id: 8, cat: "mariscos", titulo: "Siri-Açu Gigante Cozido", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "30 min", rendimento: "2 porções (4 unidades)", img: "https://i.ytimg.com/vi/c7_AGxwmeyY/hqdefault.jpg", videoUrl: "https://youtu.be/c7_AGxwmeyY?si=rD5ll7o-x2Ja2H16",
    ingredientes: ["4 siris-açus (siri azul) machos grandes vivos", "1,5 litro de água", "1 colher (sopa) de sal grosso", "Limão e pimenta para acompanhar"],
    passos: ["Com cuidado com as patolas, escove bem cada siri em água corrente antes de soltar as borrachinhas.", "Coloque em uma panela grande com água fervente e sal grosso.", "Cozinhe por cerca de 20 a 25 minutos até ficarem bem vermelhos.", "Retire as patolas maiores, quebre com um garfo pesado ou martelinho e saboreie o filé."],
    adaptacoes: "Sem martelo de marisco? Quebre a casca da patola usando um garfo resistente ou as costas de uma faca."
  },
  {
    id: 9, cat: "peixes", titulo: "Sardinha na Panela de Pressão (Igual Enlatada)", tag: "🐟 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "5 porções (800 g)", img: "https://i.ytimg.com/vi/L_r6YvuxI6U/hqdefault.jpg", videoUrl: "https://youtu.be/L_r6YvuxI6U?si=CBENnUidBBe5iP5D",
    ingredientes: ["800 g (aprox. 11 unidades) de sardinhas frescas limpas e sem cabeça", "2 cebolas (1 grande e 1 pequena) cortadas em meia-lua", "2 tomates maduros e 1 pimentão cortados em meia-lua", "100 ml de água filtrada", "100 ml de vinagre", "100 ml de azeite de oliva (e 1 fio opcional de dendê)", "1 colher (sopa) de sal grosso, colorau, cominho com pimenta, pimenta moída e cheiro-verde"],
    passos: ["Forre o fundo da panela de pressão com metade da cebola, pimentão, tomate e cheiro-verde.", "Acomode todas as sardinhas limpas lado a lado sobre das verduras.", "Cubra com a segunda camada de verduras, colorau, cominho e pimenta.", "Misture os 100 ml de água, 100 ml de vinagre, 100 ml de azeite e o sal grosso e despeje na panela.", "Tampe e cozinhe na pressão por 35 a 40 minutos em fogo baixo para que até as espinhas fiquem macias."],
    adaptacoes: "Sem medidor de ml? Use meio copo americano (100 ml) para medir a água, o vinagre e o azeite."
  },
  {
    id: 10, cat: "peixes", titulo: "Salada de Bacalhau Desfiado Tradicional", tag: "🥗 Vídeo Oficial • Juarez Ribeiro", tempo: "40 min", rendimento: "6 porções", img: "https://i.ytimg.com/vi/8aRX7KCTPv4/hqdefault.jpg", videoUrl: "https://youtu.be/8aRX7KCTPv4?si=3ruHD8RKg0LNlFxR",
    ingredientes: ["600 g de bacalhau seco dessalgado de véspera em água", "4 batatas inglesas médias cozidas e cortadas em rodelas", "2 ovos cozidos em rodelas", "2 tomates, 2 cebolas, 1 pimentão verde e 1 amarelo", "1/2 tablete de caldo de legumes e colorau", "150 ml de azeite, 1 colher de vinagre e 100 g de azeitonas"],
    passos: ["Cozinhe o bacalhau dessalgado com azeite, um toque de vinagre, colorau e meio tablete de caldo de legumes; depois desfie em lascas.", "Forre uma travessa com rodelas de batata, cubinhos de verduras, lascas de bacalhau e pingos do caldo do cozimento.", "Finalize com rodelas de tomate, cebola, pimentão, ovos cozidos, azeitonas e azeite.", "Cubra com filme plástico e gele por 2 horas antes de servir."],
    adaptacoes: "Sem filme plástico? Cubra a travessa com papel alumínio ou tampa ajustada antes de levar à geladeira."
  },
  {
    id: 11, cat: "peixes", titulo: "Moquequinha de Corvina no Leite de Coco", tag: "🍲 Vídeo Oficial • Juarez Ribeiro", tempo: "40 min", rendimento: "3 porções", img: "https://i.ytimg.com/vi/kfLSaXbg6U0/hqdefault.jpg", videoUrl: "https://youtu.be/kfLSaXbg6U0?si=dCrFpEb0LIv8inWu",
    ingredientes: ["4 postas grandes de Corvina temperadas com sal", "200 ml (1 caixinha) de leite de coco", "2 batatas médias e 1 chuchu pequeno em rodelas", "1 cebola grande, 2 tomates, 1 pimentão verde e 1/2 amarelo em rodelas", "1/2 tablete de caldo de legumes, colorau, azeite, vinagre, limão e coentro/cebolinha"],
    passos: ["Forre o fundo de uma panela funda com rodelas de cebola, pimentões, tomate, batata, chuchu e um pouco de coentro.", "Acomode as postas de corvina por cima, regue com limão, vinagre e azeite.", "Cubra com o restante das verduras, colorau, meio tablete de caldo, leite de coco e um pouco de água.", "Cozinhe tampado até as batatas ficarem macias e finalize com coentro fresco."],
    adaptacoes: "Sem panela de barro? Use um tacho fundo ou caçarola comum com tampa."
  },
  {
    id: 12, cat: "camarao_especiais", titulo: "Macarrão Rápido com Camarão e Legumes", tag: "🍝 Vídeo Oficial • Juarez Ribeiro", tempo: "20 min", rendimento: "2 porções", img: "https://i.ytimg.com/vi/bQOls2oZZwg/hqdefault.jpg", videoUrl: "https://youtu.be/bQOls2oZZwg?si=jx71chpj3vEK2EOJ",
    ingredientes: ["350 g a 400 g de camarão descascado e pré-refogado", "250 g de macarrão espaguete quebrado ao meio e cozido", "150 g de repolho cortado em tirinhas finas", "1 tomate, 1 cebola e 1/2 pimentão picados", "3 colheres (sopa) de molho de tomate, colorau, azeite, azeitonas e folhas inteiras de coentro"],
    passos: ["Em uma assadeira larga ou frigideira grande com azeite, refogue primeiro o repolho em tirinhas com colorau.", "Acrescente o tomate, a cebola, o pimentão e o molho de tomate.", "Junte os camarões pré-cozidos, as azeitonas e o macarrão escorrido, misturando bem.", "Desligue o fogo e jogue folhas inteiras de coentro por cima."],
    adaptacoes: "Sem panela alta para o espaguete? Quebre o macarrão ao meio antes de cozinhar, como mostra no vídeo."
  },
  {
    id: 13, cat: "mariscos", titulo: "Lagosta ao Molho de Coco com Pirão", tag: "🦞 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "4 lagostas (1 kg)", img: "https://i.ytimg.com/vi/9zIIbRKNzuk/hqdefault.jpg", videoUrl: "https://youtu.be/9zIIbRKNzuk?si=bVYhhNkNSXmHseiU",
    ingredientes: ["1 kg (4 unidades médias) de lagosta fresca", "200 ml de leite de coco", "2 batatas e 1 chuchu em pedaços", "2 tomates, 1 cebola, 1 pimentão e coentro/cebolinha", "3 colheres (sopa) de molho de tomate, azeite, limão, colorau e sal", "1 xícara de farinha de mandioca para o pirão"],
    passos: ["Limpe as lagostas retirando as antenas, patinhas cabeludas, a sujeira interna da cabeça e puxando o intestino pela base inferior.", "Coloque as lagostas inteiras na panela com azeite, limão, verduras picadas, chuchu, batata, colorau, molho de tomate e leite de coco.", "Cozinhe até as cascas ficarem bem vermelhas e os legumes macios.", "Retire parte do caldo para fazer o pirão em panela separada com farinha de mandioca."],
    adaptacoes: "Sem tesoura de cozinha? Use uma faca comum afiada para limpar as antenas e abrir as costas."
  },
  {
    id: 14, cat: "peixes", titulo: "Torta Salgada de Bacalhau (Direto de Portugal)", tag: "🥧 Vídeo Oficial • Juarez Ribeiro", tempo: "50 min", rendimento: "8 fatias", img: "https://i.ytimg.com/vi/_4gFBlIyqCo/hqdefault.jpg", videoUrl: "https://youtu.be/_4gFBlIyqCo?si=ZOW3nxjVSE1KQyFm",
    ingredientes: ["Recheio: 400 g de lascas de bacalhau refogadas, 1 tomate, 1 cebola, 1/2 pimentão, milho, ervilha e azeitonas sem caroço", "Massa: 3 xícaras (chá) de farinha de trigo (aprox. 360 g)", "3 a 4 xícaras (chá) de leite (750 ml)", "1/2 xícara (100 ml) de óleo", "2 ovos inteiros, 1 colher (sopa) de fermento em pó, sal e queijo ralado"],
    passos: ["Bata os 2 ovos com o óleo, depois vá alternando a farinha de trigo e o leite até formar uma massa lisa; misture o fermento por último.", "Despeje metade da massa em uma forma untada e enfarinhada.", "Espalhe todo o recheio de bacalhau com verduras, milho, ervilha e azeitonas.", "Cubra com o restante da massa e asse em forno pré-aquecido por 35 a 40 minutos até dourar."],
    adaptacoes: "Sem liquidificador? Use uma batedeira de mão pequena ou bata vigorosamente com um garfo/fouet, exatamente como o Juarez fez em Portugal!"
  },
  {
    id: 15, cat: "mariscos", titulo: "Trio Nordestino: Camarão de Coco, Peixe ao Forno e Caranguejo", tag: "🌊 Vídeo Oficial • Juarez Ribeiro", tempo: "1h", rendimento: "6 porções", img: "https://i.ytimg.com/vi/_VsIShozp94/hqdefault.jpg", videoUrl: "https://youtu.be/9zIIbRKNzuk",
    ingredientes: ["500 g de camarão ao leite de coco", "1 kg de peixe inteiro temperado para assar ao forno", "6 caranguejos-uçá cozidos no tempero", "Verduras completas (tomate, cebola, pimentão, coentro), azeite, limão e sal"],
    passos: ["Tempere o peixe inteiro com sal, limão e verduras e leve para assar no forno até dourar.", "Em paralelo, cozinhe os caranguejos limpos em panela funda com temperos verdes.", "Finalize preparando o camarão no leite de coco fresco para servir os três pratos juntos."],
    adaptacoes: "Não tem assadeira grande? Corte o peixe ao meio para caber em uma forma comum."
  },
  {
    id: 16, cat: "mariscos", titulo: "Preparando Caranguejada com Pirão e Vinagrete", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "6 porções (18 unidades)", img: "https://i.ytimg.com/vi/9XwX4CWes8U/hqdefault.jpg", videoUrl: "https://youtu.be/9XwX4CWes8U?si=gRobNQGcNjeIVT3X",
    ingredientes: ["18 caranguejos-uçá machos bem lavados e escovados", "200 ml de leite de coco", "Tomate, cebola, pimentão e coentro picados + legumes em cubos maiores", "Colorau, cominho com pimenta, vinagre, azeite e sal", "1 xícara de farinha de mandioca para o pirão + ingredientes de vinagrete"],
    passos: ["Dê uma primeira fervura nos caranguejos limpos e descarte essa água.", "Coloque água limpa, sal, azeite, colorau, cominho, verduras em cubos e leite de coco, deixando cozinhar.", "Retire o caldo quente para uma panela menor e misture a farinha de mandioca com colher de pau até dar o ponto de pirão mais ralo.", "Sirva com arroz branco e vinagrete fresco."],
    adaptacoes: "Sem colher de pau? Use qualquer colher grande de cabo longo para mexer o pirão."
  },
  {
    id: 17, cat: "camarao_especiais", titulo: "Camarão Gigante Dourado no Azeite sobre Alface", tag: "🦐 Vídeo Oficial • Juarez Ribeiro", tempo: "25 min", rendimento: "3 porções", img: "https://i.ytimg.com/vi/3lGud9NaeGk/hqdefault.jpg", videoUrl: "https://youtu.be/3lGud9NaeGk",
    ingredientes: ["600 g de camarão grande limpo (sem cabeça e lavado)", "2 cebolas grandes fatiadas", "2 tomates, 1 pimentão, cebolinha e coentro", "60 ml de azeite extra virgem e 1 colher (chá) de colorau", "Folhas de alface, rodelas de tomate, azeitonas, limão e sal para montar o prato"],
    passos: ["Aqueça bem um tacho ou frigideira larga com azeite e sele os camarões até ficarem avermelhados.", "Adicione a cebola fatiada e deixe murchar para dar sabor ao azeite.", "Junte o colorau, tomate, pimentão e finalize com coentro fresco formando um molhinho leve.", "Forre uma travessa com folhas de alface, tomates e azeitonas e despeje os camarões quentes por cima."],
    adaptacoes: "Sem tacho de fritura? Use uma frigideira comum larga bem aquecida."
  },
  {
    id: 18, cat: "peixes", titulo: "Tratando Peixes da Costa e Preparando o Frito Crocante", tag: "🐟 Vídeo Oficial • Juarez Ribeiro", tempo: "35 min", rendimento: "4 porções", img: "https://i.ytimg.com/vi/df4ys96YbqU/hqdefault.jpg", videoUrl: "https://youtu.be/df4ys96YbqU",
    ingredientes: ["1 kg de peixes frescos da costa (Carapeba, Coró, Sardinha, Carapicu e Barbudo)", "Sal grosso a gosto", "1 xícara (chá) de farinha de trigo", "Azeite e óleo vegetal para fritura", "Limão taiti e tomate para acompanhar"],
    passos: ["Escame os peixes (usando um garfo comum para facilitar), corte as barbatanas e retire as guelras e vísceras lavando bem.", "Faça 3 cortes transversais nos dois lados dos peixes maiores para quebrar as espinhas e o sal penetrar.", "Tempere apenas com sal grosso por dentro e nos cortes.", "Passe os peixes na farinha de trigo cobrindo toda a superfície e frite em óleo bem quente com um fio de azeite até ficarem bem dourados e torradinhos."],
    adaptacoes: "Sem escamador profissional? Use um garfo comum raspando da cauda para a cabeça, exatamente como o Juarez ensina no vídeo!"
  },
  {
    id: 19, cat: "mariscos", titulo: "Siri Gigante Temperado na Panela", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "35 min", rendimento: "2 porções (4 siris)", img: "https://i.ytimg.com/vi/ONkIP3wfhdU/hqdefault.jpg", videoUrl: "https://youtu.be/ONkIP3wfhdU",
    ingredientes: ["4 siris-açus grandes vivos e bem escovados", "2 tomates, 1 cebola e 1 pimentão picados", "Coentro e cebolinha a gosto", "2 colheres (sopa) de azeite, 2 colheres de vinagre", "Colorau, cominho com pimenta e sal a gosto"],
    passos: ["Escove bem os siris em água corrente ainda amarrados para segurança, depois retire as borrachinhas e coloque na panela com água.", "Quando começarem a avermelhar, adicione sal, cebola, tomate, pimentão, cominho com pimenta, vinagre, colorau, azeite e coentro.", "Tampe a panela e deixe cozinhar por cerca de 30 minutos para a carne ficar macia e saborosa."],
    adaptacoes: "Não tem martelo de caranguejo? Use um garfo comum ou as costas de uma faca pesada para abrir as patolas."
  }
];

function renderReceitas19(filtro = 'todas') {
  const grid = document.getElementById('recipes-grid');
  if (!grid) return;
  const filtradas = filtro === 'todas' ? receitas19VideosDatabase : receitas19VideosDatabase.filter(r => r.cat === filtro);

  grid.innerHTML = filtradas.map(r => `
    <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group">
      <div>
        <div class="relative h-48 overflow-hidden bg-slate-900">
          <img src="${r.img}" alt="${r.titulo}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <span class="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-sm text-amber-300 text-xs font-bold rounded-full">${r.tag}</span>
        </div>
        <div class="p-5 space-y-2">
          <div class="flex items-center gap-3 text-xs text-cyan-400 font-semibold">
            <span>⏱️ ${r.tempo}</span><span>•</span><span>🍽️ ${r.rendimento}</span>
          </div>
          <h3 class="text-lg font-bold text-white leading-snug">${r.titulo}</h3>
        </div>
      </div>
      <div class="p-5 pt-0 flex flex-col gap-2">
        <button onclick="openRecipeModal(${r.id})" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-md transition">
          📖 Ver Ingredientes & Preparo
        </button>
        <a href="${r.videoUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-4 rounded-xl bg-red-600/90 hover:bg-red-500 text-white font-bold text-xs text-center uppercase tracking-wider transition">
          ▶ Assistir Vídeo no YouTube ↗
        </a>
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
  renderReceitas19(cat);
}

function openRecipeModal(id) {
  const r = receitas19VideosDatabase.find(item => item.id === id);
  if (!r) return;

  document.getElementById('modal-recipe-img').src = r.img;
  document.getElementById('modal-recipe-tag').innerText = r.tag;
  document.getElementById('modal-recipe-title').innerText = r.titulo;
  document.getElementById('modal-recipe-time').innerText = `⏱️ Preparo: ${r.tempo}`;
  document.getElementById('modal-recipe-yield').innerText = `🍽️ Rendimento: ${r.rendimento}`;

  const videoBtn = document.getElementById('modal-recipe-video-link');
  if (videoBtn && r.videoUrl) {
    videoBtn.href = r.videoUrl;
    videoBtn.style.display = "flex";
  }

  document.getElementById('modal-recipe-ingredients').innerHTML = r.ingredientes.map(ing => `<li>${ing}</li>`).join('');
  document.getElementById('modal-recipe-steps').innerHTML = r.passos.map(step => `<li class="leading-relaxed">${step}</li>`).join('');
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
// 5. LÓGICA DAS ABAS INTERATIVAS (MITOS, MAPA, NÓS E CAUSOS)
// ==========================================================================
function mudarAbaInterativa(abaId, btn) {
  document.querySelectorAll('.aba-conteudo').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('bg-cyan-500', 'text-slate-950');
    b.classList.add('bg-slate-800', 'text-slate-200');
  });

  const alvo = document.getElementById(`conteudo-${abaId}`);
  if (alvo) alvo.classList.remove('hidden');
  if (btn) {
    btn.classList.remove('bg-slate-800', 'text-slate-200');
    btn.classList.add('bg-cyan-500', 'text-slate-950');
  }
}

function revelarMito(btn, ehVerdade) {
  const pai = btn.parentElement;
  const p = pai.querySelector('.resposta-mito');
  if (p) {
    p.classList.remove('hidden');
    btn.style.display = 'none';
  }
}

const expedicoesDados = {
  itamaraca: "🌴 **Ilha de Itamaracá - PE:** Local de grandes encontros de youtubers e pescadores, famosa pelas caranguejadas gigantes, manguezais preservados e praias de águas mornas onde predominam robalos e tainhas.",
  olinda: "🏖️ **Olinda (Casa Caiada & Beira Mar):** Região do famoso 'Caminho de Moisés' em dias de maré seca, excelente para coleta de marisco/sarnambi na areia e pescarias de arremesso na costa.",
  pauamarelo: "🌊 **Praia de Pau Amarelo:** Destino favorito para pescarias entre amigos na arrebentação, capturando papa-terras (betaras) e corós com iscas naturais.",
  braga: "✈️ **Braga - Portugal:** Viagem internacional do Juarez Ribeiro mostrando a adaptação da culinária raiz nordestina com os ingredientes e o 'comboio' europeu."
};

function mostrarDetalheExpedicao(local) {
  const box = document.getElementById('detalhe-expedicao');
  if (box && expedicoesDados[local]) {
    box.innerHTML = `<p class="text-cyan-300 font-semibold leading-relaxed">${expedicoesDados[local]}</p>`;
  }
}

const causosPescador = [
  { titulo: "O peixe que era maior que o barco", texto: "Dizem que o pescador jogou a vara e o peixe puxou o barco inteiro até Itamaracá sem precisar ligar o motor... Histórias clássicas de quem passa o dia na arrebentação de Olinda!" },
  { titulo: "A isca que fugiu sozinha", texto: "O camarão era tão esperto que, quando o pescador piscou, pulou do balde, abriu a latinha de cerveja e pediu um petisco na barraca da praia!" },
  { titulo: "O maior robalo de Pernambuco", texto: "O peixe era tão pesado que quando bateu na linha, o relógio de todo mundo na praia começou a atrasar por causa da força da puxada!" }
];
let causoIdx = 0;

function proximoCauso() {
  causoIdx = (causoIdx + 1) % causosPescador.length;
  const c = causosPescador[causoIdx];
  const tEl = document.getElementById('titulo-causo');
  const dEl = document.getElementById('texto-causo');
  if (tEl && dEl) {
    tEl.innerText = c.titulo;
    dEl.innerText = `"${c.texto}"`;
  }
}

// ==========================================================================
// 6. SIMULADOR DESAFIO INTERATIVO DO PESCADOR (3 ETAPAS COM PONTUAÇÃO)
// ==========================================================================
const desafiosQuiz = [
  {
    pergunta: "🎣 Desafio 1: A linha cantou forte na praia de Itamaracá! O peixe tomou muita linha de repente. O que você faz?",
    opcoes: [
      { texto: "A) Travar a carretilha com toda força e puxar para cima bruscamente.", correta: false, feedback: "❌ Linha estourada! Travar a carretilha faz o peixe arrebentar a linha na primeira puxada." },
      { texto: "B) Deixar a fricção cantar regulada e trabalhar o peixe cansando ele com paciência.", correta: true, feedback: "✅ Perfeito! Regular a fricção cansa o peixe sem estourar o equipamento." }
    ]
  },
  {
    pergunta: "☠️ Desafio 2: Você fisgou um Peixe Beatriz (Niquim) na areia rasa. Como soltar com segurança?",
    opcoes: [
      { texto: "A) Segurar firme com a mão nua pelas costas para tirar o anzol.", correta: false, feedback: "❌ Perigo! Os espinhos dorsais do Peixe Beatriz injetam veneno doloroso." },
      { texto: "B) Usar alicate de contenção sem encostar nos espinhos e devolver ao mar.", correta: true, feedback: "✅ Excelente! Pescador prevenido sempre usa alicate com peixes venenosos." }
    ]
  },
  {
    pergunta: "🦀 Desafio 3: Na hora de preparar caranguejo-uçá em casa, como evitar que as patas caiam na panela?",
    opcoes: [
      { texto: "A) Abater o caranguejo antes de ferver e lavar bem com escova.", correta: true, feedback: "✅ Na mosca! Como ensina o Juarez Ribeiro, abater antes evita que ele solte as patas na fervura!" },
      { texto: "B) Jogar direto na água gelada sem limpar.", correta: false, feedback: "❌ Errado! Além da lama do mangue, ele perde as patas se não for abatido antes." }
    ]
  }
];

let desafioAtual = 0;
let pontuacaoQuiz = 0;

function carregarDesafio() {
  const progEl = document.getElementById('quiz-progresso');
  const ptsEl = document.getElementById('quiz-pontos');
  const pergEl = document.getElementById('quiz-pergunta');
  const opcEl = document.getElementById('quiz-opcoes');
  const respEl = document.getElementById('quiz-resposta');
  const btnProx = document.getElementById('quiz-btn-proximo');

  if (!pergEl || !opcEl) return;

  respEl.classList.add('hidden');
  btnProx.classList.add('hidden');

  if (desafioAtual >= desafiosQuiz.length) {
    progEl.innerText = "Desafio Concluído!";
    pergEl.innerText = `🏆 Parabéns! Você fez ${pontuacaoQuiz} de ${desafiosQuiz.length * 100} pontos!`;
    opcEl.innerHTML = `<button onclick="reiniciarQuiz()" class="col-span-2 p-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition">🔄 Jogar Novamente</button>`;
    return;
  }

  const d = desafiosQuiz[desafioAtual];
  progEl.innerText = `Desafio ${desafioAtual + 1} de ${desafiosQuiz.length}`;
  ptsEl.innerText = `Pontuação: ${pontuacaoQuiz} pts`;
  pergEl.innerText = d.pergunta;

  opcEl.innerHTML = d.opcoes.map((op, idx) => `
    <button onclick="responderDesafio(${idx})" class="p-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-xs sm:text-sm text-slate-200 transition text-left">
      ${op.texto}
    </button>
  `).join('');
}

function responderDesafio(idx) {
  const d = desafiosQuiz[desafioAtual];
  const escolha = d.opcoes[idx];
  const respEl = document.getElementById('quiz-resposta');
  const btnProx = document.getElementById('quiz-btn-proximo');

  respEl.classList.remove('hidden');
  if (escolha.correta) {
    pontuacaoQuiz += 100;
    respEl.className = "text-sm text-emerald-300 font-semibold bg-emerald-950/60 p-4 rounded-xl border border-emerald-500/30";
  } else {
    respEl.className = "text-sm text-red-300 font-semibold bg-red-950/60 p-4 rounded-xl border border-red-500/30";
  }
  respEl.innerText = escolha.feedback;
  document.getElementById('quiz-pontos').innerText = `Pontuação: ${pontuacaoQuiz} pts`;
  btnProx.classList.remove('hidden');
}

function proximoDesafio() {
  desafioAtual++;
  carregarDesafio();
}

function reiniciarQuiz() {
  desafioAtual = 0;
  pontuacaoQuiz = 0;
  carregarDesafio();
}

// ==========================================================================
// 7. CONEXÃO YOUTUBE COM OS VÍDEOS DO CANAL (@conversadepescador192)
// ==========================================================================
const CHANNEL_ID = "UCskD-SwKij7DY4oorlTcGvQ";

function renderVideos(videos) {
  const grid = document.getElementById('youtube-videos-grid');
  if (!grid) return;
  grid.innerHTML = videos.slice(0, 9).map(v => `
    <a href="${v.videoUrl || v.url}" target="_blank" rel="noopener noreferrer" class="glass-card rounded-2xl overflow-hidden group block">
      <div class="relative h-48 overflow-hidden bg-slate-900">
        <img src="${v.img || v.thumb}" alt="${v.titulo || v.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
        <div class="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition flex items-center justify-center">
          <div class="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition">
            <svg class="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
      <div class="p-5">
        <span class="text-xs font-bold text-cyan-400">📍 Conversa de Pescador</span>
        <h3 class="text-white font-bold text-base mt-1 line-clamp-2 group-hover:text-amber-400 transition">${v.titulo || v.title}</h3>
        <p class="text-xs text-slate-400 mt-2">Assistir no YouTube ↗</p>
      </div>
    </a>
  `).join('');
}

async function loadChannelFeed() {
  const statusEl = document.getElementById('feed-status');
  renderVideos(receitas19VideosDatabase);
  try {
    const rssUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
    const data = await res.json();
    if (data.status === 'ok' && data.items && data.items.length > 0) {
      const liveVideos = data.items.map(item => {
        const match = item.link.match(/(?:v=|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        const hdThumb = match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : item.thumbnail;
        return { title: item.title, thumb: hdThumb, url: item.link };
      });
      renderVideos(liveVideos);
      if (statusEl) statusEl.innerHTML = `✅ Vídeos e Shorts mais recentes do canal <strong>Conversa de Pescador</strong> carregados!`;
    } else {
      if (statusEl) statusEl.innerHTML = `📺 Exibindo os vídeos oficiais do canal Conversa de Pescador.`;
    }
  } catch (err) {
    if (statusEl) statusEl.innerHTML = `📺 Exibindo os vídeos oficiais do canal Conversa de Pescador.`;
  }
}

function shareSiteWhatsApp() {
  window.open(`https://wa.me/?text=` + encodeURIComponent("Conheça o Portal Oficial do canal Conversa de Pescador com Juarez Ribeiro (19 Receitas dos vídeos, Radar Náutico e Simulador): https://www.youtube.com/@conversadepescador192"), '_blank');
}

// ==========================================================================
// 8. INICIALIZAÇÃO AO CARREGAR A PÁGINA
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderPeixes('todos');
  renderReceitas19('todas');
  carregarDesafio();
  loadChannelFeed();
});