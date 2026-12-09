const produtos = JSON.parse(localStorage.getItem("Produtos")) || []
const lista = document.getElementById("lista-produtos")
const moeda = valor => Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

let favoritos = JSON.parse(localStorage.getItem("Favoritos")) || []
let produtosExibidos = produtos

favoritos = favoritos.filter(id =>
    produtos.some(produto => produto.id === id)
)
localStorage.setItem("Favoritos", JSON.stringify(favoritos))
function estaFavoritado(id) {
    return favoritos.includes(id)
}
function salvarFavoritos() {
    localStorage.setItem("Favoritos", JSON.stringify(favoritos))
    desenhaFavoritos()
    escreveNaTela(produtosExibidos)
}
function alternarFavorito(id) {
    const indice = favoritos.indexOf(id)
    if (indice !== -1) {
        favoritos.splice(indice, 1)
    } else {
        favoritos.push(id)
    }
    salvarFavoritos()
}
function removerFavorito(id) {
    const indice = favoritos.indexOf(id)
    if (indice !== -1) {
        favoritos.splice(indice, 1)
    }
    salvarFavoritos()
}
function desenhaFavoritos() {
    document.getElementById("contador-favoritos").innerHTML = favoritos.length
    const listaFavoritos =
        document.getElementById("lista-favoritos")
    if (!listaFavoritos) return

    const produtosFavoritos = favoritos
        .map(id => produtos.find(produto => produto.id === id))
        .filter(produto => produto !== undefined)

    if (produtosFavoritos.length === 0) {
        listaFavoritos.innerHTML =
            '<p class="text-secondary">Você ainda não tem favoritos.</p>'
        return
    }
    listaFavoritos.innerHTML = produtosFavoritos.map(produto => `
        
        <div class="favorite-item mb-3">
            <strong>${produto.nome}</strong>
            <div>${moeda(produto.preco)}</div>
            
            <button class="btn btn-sm btn-outline-success mt-2"
            onclick="adicionarAoCarrinho(${produto.id})">
                Adicionar ao carrinho
            </button>
            
            <button class="btn btn-sm btn-outline-danger mt-2"
            onclick="removerFavorito(${produto.id})">
                Remover
            </button>
        </div>
    `).join("")

    document.getElementById("contador-favoritos").innerHTML = favoritos.length
}
function escreveNaTela(produtos) {
    produtosExibidos = produtos
    lista.innerHTML = produtos.length ? produtos.map(produto => `
        <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
            <article class="card product-card">
                <div class="product-icon" aria-hidden="true">M</div>
                <div class="card-body">
                    <span class="badge rounded-pill category-badge mb-3">${produto.categoria}</span>
                    <h2 class="h5 fw-bold mb-3">${produto.nome}</h2>
                    <p class="product-price mb-0">${moeda(produto.preco)}</p>
                </div>
                <button class="btn btn-favorito m-2" onclick="alternarFavorito(${produto.id})">
                ${estaFavoritado(produto.id) ? "♥ Favoritado" : "♡ Favoritar"}
                </button>
                <button class="btn btn-brand m-2"
                onclick="adicionarAoCarrinho(${produto.id})">Adicionar ao Carrinho</button>
            </article>
        </div>
    `).join("") : '<div class="col-12"><div class="empty-state">Nenhum produto cadastrado ainda.</div></div>'

}
escreveNaTela(produtos)

// passo 1 pegar o select do html
const filtroCategoria = document.getElementById("filtroCategoria")
// passo 2 pegar as categorias e transforma-las em unicas
const categorias = produtos.map((produto) => produto.categoria)
const categoriasUnicas = [...new Set(categorias)]

// passo 3 escrever as categorias na tela
filtroCategoria.innerHTML += categoriasUnicas.map(categoria => `
    <option>${categoria}</option>
`).join("")


filtroCategoria.addEventListener("change", () => {
    const categoriaSelecionada = filtroCategoria.value
    let produtosFiltrados = []

    if (categoriaSelecionada == "Todas") {
        produtosFiltrados = produtos
    } else {
        produtosFiltrados = produtos.filter((produto) =>
            produto.categoria == categoriaSelecionada
        )
    }
    console.log(produtosFiltrados)
    escreveNaTela(produtosFiltrados)
})

const carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

function adicionarAoCarrinho(id) {
    // 1 - Pegar o produto da lista principal
    const produto = produtos.find(produto => produto.id === id)
    console.log(produto)
    // 2 - Verificar se ja tem no carrinho
    const item = carrinho.find(produto => produto.id == id)
    if (item) {
        // Se tiver aumenta a quantidade
        item.quantidade++
    } else {
        // Se não tiver Adiciona com quantidade 1
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        })
    }

    // 3 - Salvar no localStorage
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    console.table(carrinho)
    desenhaCarrinho()
}

function retirarDoCarrinho(id) {
    const index = carrinho.findIndex(item => item.id == id)
    const item = carrinho[index]

    if (item.quantidade > 1) {
        item.quantidade--
    } else {
        carrinho.splice(index, 1)
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    desenhaCarrinho()
}

function apagarDoCarrinho(id) {
    const index = carrinho.findIndex(item => item.id == id)

    carrinho.splice(index, 1)

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    desenhaCarrinho()
}

function limparCarrinho() {
    carrinho.length = 0
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    desenhaCarrinho()
}

function desenhaCarrinho() {
    let linhas = ""
    let unidades = 0
    let totalCentavos = 0

    for (let index = 0; index < carrinho.length; index++) {
        const item = carrinho[index];
        unidades += item.quantidade
        const precoCentavos = Math.round(item.preco * 100)
        totalCentavos += precoCentavos * item.quantidade

        linhas += `
            <div>
                <strong>${item.nome}</strong>
                <div>${item.quantidade} x ${moeda(item.preco)}</div>
                <button class="btn btn-sm btn-outline-success" onclick="adicionarAoCarrinho(${item.id})">+</button>
                <button class="btn btn-sm btn-outline-secondary" onclick="retirarDoCarrinho(${item.id})">-</button>
                <button class="btn btn-sm btn-outline-danger" onclick="apagarDoCarrinho(${item.id})">X</button>
            </div>
        `
    }

    document.getElementById("itens-carrinho").innerHTML = linhas
    document.getElementById("contador-carrinho").innerHTML = unidades
    document.getElementById("total-carrinho").innerHTML = moeda(totalCentavos / 100)
}
desenhaCarrinho()

const btnCarrinho = document.getElementById("btn-carrinho")
const carrinhoLateral = document.getElementById("meu-carrinho")

btnCarrinho.addEventListener("click", () => {
    carrinhoLateral.hidden = !carrinhoLateral.hidden

    desenhaCarrinho()
    desenhaFavoritos()
})

desenhaFavoritos()
const btnFavoritos = document.getElementById("btn-favoritos")
const favoritosLateral = document.getElementById("meus-favoritos")

btnFavoritos.addEventListener("click", () => {
    favoritosLateral.hidden = !favoritosLateral.hidden

})
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("O carrinho está vazio. Adicione produtos antes de finalizar a compra.");
        return;
    }
    const historicoCompras = JSON.parse(localStorage.getItem("historicoCompras")) || [];
    const compra = {
        id: Date.now(),
        data: new Date().toLocaleString("pt-BR"),
        produtos: carrinho.map(item => {
            const produtoOriginal = produtos.find(p => p.id == item.id);
            return {
                id: item.id,
                nome: item.nome,
                categoria: produtoOriginal ? produtoOriginal.categoria : "Sem categoria",
                preco: Number(item.preco),
                quantidade: item.quantidade
            };
        }),
        total: carrinho.reduce((total, item) => {
            return total + (Number(item.preco) * item.quantidade);
        }, 0)
    };
    historicoCompras.push(compra);
    localStorage.setItem("historicoCompras", JSON.stringify(historicoCompras));
    alert("Compra finalizada com sucesso!");
    limparCarrinho();
    window.location.href = "historico.html";
}
