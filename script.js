/* ============================================
   QUADRO 616 — dados reais extraídos de
   https://www.marvel.com/articles (ago/2026)
   ============================================ */

const NEWS = [
  {
    cat: "filmes",
    label: "Filmes",
    time: "2 dias atrás",
    title: "D23 2026: elenco de 'Avengers: Doomsday' mostra novas cenas e pôster",
    desc: "Durante a D23 2026, o elenco do filme apresentou material inédito e a primeira arte oficial do próximo grande evento dos Vingadores.",
    url: "https://www.marvel.com/articles/movies/avengers-doomsday-cast-d23-2026-new-footage-poster-robert-downey-jr-chris-evans-hayley-atwell"
  },
  {
    cat: "filmes",
    label: "Filmes",
    time: "2 dias atrás",
    title: "D23 2026: Marvel Studios revela o elenco de 'X-Men'",
    desc: "A Marvel Studios confirmou os nomes escalados para o novo projeto dos X-Men dentro do MCU, anunciado durante a convenção D23.",
    url: "https://www.marvel.com/articles/movies/marvel-studios-x-men-cast-d23-2026-announcement"
  },
  {
    cat: "filmes",
    label: "Filmes",
    time: "3 semanas atrás",
    title: "Marvel Studios anuncia filme do 'Ghost Rider' estrelado por Ryan Gosling",
    desc: "O anúncio foi feito ao vivo na San Diego Comic-Con 2026, confirmando Ryan Gosling no papel principal do novo Motoqueiro Fantasma.",
    url: "https://www.marvel.com/articles/movies/marvel-studios-ghost-rider-ryan-gosling-comic-con-2026"
  },
  {
    cat: "filmes",
    label: "Filmes",
    time: "3 semanas atrás",
    title: "Ryan Coogler anuncia 'Pantera Negra 3', com David Jonsson no elenco",
    desc: "Coogler confirmou o retorno à franquia para dirigir o terceiro filme, com David Jonsson (T'Challa na versão dos quadrinhos) como protagonista.",
    url: "https://www.marvel.com/articles/movies/marvel-studios-black-panther-3-ryan-coogler-san-diego-comic-con-2026"
  },
  {
    cat: "series",
    label: "Séries",
    time: "2 dias atrás",
    title: "D23 2026: assista ao trailer de 'VisionQuest'",
    desc: "O primeiro trailer da série que encerra a trilogia iniciada em WandaVision foi exibido com pôster inédito na D23 2026.",
    url: "https://www.marvel.com/articles/tv-shows/visionquest-d23-2026-trailer-poster-paul-bettany"
  },
  {
    cat: "series",
    label: "Séries",
    time: "3 dias atrás",
    title: "O chocante final da 2ª temporada de 'X-Men '97' é explicado",
    desc: "A equipe por trás da série detalha as decisões criativas por trás do desfecho da segunda temporada.",
    url: "https://www.marvel.com/articles/tv-shows/x-men-97-season-2-finale-explained-jake-castorena-interview"
  },
  {
    cat: "series",
    label: "Séries",
    time: "2 semanas atrás",
    title: "Os bastidores da trilha sonora de 'X-Men '97' com os irmãos Newton",
    desc: "Os compositores da série falam sobre o processo de criação do tema musical da segunda temporada.",
    url: "https://www.marvel.com/articles/tv-shows/x-men-97-season-2-newton-brothers-theme-song-music-interview"
  },
  {
    cat: "series",
    label: "Séries",
    time: "1 mês atrás",
    title: "O momento decisivo de Magneto e o que vem a seguir em 'X-Men '97'",
    desc: "Um panorama do confronto entre Magneto e Apocalipse e do caminho da série rumo às próximas temporadas.",
    url: "https://www.marvel.com/articles/tv-shows/x-men-97-magneto-vs-apocalypse-future-seasons-3-and-4"
  },
  {
    cat: "quadrinhos",
    label: "Quadrinhos",
    time: "2 horas atrás",
    title: "Lançamentos de quadrinhos Marvel de 19 de agosto: a lista completa",
    desc: "Confira todos os títulos, edições e coleções que chegam às bancas e lojas na próxima semana.",
    url: "https://www.marvel.com/articles/comics/august-19-2026-new-marvel-comics-collections-releases-full-list"
  },
  {
    cat: "quadrinhos",
    label: "Quadrinhos",
    time: "3 dias atrás",
    title: "'Alien Vs. X-Men' coloca os mutantes contra a espécie mais mortal da galáxia",
    desc: "Novo crossover cruza o universo dos X-Men com a franquia Alien em uma minissérie de setembro de 2026.",
    url: "https://www.marvel.com/articles/comics/alien-vs-x-men-crossover-comics-series-variant-covers-september-2026"
  },
  {
    cat: "quadrinhos",
    label: "Quadrinhos",
    time: "5 dias atrás",
    title: "Prévia de 'Avengers: Armageddon' #4 separa os Vingadores",
    desc: "A prévia exclusiva mostra os heróis mais poderosos da Terra em rota de colisão dentro do evento em quadrinhos.",
    url: "https://www.marvel.com/articles/comics/avengers-armageddon-4-preview-tears-earths-mightiest-heroes-apart"
  },
  {
    cat: "quadrinhos",
    label: "Quadrinhos",
    time: "5 dias atrás",
    title: "Os universos de 'Star Wars' e Marvel se cruzam em 'Hope Assembles'",
    desc: "Nova série em quadrinhos une as duas franquias em uma história prevista para janeiro de 2027.",
    url: "https://www.marvel.com/articles/comics/star-wars-marvel-hope-assembles-crossover-comic-series-january-2027"
  },
  {
    cat: "eventos",
    label: "Eventos ao vivo",
    time: "1 dia atrás",
    title: "D23 2026: todas as novidades do Avengers Campus",
    desc: "Um resumo de tudo que foi revelado sobre expansões e atrações do Avengers Campus nos parques Disney.",
    url: "https://www.marvel.com/articles/culture-lifestyle/d23-2026-all-the-avengers-campus-news"
  },
  {
    cat: "eventos",
    label: "Eventos ao vivo",
    time: "2 dias atrás",
    title: "Tudo o que rolou na D23 2026",
    desc: "Recapitulação completa dos anúncios de filmes, séries e experiências apresentados pela Marvel durante a D23.",
    url: "https://www.marvel.com/articles/live-events/d23-2026-all-the-marvel-news-recap"
  },
  {
    cat: "eventos",
    label: "Eventos ao vivo",
    time: "3 semanas atrás",
    title: "Recapitulação do painel da Marvel Studios na Hall H da SDCC 2026",
    desc: "Os principais anúncios feitos pela Marvel Studios durante o tradicional painel na San Diego Comic-Con.",
    url: "https://www.marvel.com/articles/live-events/marvel-studios-san-diego-comic-con-2026-hall-h-recap"
  },
  {
    cat: "eventos",
    label: "Eventos ao vivo",
    time: "3 semanas atrás",
    title: "As maiores novidades da Marvel na San Diego Comic-Con 2026",
    desc: "Um panorama geral de todos os anúncios da Marvel — não só da Marvel Studios — durante a SDCC 2026.",
    url: "https://www.marvel.com/articles/live-events/sdcc-2026-san-diego-comic-con-all-the-marvel-news-recap"
  }
];

const TIMELINE = [
  {
    date: "14 de outubro de 2026",
    title: "'VisionQuest' estreia no Disney+",
    desc: "Encerra a trilogia iniciada em WandaVision, com Paul Bettany reprisando o Visão.",
    tag: "Série · Disney+",
    past: false
  },
  {
    date: "18 de dezembro de 2026",
    title: "'Avengers: Doomsday' chega aos cinemas",
    desc: "O grande marco da Fase 6: Robert Downey Jr. retorna como Victor von Doom sob a direção dos irmãos Russo.",
    tag: "Filme · Fase 6",
    past: false
  },
  {
    date: "Março de 2027 (previsto)",
    title: "3ª temporada de 'Demolidor: Renascido'",
    desc: "Continuação da série estrelada por Charlie Cox, dando sequência aos eventos de Nova York no MCU.",
    tag: "Série · Disney+",
    past: false
  },
  {
    date: "4 de junho de 2027",
    title: "'Homem-Aranha: Através do Aranhaverso 2'",
    desc: "Conclui a trilogia animada da Sony — não faz parte da continuidade principal do MCU.",
    tag: "Filme · Universo Sony",
    past: false
  },
  {
    date: "17 de dezembro de 2027",
    title: "'Avengers: Secret Wars' encerra a Saga do Multiverso",
    desc: "O evento que fecha o arco começado na Fase 4, com Doutor Destino no centro do conflito entre realidades.",
    tag: "Filme · Fase 6",
    past: false
  },
  {
    date: "15 de dezembro de 2028",
    title: "'Pantera Negra 3'",
    desc: "Ryan Coogler volta a dirigir a franquia, agora com David Jonsson no papel principal.",
    tag: "Filme · Pós-Fase 6",
    past: false
  },
  {
    date: "2028 (sem data exata)",
    title: "'Ghost Rider' com Ryan Gosling",
    desc: "Novo capítulo do Motoqueiro Fantasma dentro do MCU, anunciado na SDCC 2026.",
    tag: "Filme · Pós-Fase 6",
    past: false
  }
];

/* ---------- countdown ---------- */
function startCountdown(){
  const target = new Date("2026-12-18T00:00:00-05:00").getTime();
  const els = {
    d: document.getElementById("cd-days"),
    h: document.getElementById("cd-hours"),
    m: document.getElementById("cd-min"),
    s: document.getElementById("cd-sec")
  };
  if(!els.d) return;

  function tick(){
    const now = Date.now();
    let diff = target - now;
    if(diff < 0) diff = 0;

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    els.d.textContent = String(days).padStart(2,"0");
    els.h.textContent = String(hours).padStart(2,"0");
    els.m.textContent = String(mins).padStart(2,"0");
    els.s.textContent = String(secs).padStart(2,"0");
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- news rendering + filters ---------- */
function renderNews(list){
  const grid = document.getElementById("newsGrid");
  grid.innerHTML = list.map((item, i) => `
    <article class="news-card" data-cat="${item.cat}" style="animation-delay:${(i % 8) * 0.05}s">
      <div class="news-card__meta">
        <span class="news-card__cat cat-${item.cat}">${item.label}</span>
        <span class="news-card__time">${item.time}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <a class="news-card__link" href="${item.url}" target="_blank" rel="noopener">Ler no marvel.com →</a>
    </article>
  `).join("");
}

function setupFilters(){
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".news-card").forEach(card => {
        const match = filter === "all" || card.dataset.cat === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ---------- timeline rendering ---------- */
function renderTimeline(){
  const el = document.getElementById("timeline");
  const today = new Date();
  el.innerHTML = TIMELINE.map(item => {
    return `
      <li class="timeline__item">
        <span class="timeline__date">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="timeline__tag">${item.tag}</span>
      </li>
    `;
  }).join("");
}

/* ---------- scroll reveal for timeline ---------- */
function setupScrollReveal(){
  const items = document.querySelectorAll(".timeline__item");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(item => observer.observe(item));
}

/* ---------- mobile nav ---------- */
function setupNav(){
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  startCountdown();
  renderNews(NEWS);
  setupFilters();
  renderTimeline();
  setupScrollReveal();
  setupNav();
});
