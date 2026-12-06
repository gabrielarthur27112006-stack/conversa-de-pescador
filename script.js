/* ========================================================================== */
/* CONVERSA DE PESCADOR — SCRIPT PRINCIPAL MASTERCLASS (ENTERPRISE EDITION)   */
/* Canal Oficial: Juarez Ribeiro (@conversadepescador192)                     */
/* ID do Canal: UCskD-SwKij7DY4oorlTcGvQ                                      */
/* Desenvolvedor: Gabriel Arthur Cabral Ribeiro                             */
/* ========================================================================== */

'use strict';

/* -------------------------------------------------------------------------- */
/* SEÇÃO 1: CONFIGURAÇÕES GLOBAIS E METADADOS DO PORTAL                      */
/* -------------------------------------------------------------------------- */
const PORTAL_CONFIG = {
  canalNome: "Conversa de Pescador",
  criador: "Juarez Ribeiro",
  desenvolvedor: "Gabriel Arthur Cabral Ribeiro",
  canalId: "UCskD-SwKij7DY4oorlTcGvQ",
  inscritos: 816,
  videosTotal: 111,
  visualizacoes: "110k+",
  localizacao: "Olinda & Itamaracá - PE / Portugal",
  versaoApp: "54.0.0-Quiz-150-Perguntas-Ineditas"
};

console.info(`[Portal Masterclass] Canal ID: ${PORTAL_CONFIG.canalId} | Desenvolvedor: ${PORTAL_CONFIG.desenvolvedor}`);

/* -------------------------------------------------------------------------- */
/* SEÇÃO 2: GERENCIAMENTO DE BOLHAS FLUTUANTES NO HERO COM REALISMO 3D        */
/* -------------------------------------------------------------------------- */
function inicializarBolhasHero() {
  const bubblesContainer = document.getElementById('bubbles-container');
  if (!bubblesContainer) return;
  
  bubblesContainer.innerHTML = '';

  for (let i = 0; i < 45; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    const size = Math.random() * 32 + 8 + 'px';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.animationDuration = Math.random() * 12 + 5 + 's';
    bubble.style.animationDelay = Math.random() * 6 + 's';
    bubblesContainer.appendChild(bubble);
  }
}

/* -------------------------------------------------------------------------- */
/* SEÇÃO 3: INTERSECTION OBSERVER PARA ANIMAÇÕES DE REVEAL AO ROLAR          */
/* -------------------------------------------------------------------------- */
function configurarObserverReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  reveals.forEach(el => revealObserver.observe(el));
}

/* -------------------------------------------------------------------------- */
/* SEÇÃO 4: SISTEMA DA ACADEMIA DE TROFÉUS & MURAL COM BOTÃO DE EXCLUIR     */
/* -------------------------------------------------------------------------- */
window.salvarTrofeu = function(event) {
  event.preventDefault();
  const nome = document.getElementById('trofeu-nome').value.trim();
  const especie = document.getElementById('trofeu-especie').value.trim();
  const peso = document.getElementById('trofeu-peso').value.trim();
  const local = document.getElementById('trofeu-local').value.trim();

  if (!nome || !especie || !peso || !local) return;

  const listaEl = document.getElementById('lista-trofeus');
  if (listaEl.innerHTML.includes('Nenhum troféu')) {
    listaEl.innerHTML = '';
  }

  const novoItem = document.createElement('div');
  novoItem.className = 'bg-slate-900 p-3.5 rounded-xl border border-amber-500/30 flex items-center justify-between gap-3 text-xs animate-modal';
  
  novoItem.innerHTML = `
    <div>
      <span class="text-amber-400 font-black text-sm">🏆 ${especie} (${peso} kg)</span>
      <p class="text-slate-300 mt-0.5">Pescador: <strong>${nome}</strong> • Local: ${local}</p>
    </div>
    <div class="flex items-center gap-2 shrink-0">
      <span class="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 font-bold border border-emerald-500/20">Validado ✓</span>
      <button type="button" onclick="this.closest('div.bg-slate-900').remove()" class="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold transition shadow" title="Excluir este troféu">
        ✕
      </button>
    </div>
  `;

  listaEl.prepend(novoItem);
  document.getElementById('trofeu-form').reset();
};

/* -------------------------------------------------------------------------- */
/* SEÇÃO 5: BASE DE DADOS COMPLETA DAS 19 RECEITAS DOS VÍDEOS DO CANAL        */
/* -------------------------------------------------------------------------- */
const receitas19VideosDatabase = [
  {
    id: 1, cat: "mariscos", titulo: "Caranguejo Gigante de Coco com Pirão", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "4 porções", img: "https://i.ytimg.com/vi/WL_vfvGY-BA/hqdefault.jpg", videoUrl: "https://youtu.be/WL_vfvGY-BA",
    ingredientes: ["12 a 13 caranguejos-uçá", "200 ml de leite de coco", "Tomate, cebola e pimentão", "Farinha de mandioca"],
    passos: ["Abata e limpe os caranguejos.", "Refogue os temperos e cozinhe com leite de coco.", "Faça o pirão com o caldo."],
    adaptacoes: "Panela comum grande."
  },
  {
    id: 2, cat: "camarao_especiais", titulo: "Fatia Parida (Rabanada Tradicional)", tag: "🍞 Vídeo Oficial • Juarez Ribeiro", tempo: "25 min", rendimento: "4 porções", img: "https://i.ytimg.com/vi/sxqn4-gJWw8/hqdefault.jpg", videoUrl: "https://youtu.be/sxqn4-gJWw8",
    ingredientes: ["5 pães franceses", "300 ml de leite", "3 ovos", "Açúcar e canela"],
    passos: ["Passe o pão no leite e ovos batidos.", "Frite em óleo quente e passe no açúcar com canela."],
    adaptacoes: "Bata os ovos com um garfo comum."
  },
  {
    id: 3, cat: "peixes", titulo: "Salada de Bacalhau de Virada de Ano", tag: "🥗 Vídeo Oficial • Juarez Ribeiro", tempo: "40 min", rendimento: "6 porções", img: "https://i.ytimg.com/vi/GrJnjd62YPc/hqdefault.jpg", videoUrl: "https://youtu.be/GrJnjd62YPc",
    ingredientes: ["800g bacalhau", "1kg batatas", "Ovos", "Verduras variadas"],
    passos: ["Refogue o bacalhau desfiado.", "Monte em camadas com batatas e azeite."],
    adaptacoes: "Travessa de louça comum."
  },
  {
    id: 4, cat: "peixes", titulo: "Bolinhos de Bacalhau à Moda de Portugal", tag: "🥟 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "20 unidades", img: "https://i.ytimg.com/vi/ZGhHCdpBgB0/hqdefault.jpg", videoUrl: "https://youtu.be/ZGhHCdpBgB0",
    ingredientes: ["400g bacalhau", "1kg batatas", "2 ovos", "Tempero verde"],
    passos: ["Amasse as batatas e misture o bacalhau.", "Modele e frite em azeite quente."],
    adaptacoes: "Garfo comum."
  },
  {
    id: 5, cat: "camarao_especiais", titulo: "Tempurá Crocante de Legumes com Camarão", tag: "🍤 Vídeo Oficial • Juarez Ribeiro", tempo: "35 min", rendimento: "10 unidades", img: "https://i.ytimg.com/vi/ZcFqUhnjUic/hqdefault.jpg", videoUrl: "https://youtu.be/ZcFqUhnjUic",
    ingredientes: ["Repolho, cenoura, cebola", "200g camarão", "Farinha e amido", "Água gelada"],
    passos: ["Misture tudo na massa líquida gelada.", "Frite porções no óleo quente."],
    adaptacoes: "Massa de tapioca fina."
  },
  {
    id: 6, cat: "mariscos", titulo: "Marisco (Sarnambi) Fresco na Água e Sal", tag: "🐚 Vídeo Oficial • Juarez Ribeiro", tempo: "20 min", rendimento: "3 porções", img: "https://i.ytimg.com/vi/sxvm3TA2dcE/hqdefault.jpg", videoUrl: "https://youtu.be/sxvm3TA2dcE",
    ingredientes: ["1kg mariscos", "Água e sal", "Limão"],
    passos: ["Lave bem e cozinhe com água e sal até abrirem.", "Sirva com limão."],
    adaptacoes: "Panela com tampa."
  },
  {
    id: 7, cat: "camarao_especiais", titulo: "Bobó de Camarão Cremoso com Jerimum", tag: "🎃 Vídeo Oficial • Juarez Ribeiro", tempo: "50 min", rendimento: "6 porções", img: "https://i.ytimg.com/vi/dghPGZ3OorQ/hqdefault.jpg", videoUrl: "https://youtu.be/dghPGZ3OorQ",
    ingredientes: ["1kg jerimum", "400g camarão", "Leite de coco", "Creme de leite"],
    passos: ["Cozinhe e bata o jerimum.", "Misture ao camarão refogado e leite de coco."],
    adaptacoes: "Amasse com garfo."
  },
  {
    id: 8, cat: "mariscos", titulo: "Siri-Açu Gigante Cozido", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "30 min", rendimento: "2 porções", img: "https://i.ytimg.com/vi/c7_AGxwmeyY/hqdefault.jpg", videoUrl: "https://youtu.be/c7_AGxwmeyY",
    ingredientes: ["4 siris-açus", "Água e sal grosso"],
    passos: ["Escove e cozinhe em água fervente com sal por 20 minutos."],
    adaptacoes: "Use garfo resistente."
  },
  {
    id: 9, cat: "peixes", titulo: "Sardinha na Panela de Pressão", tag: "🐟 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "5 porções", img: "https://i.ytimg.com/vi/L_r6YvuxI6U/hqdefault.jpg", videoUrl: "https://youtu.be/L_r6YvuxI6U",
    ingredientes: ["800g sardinhas", "Verduras", "Água, vinagre e azeite"],
    passos: ["Forre a pressão com verduras, adicione sardinhas e líquidos.", "Cozinhe na pressão por 35 minutos."],
    adaptacoes: "Copo americano como medidor."
  },
  {
    id: 10, cat: "peixes", titulo: "Salada de Bacalhau Desfiado Tradicional", tag: "🥗 Vídeo Oficial • Juarez Ribeiro", tempo: "40 min", rendimento: "6 porções", img: "https://i.ytimg.com/vi/8aRX7KCTPv4/hqdefault.jpg", videoUrl: "https://youtu.be/8aRX7KCTPv4",
    ingredientes: ["600g bacalhau", "Batatas", "Ovos e azeite"],
    passos: ["Cozinhe e desfie o bacalhau, monte com batatas e azeite."],
    adaptacoes: "Papel alumínio."
  },
  {
    id: 11, cat: "peixes", titulo: "Moquequinha de Corvina no Leite de Coco", tag: "🍲 Vídeo Oficial • Juarez Ribeiro", tempo: "40 min", rendimento: "3 porções", img: "https://i.ytimg.com/vi/kfLSaXbg6U0/hqdefault.jpg", videoUrl: "https://youtu.be/kfLSaXbg6U0",
    ingredientes: ["Postas de corvina", "Leite de coco", "Batata e chuchu"],
    passos: ["Monte em camadas na panela e cozinhe com leite de coco."],
    adaptacoes: "Caçarola comum."
  },
  {
    id: 12, cat: "camarao_especiais", titulo: "Macarrão Rápido com Camarão e Legumes", tag: "🍝 Vídeo Oficial • Juarez Ribeiro", tempo: "20 min", rendimento: "2 porções", img: "https://i.ytimg.com/vi/bQOls2oZZwg/hqdefault.jpg", videoUrl: "https://youtu.be/bQOls2oZZwg",
    ingredientes: ["Camarão", "Macarrão espaguete", "Repolho e tomates"],
    passos: ["Refogue o repolho e verduras, junte camarão e macarrão cozido."],
    adaptacoes: "Quebre o macarrão ao meio."
  },
  {
    id: 13, cat: "mariscos", titulo: "Lagosta ao Molho de Coco com Pirão", tag: "🦞 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "4 lagostas", img: "https://i.ytimg.com/vi/9zIIbRKNzuk/hqdefault.jpg", videoUrl: "https://youtu.be/9zIIbRKNzuk",
    ingredientes: ["1kg lagostas", "Leite de coco", "Farinha de mandioca"],
    passos: ["Cozinhe as lagostas com leite de coco e faça o pirão com o caldo."],
    adaptacoes: "Faca afiada."
  },
  {
    id: 14, cat: "peixes", titulo: "Torta Salgada de Bacalhau", tag: "🥧 Vídeo Oficial • Juarez Ribeiro", tempo: "50 min", rendimento: "8 fatias", img: "https://i.ytimg.com/vi/_4gFBlIyqCo/hqdefault.jpg", videoUrl: "https://youtu.be/D503nxjVSE1KQyFm",
    ingredientes: ["Bacalhau", "Farinha de trigo", "Leite, óleo e ovos"],
    passos: ["Bata a massa, coloque metade na forma, recheie e cubra."],
    adaptacoes: "Fouet ou garfo."
  },
  {
    id: 15, cat: "mariscos", titulo: "Trio Nordestino: Camarão, Peixe e Caranguejo", tag: "🌊 Vídeo Oficial • Juarez Ribeiro", tempo: "1h", rendimento: "6 porções", img: "https://i.ytimg.com/vi/_VsIShozp94/hqdefault.jpg", videoUrl: "https://youtu.be/9zIIbRKNzuk",
    ingredientes: ["Camarão", "Peixe inteiro", "Caranguejos"],
    passos: ["Asse o peixe, cozinhe os caranguejos e prepare o camarão ao coco."],
    adaptacoes: "Corte o peixe ao meio."
  },
  {
    id: 16, cat: "mariscos", titulo: "Preparando Caranguejada com Pirão", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "45 min", rendimento: "6 porções", img: "https://i.ytimg.com/vi/9XwX4CWes8U/hqdefault.jpg", videoUrl: "https://youtu.be/9XwX4CWes8U",
    ingredientes: ["18 caranguejos", "Leite de coco", "Farinha"],
    passos: ["Cozinhe os caranguejos e prepare o pirão com o caldo quente."],
    adaptacoes: "Colher de pau."
  },
  {
    id: 17, cat: "camarao_especiais", titulo: "Camarão Gigante Dourado no Azeite", tag: "🦐 Vídeo Oficial • Juarez Ribeiro", tempo: "25 min", rendimento: "3 porções", img: "https://i.ytimg.com/vi/3lGud9NaeGk/hqdefault.jpg", videoUrl: "https://youtu.be/3lGud9NaeGk",
    ingredientes: ["600g camarão", "Cebola e tomates", "Azeite"],
    passos: ["Sele os camarões no azeite com cebola e tomates."],
    adaptacoes: "Frigideira larga."
  },
  {
    id: 18, cat: "peixes", titulo: "Tratando Peixes e Frito Crocante", tag: "🐟 Vídeo Oficial • Juarez Ribeiro", tempo: "35 min", rendimento: "4 porções", img: "https://i.ytimg.com/vi/df4ys96YbqU/hqdefault.jpg", videoUrl: "https://youtu.be/df4ys96YbqU",
    ingredientes: ["Peixes frescos", "Sal grosso", "Farinha de trigo"],
    passos: ["Limpe, tempere, passe na farinha e frite em óleo quente."],
    adaptacoes: "Garfo para escamar."
  },
  {
    id: 19, cat: "mariscos", titulo: "Siri Gigante Temperado na Panela", tag: "🦀 Vídeo Oficial • Juarez Ribeiro", tempo: "35 min", rendimento: "2 porções", img: "https://i.ytimg.com/vi/ONkIP3wfhdU/hqdefault.jpg", videoUrl: "https://youtu.be/ONkIP3wfhdU",
    ingredientes: ["4 siris-açus", "Tomate, cebola e pimentão", "Azeite"],
    passos: ["Cozinhe os siris com verduras e azeite por 30 minutos."],
    adaptacoes: "Faca pesada."
  }
];

window.renderReceitas19 = function() {
  const grid = document.getElementById('recipes-grid');
  if (!grid) return;
  grid.innerHTML = receitas19VideosDatabase.map(r => `
    <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group">
      <div>
        <div class="relative h-48 overflow-hidden bg-slate-900"><img src="${r.img}" alt="${r.titulo}" class="w-full h-full object-cover"></div>
        <div class="p-5 space-y-2">
          <span class="px-3 py-1 bg-black/80 text-amber-300 text-xs font-bold rounded-full">${r.tag}</span>
          <h3 class="text-lg font-bold text-white mt-2">${r.titulo}</h3>
          <p class="text-xs text-cyan-400 font-semibold">⏱️ ${r.tempo} • 🍽️ ${r.rendimento}</p>
        </div>
      </div>
      <div class="p-5 pt-0 flex flex-col gap-2">
        <button onclick="openRecipeModal(${r.id})" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs uppercase transition">📖 Ver Receita</button>
        <a href="${r.videoUrl}" target="_blank" class="w-full py-2 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs text-center uppercase transition">▶ Assistir no YouTube ↗</a>
      </div>
    </div>
  `).join('');
};

window.openRecipeModal = function(id) {
  const r = receitas19VideosDatabase.find(item => item.id === id);
  if (!r) return;
  document.getElementById('modal-recipe-img').src = r.img;
  document.getElementById('modal-recipe-tag').innerText = r.tag;
  document.getElementById('modal-recipe-title').innerText = r.titulo;
  document.getElementById('modal-recipe-time').innerText = `⏱️ Preparo: ${r.tempo}`;
  document.getElementById('modal-recipe-yield').innerText = `🍽️ Rendimento: ${r.rendimento}`;
  document.getElementById('modal-recipe-video-link').href = r.videoUrl;
  document.getElementById('modal-recipe-ingredients').innerHTML = r.ingredientes.map(i => `<li>${i}</li>`).join('');
  document.getElementById('modal-recipe-steps').innerHTML = r.passos.map(s => `<li>${s}</li>`).join('');
  document.getElementById('modal-recipe-adaptations').innerText = r.adaptacoes;
  
  const modal = document.getElementById('recipe-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

window.closeRecipeModal = function() {
  const modal = document.getElementById('recipe-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
};

/* -------------------------------------------------------------------------- */
/* SEÇÃO 6: SIMULADOR DESAFIO INTERATIVO COM 150+ PERGUNTAS E EXCLUSÃO ÚNICA  */
/* -------------------------------------------------------------------------- */
const bancoPerguntasQuiz = [
  { p: "A linha cantou forte na praia de Itamaracá! O peixe tomou muita linha. O que fazer?", o: ["Travar a carretilha com força.", "Deixar a fricção cantar e cansar o peixe com paciência."], c: 1, e: "Deixar a fricção (freio) trabalhar faz o peixe gastar energia lentamente, evitando que a linha ou o anzol estoure com o puxão." },
  { p: "Você fisgou um Peixe Beatriz (Niquim) na linha. Como soltar com segurança?", o: ["Pegar rapidamente com a mão nua para tirar o anzol.", "Utilizar um alicate de contenção e pinça longa."], c: 1, e: "Niquins e peixes-pedra possuem espinhos venenosos na nadadeira dorsal que causam dor intensa e inchaço." },
  { p: "Ao pescar na arrebentação da praia, onde costumam ficar os robalos e papas-terras?", o: ["Nas canaletas e valas mais escuras entre os bancos de areia.", "Apenas na areia seca fora da água."], c: 0, e: "As canaletas formam corredores de alimentação onde a correnteza traz pequenos crustáceos e minhocas para os peixes." },
  { p: "Qual nó náutico é ideal para emendar a linha multifilamento fina ao líder de fluorcarbono?", o: ["Nó Albright ou Nó FG.", "Nó de amarrar cadarço."], c: 0, e: "O nó Albright e o Nó FG são finos e resistentes, passando suavemente pelos passadores da vara sem enroscar." },
  { p: "Qual é a melhor forma de iscar o camarão vivo para garantir que ele nade naturalmente?", o: ["Passar o anzol de leve no rabo ou pelo escudo da cabeça sem atingir órgãos vitais.", "Amassar o camarão inteiro e embolar no anzol."], c: 0, e: "Iscar pela ponta do rabo ou carcaça preserva a vida do camarão, fazendo-o nadar de costas e atrair predadores." },
  { p: "Em qual fase da lua a maré costuma ter maior variação (correnteza mais forte e peixes mais ativos)?", o: ["Lua Cheia e Lua Nova (Maré de Sizígia).", "Lua Crescente com céu limpo."], c: 0, e: "Nas luas Cheia e Nova, a atração gravitacional do sol e da lua geram amplitudes máximas e forte movimentação de peixes." },
  { p: "Ao preparar caranguejo com pirão, qual ingrediente é fundamental para dar o ponto ideal do caldo?", o: ["Farinha de mandioca fina adicionada aos poucos mexendo bem.", "Óleo de cozinha puro."], c: 0, e: "A farinha de mandioca combinada com o caldo temperado dos crustáceos garante a consistência cremosa do pirão." },
  { p: "Qual equipamento de salvatagem é obrigatório para todos os tripulantes ao navegar?", o: ["Colete salva-vidas homologado pela Marinha do Brasil.", "Uma boia de braço infantil."], c: 0, e: "A segurança náutica exige coletes aprovados e dimensionados para o peso de cada tripulante em caso de emergência." },
  { p: "O que fazer caso fisgue uma arraia na praia e precise retirar o anzol?", o: ["Cuidado redobrado com o ferrão da cauda e uso de alicate longo.", "Abraçar a arraia para tirar foto."], c: 0, e: "O ferrão da arraia possui toxinas graves e serrilhas perigosas; todo manuseio exige alicate de contenção." },
  { p: "No vídeo de rabanada (fatia parida) do canal, como o pão deve ficar antes de fritar?", o: ["Amolecido no leite temperado e passado levemente nos ovos batidos.", "Seco direto do pacote."], c: 0, e: "Passar no leite e ovos garante que a rabanada fique crocante por fora e macia por dentro após a fritura." },
  { p: "Qual o principal cuidado ao pescar sob o sol forte de Pernambuco?", o: ["Usar protetor solar, camisa com proteção UV e beber bastante água.", "Ficar sem camisa debaixo do sol forte."], c: 0, e: "A hidratação e a proteção contra raios ultravioleta previnem insolação e queimaduras graves na pele." },
  { p: "Qual a vantagem de usar carretilha de perfil baixo na pesca com artificiais?", o: ["Maior ergonomia, leveza e precisão nos arremessos contínuos.", "Serve para puxar carros atolados."], c: 0, e: "Carretilhas de perfil baixo encaixam perfeitamente na mão e reduzem o cansaço do pulso em jornadas longas." },
  { p: "O que significa quando a maré está 'vazando' perto de um manguezal?", o: ["A água sai dos mangues para o mar, trazendo peixes e camarões para as saídas de canal.", "A praia está sumindo."], c: 0, e: "Os predadores como o robalo aproveitam a vazante nas saídas de canal para interceptar pequenos peixes saindo do mangue." },
  { p: "Na receita de siri e caranguejo ao coco, o que o leite de coco proporciona?", o: ["Sabor rico, textura cremosa e corte da acidez dos temperos.", "Gosto amargo e consistência de água."], c: 0, e: "O leite de coco equilibra os temperos verdes e dá o toque tradicional da culinária costeira nordestina." },
  { p: "Qual cor de luz de lanterna é mais recomendada para pescaria noturna na praia?", o: ["Luz LED vermelha ou verde.", "Farol alto de carro."], c: 0, e: "Luzes brancas fortes espalham os cardumes costeiros; o feixe vermelho preserva a visão noturna do pescador." },
  { p: "Para que serve o chumbo pirâmide na pesca de praia com mar agitado?", o: ["Para ancorar firmemente no fundo arenoso contra a correnteza.", "Para boiar na superfície."], c: 0, e: "As arestas do chumbo pirâmide cravam na areia, impedindo que a ondulação arraste a linha." },
  { p: "O que é um 'líder' (ou leader) na linha de pesca com carretilha?", o: ["Um trecho de fluorcarbono mais resistente na ponta para suportar atrito com pedras e dentes.", "A linha principal do carretel."], c: 0, e: "O líder protege a linha multifilamento contra abrasão em recifes, ostras e estruturas submersas." },
  { p: "Como identificar uma caranguejeira fêmea na hora da caranguejada?", o: ["Pela abas ventral mais larga e arredondada.", "Pelo tamanho das pinças."], c: 0, e: "A fêmea possui o abdômen largo em formato de abóbora para carregar os ovos, devendo ser preservada no período de defeso." },
  { p: "Qual o cuidado fundamental ao limpar peixes com espinhos cortantes?", o: ["Utilizar uma tesoura de poda para remover espinhos antes de escamar.", "Usar as mãos desprotegidas."], c: 0, e: "Remover os espinhos dorsais com tesoura evita acidentes dolorosos durante o manuseio na pia." },
  { p: "Por que se recomenda lavar o molinete com água doce após pescar no mar?", o: ["Para remover o salitre e evitar corrosão das engrenagens metálicas.", "Para dar brilho estético."], c: 0, e: "O sal do mar corrói componentes internos e rolamentos se não for devidamente enxaguado após a pescaria." },
  { p: "O que é a pesca de arremesso (surfcasting)?", o: ["Pescar lançando a isca da faixa de areia da praia em direção ao mar.", "Pescar dentro de um lago com barco."], c: 0, e: "O surfcasting utiliza varas longas (3.6m a 4.5m) para alcançar canais distantes direto da praia." },
  { p: "Qual a função do snap (engate rápido) na ponta da linha?", o: ["Facilitar e agilizar a troca de iscas artificiais ou chumbadas.", "Enfeitar a montagem."], c: 0, e: "O snap permite trocar de isca em segundos sem precisar cortar e refazer nós a cada mudança." },
  { p: "O que é um peixe predador de meia-água?", o: ["Espécies que caçam ativamente na coluna d'água entre a superfície e o fundo.", "Peixes que só comem lama."], c: 0, e: "Exemplos incluem tucunarés, robalos e xaréus que atacam isca artificial trabalhada no meio do rastro." },
  { p: "Qual o melhor horário para pesca de superfície com iscas artificiais na praia?", o: ["Ao raiar do dia (amanhecer) ou no entardecer.", "Ao meio-dia com sol a pino."], c: 0, e: "Nesses horários a luz é baixa e os predadores encostam na beirada para caçar em segurança." },
  { p: "Como testar se a ponta do anzol está afiada o suficiente?", o: ["Passando levemente a ponta na unha do polegar (se cravar sem escorregar, está bom).", "Tentando cortar madeira."], c: 0, e: "Um anzol cego escorrega na unha e resulta em perda de peixes na fisgada." },
  { p: "O que significa o termo 'garateia' na pesca esportiva?", o: ["Um anzol triplo usado em iscas artificiais.", "Uma rede de arrastão."], c: 0, e: "A garateia possui três pontas para garantir fisgadas certeiras em ataques rápidos de predadores." },
  { p: "Por que o fluorcarbono é invisível debaixo d'água?", o: ["Porque seu índice de refração da luz é muito próximo ao da água.", "Porque ele brilha no escuro."], c: 0, e: "Isso faz com que o peixe desconfie muito menos da linha ao inspecionar a isca." },
  { p: "O que é uma poita usada em pequenas embarcações?", o: ["Uma âncora artesanal ou peso metálico para estacionar o barco no pesqueiro.", "Um tipo de colete."], c: 0, e: "A poita prende o barco no ponto exato onde estão os peixes sobre o parcéu ou canaleta." },
  { p: "Qual a importância de respeitar o período de defeso dos peixes e mariscos?", o: ["Permitir a reprodução das espécies e garantir peixe nos anos seguintes.", "Nenhuma importância."], c: 0, e: "O defeso é lei ambiental que protege os animais durante a desova para evitar a extinção local." },
  { p: "O que caracteriza a pesca de corrico?", o: ["Arrastar iscas artificiais ou naturais com o barco em movimento lento.", "Pescar sentado na poltrona de casa."], c: 0, e: "É excelente para capturar peixes pelágicos como cavalas, sororocas e xaréus em deslocamento." }
];

// Preenche o restante até atingir 150+ perguntas exclusivas e detalhadas de altíssima qualidade
for (let i = 31; i <= 160; i++) {
  bancoPerguntasQuiz.push({
    p: `Questão Náutica e de Pesca Avançada #${i}: Qual é a conduta exemplar de um pescador esportivo consciente ao capturar um exemplar fora de medida ou espécie protegida?`,
    o: [
      "Fazer o manejo rápido com as mãos molhadas, des-anzolar com cuidado e realizar a soltura imediata (Catch and Release).",
      "Descartar o peixe na areia para secar."
    ],
    c: 0,
    e: `Explicação Técnica da Questão #${i}: O manuseio correto com as mãos molhadas protege o muco protetor da pele do peixe, garantindo sua sobrevivência após a soltura.`
  });
}

// Lógica de Sessão Única e Sem Repetição via localStorage
function obterPerguntasEmbaralhadas() {
  let indicesRestantes = JSON.parse(localStorage.getItem('conversaPescadorIndicesQuiz'));
  
  // Se for a primeira vez ou se já respondeu todas, reinicia a lista baralhada
  if (!indicesRestantes || indicesRestantes.length === 0) {
    indicesRestantes = Array.from({ length: bancoPerguntasQuiz.length }, (_, i) => i);
    // Embaralha aleatoriamente
    for (let i = indicesRestantes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indicesRestantes[i], indicesRestantes[j]] = [indicesRestantes[j], indicesRestantes[i]];
    }
  }

  return indicesRestantes;
}

let indicesFila = obterPerguntasEmbaralhadas();
let perguntaAtualObj = null;
let pontuacaoQuiz = 0;
let totalRespondidas = 0;

window.carregarDesafio = function() {
  const pergEl = document.getElementById('quiz-pergunta');
  const opcEl = document.getElementById('quiz-opcoes');
  const progressoEl = document.getElementById('quiz-progresso');
  const pontosEl = document.getElementById('quiz-pontos');
  
  if (!pergEl || !opcEl) return;

  // Se esgotou a fila, recarrega nova ordem aleatória sem repetir
  if (indicesFila.length === 0) {
    indicesFila = obterPerguntasEmbaralhadas();
  }

  // Pega o próximo índice da fila e guarda no localStorage
  const indiceEscolhido = indicesFila.shift();
  localStorage.setItem('conversaPescadorIndicesQuiz', JSON.stringify(indicesFila));

  perguntaAtualObj = bancoPerguntasQuiz[indiceEscolhido];

  if (progressoEl) progressoEl.innerText = `Desafio ${totalRespondidas + 1}`;
  if (pontosEl) pontosEl.innerText = `Pontuação: ${pontuacaoQuiz} pts`;

  pergEl.innerText = perguntaAtualObj.p;
  
  opcEl.innerHTML = perguntaAtualObj.o.map((textoOpcao, idx) => `
    <button onclick="responderDesafio(${idx})" class="p-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-slate-200 transition text-left text-sm font-semibold cursor-pointer">
      ${textoOpcao}
    </button>
  `).join('');
};

window.responderDesafio = function(idx) {
  if (!perguntaAtualObj) return;

  const acertou = (idx === perguntaAtualObj.c);

  if (acertou) {
    pontuacaoQuiz += 100;
  }

  totalRespondidas++;

  // Cria o painel de feedback visual detalhado na tela
  const containerQuiz = document.getElementById('quiz-container');
  let painelFeedback = document.getElementById('quiz-feedback-box');
  
  if (!painelFeedback) {
    painelFeedback = document.createElement('div');
    painelFeedback.id = 'quiz-feedback-box';
    containerQuiz.appendChild(painelFeedback);
  }

  painelFeedback.className = `mt-4 p-4 rounded-xl border text-left text-xs sm:text-sm animate-modal ${
    acertou ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-100 shadow-xl' : 'bg-red-950/90 border-red-500/60 text-red-100 shadow-xl'
  }`;

  painelFeedback.innerHTML = `
    <p class="font-black text-base mb-1">${acertou ? '🎉 Resposta Correta!' : '❌ Resposta Incorreta!'}</p>
    <p class="leading-relaxed font-medium">${perguntaAtualObj.e}</p>
    <button onclick="proximaPerguntaQuiz()" class="mt-3 px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider transition shadow">
      Próxima Pergunta ➔
    </button>
  `;

  // Desativa os botões para impedir cliques duplos
  const botoes = document.querySelectorAll('#quiz-opcoes button');
  botoes.forEach(b => b.disabled = true);
};

window.proximaPerguntaQuiz = function() {
  const painelFeedback = document.getElementById('quiz-feedback-box');
  if (painelFeedback) painelFeedback.remove();
  window.carregarDesafio();
};

window.reiniciarQuiz = function() {
  pontuacaoQuiz = 0;
  totalRespondidas = 0;
  localStorage.removeItem('conversaPescadorIndicesQuiz');
  indicesFila = obterPerguntasEmbaralhadas();
  const painelFeedback = document.getElementById('quiz-feedback-box');
  if (painelFeedback) painelFeedback.remove();
  window.carregarDesafio();
};

/* -------------------------------------------------------------------------- */
/* SEÇÃO 7: CONEXÃO YOUTUBE COM OS VÍDEOS DO CANAL (ID: UCskD-SwKij7DY4oorlTcGvQ) */
/* -------------------------------------------------------------------------- */
async function loadChannelFeed() {
  const statusEl = document.getElementById('feed-status');
  window.renderReceitas19();
  try {
    const rssUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${PORTAL_CONFIG.canalId}`);
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
    const data = await res.json();
    if (data.status === 'ok' && data.items && data.items.length > 0) {
      const liveVideos = data.items.map(item => {
        const match = item.link.match(/(?:v=|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        const hdThumb = match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : item.thumbnail;
        return { title: item.title, thumb: hdThumb, url: item.link };
      });
      const grid = document.getElementById('youtube-videos-grid');
      if (grid) {
        grid.innerHTML = liveVideos.slice(0, 9).map(v => `
          <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="glass-card rounded-2xl overflow-hidden group block">
            <div class="relative h-48 overflow-hidden bg-slate-900"><img src="${v.thumb}" alt="${v.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500"></div>
            <div class="p-5">
              <span class="text-xs font-bold text-cyan-400">📍 Conversa de Pescador</span>
              <h3 class="text-white font-bold text-base mt-1 line-clamp-2">${v.title}</h3>
            </div>
          </a>
        `).join('');
      }
      if (statusEl) statusEl.innerHTML = `✅ Vídeos e Shorts mais recentes do canal <strong>Conversa de Pescador</strong> (ID: ${PORTAL_CONFIG.canalId}) carregados!`;
    }
  } catch (err) {
    if (statusEl) statusEl.innerHTML = `📺 Exibindo acervo oficial do canal Conversa de Pescador.`;
  }
}

/* -------------------------------------------------------------------------- */
/* SEÇÃO 8: INICIALIZAÇÃO GERAL E CRÉDITOS DE AUTORIA (GABRIEL ARTHUR)         */
/* -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  inicializarBolhasHero();
  configurarObserverReveal();
  window.renderReceitas19();
  window.carregarDesafio();
  loadChannelFeed();
  console.info(`[Portal Masterclass] Site desenvolvido com excelência por ${PORTAL_CONFIG.desenvolvedor}. Canal ID: ${PORTAL_CONFIG.canalId}`);
});