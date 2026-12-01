const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById('btnCadastrar')
const btnCancelar = document.getElementById('btnCancelar')
const modal = document.getElementById('modalCadastro')
const form = document.getElementById('formProduto')
const lista = document.getElementById('listarProdutos')
const mensagemVazia = document.getElementById('mensagemVazia')

let idEditando = null

btnCadastrar.addEventListener("click", () => {
    modal.showModal()
})
btnCancelar.addEventListener("click", () => {
    modal.close()
})
modal.addEventListener("close", () => {
    idEditando = null
    form.reset()
})

async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar')
        const produtos = await resposta.json()

        lista.innerHTML = ""

        if (produtos.length === 0) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true

        produtos.forEach(produto => {
            criarCard( produto.id,produto.nome,produto.categoria,produto.descricao,produto.marca,produto.imagem_url,produto.preco,produto.data_lancamento,produto.condicao,produto.quantidade,produto.destaque
            )
        })
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro)
        alert("Não foi possível conectar ao servidor")
    }
}

form.addEventListener("submit", async (evento) => {
    evento.preventDefault()

    if (idEditando) {
        await atualizarProduto(idEditando)
    } else {
        await cadastrarProduto()
    }
})

async function cadastrarProduto() {
    const novoProduto = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value,
        marca: document.getElementById("marca").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        condicao: document.querySelector("condicao").value,
        quantidade: Number(document.getElementById("quantidade").value),
        data_lancamento: document.getElementById("data_lancamento").value,
        imagem_url: document.getElementById("imagem_url").value.trim(),
        preco: Number(document.getElementById("preco").value),
        destaque: document.getElementById("destaque")
    }

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoProduto)
        })

        if (resposta.ok) {
            modal.close()
            carregarProdutos()
        } else {
            alert("Erro ao salvar produto. Verificar banco de dados")
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function atualizarProduto(id) {
    const produtoAtualizado = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value,
        marca: document.getElementById("marca").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        condicao: document.querySelector("condicao").value,
        quantidade: Number(document.getElementById("quantidade").value),
        data_lancamento: document.getElementById("data_lancamento").value,
        imagem_url: document.getElementById("imagem_url").value.trim(),
        preco: Number(document.getElementById("preco").value),
        destaque: document.getElementById("destaque")
    }

    try {
        const resposta = await fetch(API_URL + '/atualizar/' + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produtoAtualizado)
        })

        if (resposta.ok) {
            modal.close()
            carregarProdutos()
        } else {
            alert("Erro ao atualizar produto. Verificar BD")
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function deletarProduto(id) {
    try {
        const resposta = await fetch(API_URL + '/deletar/' + id, {
            method: "DELETE"
        })

        if (resposta.ok) {
            carregarProdutos()
        } else {
            alert("Erro ao deletar produto")
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }
}

function criarCard(id, nome, categoria, descricao, marca, imagem, preco, data_lancamento, condicao, quantidade, destaque) {
    const card = document.createElement("article")
    card.classList.add("card-produto")

    const capa = document.createElement("div")
    capa.classList.add("capa")

    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    imagemCapa.alt = nome
    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-produto")

    const titulo = document.createElement("h3")
    titulo.textContent = nome

    const estoque = document.createElement("p")
    estoque.textContent = "Estoque: " + quantidade

    const nomeMarca = document.createElement("p")
    nomeMarca.textContent = "Marca: " + marca

    const nomeCategoria = document.createElement("p")
    nomeCategoria.textContent = "Categoria: " + categoria

    const textoDescricao = document.createElement("p")
    textoDescricao.textContent = descricao

    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent = Number(preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")

    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.classList.add("btn-editar")
    btnEditar.textContent = "Editar"

    btnEditar.addEventListener("click", () => {
        idEditando = id
        document.getElementById("nome").value = nome
        document.getElementById("marca").value = marca
        document.getElementById("categoria").value = categoria
        document.getElementById("imagem_url").value = imagem
        document.getElementById("preco").value = preco
        document.getElementById("descricao").value = descricao
        document.getElementById("quantidade").value = quantidade
        document.getElementById("destaque").checked = destaque

        if (data_lancamento) {
            document.getElementById("data_lancamento").value = data_lancamento.split("T")[0]
        }

        const radio = document.querySelector(`input[name="condicao"][value="${condicao}"]`)
        if (radio) radio.checked = true

        modal.showModal()
    })

    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"
    btnExcluir.addEventListener("click", () => deletarProduto(id))

    acoesCard.append(btnEditar, btnExcluir)
    info.append(titulo, nomeMarca, nomeCategoria, textoDescricao, estoque, valor, acoesCard)
    card.append(capa, info)
    lista.append(card)
}

carregarProdutos()