const pratos = [
    {
        nome: "Bruschetta da Casa",
        categoria: "entradas",
        descricao: "Pão artesanal, tomates frescos, manjericão e azeite.",
        preco: 24.90,
        emoji: "🍅"
    },
    {
        nome: "Carpaccio Especial",
        categoria: "entradas",
        descricao: "Uma combinação delicada de sabores e temperos.",
        preco: 32.90,
        emoji: "🥗"
    },
    {
        nome: "Risoto Cremoso",
        categoria: "principais",
        descricao: "Arroz arbóreo, parmesão e um toque especial da casa.",
        preco: 48.90,
        emoji: "🍚"
    },
    {
        nome: "Filé ao Molho",
        categoria: "principais",
        descricao: "Filé grelhado acompanhado de molho artesanal.",
        preco: 59.90,
        emoji: "🥩"
    },
    {
        nome: "Pasta Especial",
        categoria: "principais",
        descricao: "Massa selecionada com molho cremoso da casa.",
        preco: 44.90,
        emoji: "🍝"
    },
    {
        nome: "Cheesecake",
        categoria: "sobremesas",
        descricao: "Sobremesa cremosa com calda de frutas vermelhas.",
        preco: 22.90,
        emoji: "🍰"
    },
    {
        nome: "Petit Gâteau",
        categoria: "sobremesas",
        descricao: "Bolinho de chocolate com sorvete de creme.",
        preco: 25.90,
        emoji: "🍫"
    },
    {
        nome: "Limonada Especial",
        categoria: "bebidas",
        descricao: "Limão fresco, gelo e um toque de hortelã.",
        preco: 12.90,
        emoji: "🍋"
    },
    {
        nome: "Suco Natural",
        categoria: "bebidas",
        descricao: "Suco preparado na hora com frutas selecionadas.",
        preco: 10.90,
        emoji: "🥤"
    }
];

const menuGrid = document.getElementById("menu-grid");
const botoesCategoria = document.querySelectorAll(".category-button");

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function renderizarPratos(categoria = "todos") {
    const filtrados = categoria === "todos"
        ? pratos
        : pratos.filter(prato => prato.categoria === categoria);

    menuGrid.innerHTML = "";

    filtrados.forEach((prato, index) => {
        const card = document.createElement("article");
        card.className = "menu-card";

        const imagem = document.createElement("div");
        imagem.className = "menu-image";
        imagem.textContent = prato.emoji;

        const info = document.createElement("div");
        info.className = "menu-info";

        const categoriaTexto = document.createElement("span");
        categoriaTexto.textContent = prato.categoria;

        const titulo = document.createElement("h3");
        titulo.textContent = prato.nome;

        const descricao = document.createElement("p");
        descricao.textContent = prato.descricao;

        const rodape = document.createElement("div");
        rodape.className = "menu-bottom";

        const preco = document.createElement("strong");
        preco.className = "menu-price";
        preco.textContent = formatarPreco(prato.preco);

        const botao = document.createElement("button");
        botao.className = "add-button";
        botao.textContent = "Adicionar +";
        botao.addEventListener("click", () => adicionarAoPedido(prato));

        rodape.append(preco, botao);
        info.append(categoriaTexto, titulo, descricao, rodape);
        card.append(imagem, info);
        menuGrid.appendChild(card);
    });
}

const carrinho = [];

function adicionarAoPedido(prato) {
    const existente = carrinho.find(item => item.nome === prato.nome);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({ ...prato, quantidade: 1 });
    }

    renderizarCarrinho();
}

function renderizarCarrinho() {
    const area = document.getElementById("cart-items");
    const totalElemento = document.getElementById("cart-total");

    area.innerHTML = "";

    if (carrinho.length === 0) {
        area.textContent = "Seu carrinho está vazio.";
    }

    carrinho.forEach((item, index) => {
        const linha = document.createElement("div");
        linha.className = "cart-item";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const nome = document.createElement("strong");
        nome.textContent = item.nome;

        const detalhe = document.createElement("span");
        detalhe.textContent = `${item.quantidade} × ${formatarPreco(item.preco)}`;

        const remover = document.createElement("button");
        remover.textContent = "Remover";
        remover.addEventListener("click", () => {
            carrinho.splice(index, 1);
            renderizarCarrinho();
        });

        info.append(nome, detalhe);
        linha.append(info, remover);
        area.appendChild(linha);
    });

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    totalElemento.textContent = formatarPreco(total);
}

document.getElementById("clear-cart").addEventListener("click", () => {
    carrinho.length = 0;
    renderizarCarrinho();
});

botoesCategoria.forEach(botao => {
    botao.addEventListener("click", () => {
        botoesCategoria.forEach(item => item.classList.remove("active"));
        botao.classList.add("active");
        renderizarPratos(botao.dataset.category);
    });
});

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    const aberto = nav.classList.toggle("active");

    menuToggle.textContent = aberto ? "✕" : "☰";
    menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Abrir menu");
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

renderizarPratos();

document.getElementById("checkout-button").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um prato antes de finalizar!");
        return;
    }

    const resumo = carrinho.map(item =>
        `${item.quantidade}x ${item.nome} — ${formatarPreco(item.preco * item.quantidade)}`
    ).join("\n");

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    alert(
        "RESUMO DO PEDIDO DEMONSTRATIVO\n\n" +
        resumo +
        "\n\nTOTAL: " + formatarPreco(total) +
        "\n\nO envio pelo WhatsApp ainda não foi configurado."
    );
});
