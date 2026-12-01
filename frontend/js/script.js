const API_URL = "http://localhost:3000"

const lista = document.getElementById('listarDiscos')
const mensagemVazia = document.getElementById('mensagemVazia')

async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar')

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos")
        }

        const produtos = await resposta.json()

        lista.innerHTML = ""
        lista.classList.add("listar-produtos")

        if (produtos.length === 0) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true

        produtos.forEach(produto => {
            criarCard(
                produto.nome,
                produto.categoria,
                produto.descricao,
                produto.marca,
                produto.imagem_url,
                produto.preco,
                produto.quantidade,
                produto.destaque
            )
        })

    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro)

        lista.innerHTML = ""

        const mensagemErro = document.createElement("p")
        mensagemErro.textContent = "Não foi possível carregar os produtos."
        lista.appendChild(mensagemErro)
    }
}

function criarCard(nome, categoria, descricao, marca, imagem, preco, quantidade, destaque) {
    const card = document.createElement("article")
    card.classList.add("card-produto")

    const capa = document.createElement("div")
    capa.classList.add("imagem-produto")

    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    imagemCapa.alt = nome

    imagemCapa.onerror = () => {
        imagemCapa.style.display = "none"
    }

    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-produto")

    const titulo = document.createElement("h3")
    titulo.textContent = nome

    const nomeMarca = document.createElement("p")
    nomeMarca.textContent = "Marca: " + marca

    const nomeCategoria = document.createElement("p")
    nomeCategoria.textContent = "Categoria: " + categoria

    const textoDescricao = document.createElement("p")
    textoDescricao.textContent = descricao

    const estoque = document.createElement("p")
    estoque.textContent = "Estoque: " + quantidade

    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent = Number(preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })

    info.append(
        titulo,
        nomeMarca,
        nomeCategoria,
        textoDescricao,
        estoque,
        valor
    )

    if (destaque) {
        const etiqueta = document.createElement("p")
        etiqueta.textContent = "Produto em destaque"
        info.appendChild(etiqueta)
    }

    card.append(capa, info)
    lista.appendChild(card)
}

carregarProdutos()
