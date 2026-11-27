/* DADOS DOS IMÓVEIS */
const imoveis = [
  { 
    id: 1, 
    tipo: "casa", 
    titulo: "Casa Espaçosa com Quintal", 
    preco: 1800, 
    bairro: "Realengo", 
    cidade: "Rio de Janeiro", 
    quartos: 3, 
    banheiros: 2, 
    vagas: 1, 
    area: "120 m²", 
    badge: "Destaque", 
    imagem: "imagens/1.webp",
    descricao: "Casa ampla com quintal, ideal para famílias. Próxima a escolas e supermercados."
  },
  { 
    id: 2, 
    tipo: "apartamento", 
    titulo: "Apartamento Mobiliado", 
    preco: 1450, 
    bairro: "Tijuca", 
    cidade: "Rio de Janeiro", 
    quartos: 2, 
    banheiros: 1, 
    vagas: 1, 
    area: "65 m²", 
    badge: "Mobiliado", 
    imagem: "imagens/2.webp",
    descricao: "Apartamento mobiliado com móveis planejados, próximo ao metrô e comércio local."
  },
  { 
    id: 3, 
    tipo: "kit", 
    titulo: "Kitnet Compacta", 
    preco: 750, 
    bairro: "Centro", 
    cidade: "Rio de Janeiro", 
    quartos: 1, 
    banheiros: 1, 
    vagas: 0, 
    area: "28 m²", 
    badge: "Econômico", 
    imagem: "imagens/3.webp",
    descricao: "Kitnet compacta e bem localizada, perfeita para quem busca economia e praticidade."
  },
  { 
    id: 4, 
    tipo: "casa", 
    titulo: "Casa em Condomínio Fechado", 
    preco: 2500, 
    bairro: "Campo Grande", 
    cidade: "Rio de Janeiro", 
    quartos: 3, 
    banheiros: 3, 
    vagas: 2, 
    area: "150 m²", 
    badge: "Condomínio", 
    imagem: "imagens/4.webp",
    descricao: "Casa em condomínio com segurança 24h, área de lazer e quadra poliesportiva."
  },
  { 
    id: 5, 
    tipo: "apartamento", 
    titulo: "Apartamento com Varanda", 
    preco: 2100, 
    bairro: "Barra da Tijuca", 
    cidade: "Rio de Janeiro", 
    quartos: 3, 
    banheiros: 2, 
    vagas: 2, 
    area: "95 m²", 
    badge: "Varanda Gourmet", 
    imagem: "imagens/1.webp", // Repetindo imagens
    descricao: "Apartamento com varanda gourmet, lazer completo e vista privilegiada."
  },
  { 
    id: 6, 
    tipo: "kit", 
    titulo: "Kitnet Mobiliada", 
    preco: 950, 
    bairro: "Bangu", 
    cidade: "Rio de Janeiro", 
    quartos: 1, 
    banheiros: 1, 
    vagas: 0, 
    area: "32 m²", 
    badge: "Mobiliado", 
    imagem: "imagens/2.webp",
    descricao: "Kitnet mobiliada pronta para morar, com localização estratégica em Bangu."
  },
  { 
    id: 7, 
    tipo: "casa", 
    titulo: "Sobrado com 2 Andares", 
    preco: 2200, 
    bairro: "Santa Cruz", 
    cidade: "Rio de Janeiro", 
    quartos: 4, 
    banheiros: 2, 
    vagas: 1, 
    area: "130 m²", 
    badge: "Novo", 
    imagem: "imagens/3.webp",
    descricao: "Sobrado espaçoso com 4 quartos, quintal amplo e excelente acabamento."
  }
];

const WHATSAPP_NUMBER = "5521980588535";

function gerarLinkWhatsApp(imovel) {
  const mensagem = `Olá! Vim pelo site Gomes Silva Imóveis e tenho interesse no imóvel:\n\n*${imovel.titulo}*\n📍 Bairro: ${imovel.bairro} - ${imovel.cidade}\n💰 Valor: R$ ${imovel.preco.toLocaleString("pt-BR")}/mês\n\nGostaria de mais informações!`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

const grid = document.getElementById("properties-grid");

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });
}

function criarCard(imovel) {
  const vagasInfo = imovel.vagas > 0 ? `<span><i class="fa-solid fa-car"></i> ${imovel.vagas} vaga(s)</span>` : `<span><i class="fa-solid fa-car"></i> Sem vaga</span>`;
  const linkWhats = gerarLinkWhatsApp(imovel);

  return `
    <a href="${linkWhats}" target="_blank" rel="noopener noreferrer" class="property-card" data-tipo="${imovel.tipo}" aria-label="Tenho interesse no imóvel ${imovel.titulo}">
      <div class="property-card__image">
        <span class="property-card__badge">${imovel.badge}</span>
        <img src="${imovel.imagem}" alt="Foto do imóvel: ${imovel.titulo}" loading="lazy" />
      </div>
      <div class="property-card__body">
        <p class="property-card__price">${formatarPreco(imovel.preco)} <small>/mês</small></p>
        <h3 class="property-card__title">${imovel.titulo}</h3>
        <p class="property-card__location"><i class="fa-solid fa-location-dot"></i> ${imovel.bairro} - ${imovel.cidade}</p>
        
        <p class="property-card__desc">${imovel.descricao}</p>

        <div class="property-card__features">
          <span><i class="fa-solid fa-bed"></i> ${imovel.quartos} quarto(s)</span>
          <span><i class="fa-solid fa-bath"></i> ${imovel.banheiros} banheiro(s)</span>
          ${vagasInfo}
          <span><i class="fa-solid fa-ruler-combined"></i> ${imovel.area}</span>
        </div>
        
        <div class="property-card__btn">
          <i class="fa-brands fa-whatsapp"></i> Tenho Interesse
        </div>
      </div>
    </a>
  `;
}

function renderizarImoveis(lista) {
  grid.innerHTML = lista.map(criarCard).join("");
}

renderizarImoveis(imoveis);

// Filtros
const botoesFiltro = document.querySelectorAll(".filter-btn");
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("active"));
    botao.classList.add("active");
    const filtro = botao.dataset.filter;
    if (filtro === "all") {
      renderizarImoveis(imoveis);
    } else {
      const filtrados = imoveis.filter((imovel) => imovel.tipo === filtro);
      renderizarImoveis(filtrados);
    }
  });
});

// Menu Mobile
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isActive = nav.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isActive);
  menuToggle.innerHTML = isActive
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// Header com sombra ao rolar
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
  } else {
    header.style.boxShadow = "none";
  }
});

// Ano atual no rodapé
document.getElementById("year").textContent = new Date().getFullYear();