// 1. Bolhas Animadas
const bubblesContainer = document.getElementById('bubbles-container');
if (bubblesContainer) {
  for (let i = 0; i < 18; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    const size = Math.random() * 22 + 8 + 'px';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.animationDuration = Math.random() * 10 + 7 + 's';
    bubble.style.animationDelay = Math.random() * 5 + 's';
    bubblesContainer.appendChild(bubble);
  }
}

// 2. Animação Reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// 3. Filtro de Peixes
function filterFish(category, btnClicked) {
  const cards = document.querySelectorAll('.fish-card');
  const buttons = document.querySelectorAll('.fish-filter-btn');

  buttons.forEach(btn => {
    btn.classList.remove('bg-cyan-500', 'text-slate-950');
    btn.classList.add('bg-slate-800', 'text-slate-200');
  });
  if (btnClicked) {
    btnClicked.classList.remove('bg-slate-800', 'text-slate-200');
    btnClicked.classList.add('bg-cyan-500', 'text-slate-950');
  }

  cards.forEach(card => {
    card.style.display = (category === 'todos' || card.dataset.category === category) ? 'flex' : 'none';
  });
}

// 4. Montador Inteligente de Traia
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
document.addEventListener("DOMContentLoaded", () => { calcularTraia(); });

// 5. Compartilhamento
function shareSiteWhatsApp() {
  const textoEl = document.getElementById('texto-divulgacao');
  const texto = textoEl ? encodeURIComponent(textoEl.innerText.trim()) : '';
  window.open(`https://wa.me/?text=${texto}`, '_blank');
}

function copiarTextoDivulgacao() {
  const textoEl = document.getElementById('texto-divulgacao');
  if (!textoEl) return;
  const texto = textoEl.innerText.trim();
  navigator.clipboard.writeText(texto).then(() => {
    const btn = document.getElementById('btn-copiar');
    if (btn) {
      btn.innerText = "✅ Convite Copiado!";
      setTimeout(() => { btn.innerText = "📋 Copiar Convite"; }, 2500);
    }
  });
}

// 6. Conexão Completa com o Canal do YouTube (UCskD-SwKij7DY4oorlTcGvQ)
const CHANNEL_ID = "UCskD-SwKij7DY4oorlTcGvQ";
const CHANNEL_URL = "https://www.youtube.com/channel/UCskD-SwKij7DY4oorlTcGvQ";

const fallbackVideos = [
  { title: "PESCARIA NOTURNA: A Primeira Pescaria a Noite do Conversa de Pescador", local: "Ilha de Itamaracá - PE", date: "24:19 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "PERIGO NO MAR, Mas pegamos muito Peixe na Ilha de Itamaracá (Alerta Peixe Beatriz)", local: "Ilha de Itamaracá - PE", date: "16:25 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "ELAS TAMBÉM PESCAM: Aventura com muito Peixe Bruto em Itamaracá", local: "Ilha de Itamaracá - PE", date: "25:34 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "PESCARIA ENTRE AMIGOS Praia de Pau Amarelo — Deu Peixe Bruto", local: "Praia de Pau Amarelo - PE", date: "22:03 • Vídeo Completo", thumb: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "VIAGEM A BRAGA — COMBOIO PORTUGAL", local: "Braga - Portugal", date: "Post Especial / Viagem", thumb: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "Caranguejo Direto de Olinda Pernambuco", local: "Olinda - PE", date: "Shorts • Cozinha do Pescador", thumb: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL },
  { title: "Peixe Bruto Quebrou o Descanso — Quase Leva Tudo na Praia de Itamaracá", local: "Ilha de Itamaracá - PE", date: "Shorts • Momento Épico", thumb: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80", url: CHANNEL_URL }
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
      renderVideos(fallbackVideos);
      if (statusEl) statusEl.innerHTML = `📺 Exibindo a galeria completa de destaques do canal.`;
    }
  } catch (err) {
    renderVideos(fallbackVideos);
    if (statusEl) statusEl.innerHTML = `📺 Exibindo a galeria completa de destaques do canal.`;
  }
}

loadChannelFeed();