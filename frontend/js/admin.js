const API = 'http://localhost:3000';

const tabela = document.getElementById('tabelaProdutos');
const mensagem = document.getElementById('mensagem');
const pesquisa = document.getElementById('pesquisa');

const modal = document.getElementById('modalCadastro');
const formulario = document.getElementById('formProduto');

const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');

let produtos = [];
let produtoEditando = null;

// LISTAR PRODUTOS
async function listarProdutos() {
    try {
        const resposta = await fetch(`${API}/listar`);

        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtos.');
        }

        produtos = await resposta.json();
        mostrarProdutos(produtos);

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = 'Erro ao carregar produtos. Verifique a API.';
        mensagem.className = 'mensagem erro';
    }
}

// MOSTRAR PRODUTOS NA TABELA
function mostrarProdutos(lista) {
    tabela.innerHTML = '';

    if (lista.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="6">Nenhum produto cadastrado.</td>
            </tr>
        `;
        return;
    }

    lista.forEach(produto => {
        const linha = document.createElement('tr');

        linha.innerHTML = `
            <td>${produto.id}</td>
            <td>${escaparHTML(produto.nome)}</td>
            <td>${escaparHTML(produto.categoria)}</td>
            <td>${Number(produto.preco).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            })}</td>
            <td>${produto.quantidade}</td>
            <td>
                <button class="btn-editar" data-id="${produto.id}">
                    Editar
                </button>

                <button class="btn-excluir" data-id="${produto.id}">
                    Excluir
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// EVITAR INSERÇÃO DE HTML INDEVIDO
function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[caractere]);
}

// ABRIR MODAL PARA CADASTRAR
btnCadastrar.addEventListener('click', () => {
    produtoEditando = null;
    formulario.reset();

    document.getElementById('tituloModal').textContent =
        'Cadastrar Produto';

    modal.showModal();
});

// FECHAR MODAL
btnCancelar.addEventListener('click', () => {
    modal.close();
});

// CADASTRAR OU EDITAR
formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = {
        nome: document.getElementById('nome').value.trim(),
        categoria: document.getElementById('categoria').value,
        descricao: document.getElementById('descricao').value.trim(),
        marca: document.getElementById('marca').value.trim(),
        preco: document.getElementById('preco').value,
        quantidade: document.getElementById('quantidade').value,
        imagem_url: document.getElementById('imagem_url').value.trim(),
        data_lancamento: document.getElementById('data_lancamento').value,
        condicao: document.querySelector(
            'input[name="condicao"]:checked'
        )?.value,
        destaque: document.getElementById('destaque').checked
    };

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    try {
        const url = produtoEditando
            ? `${API}/atualizar/${produtoEditando}`
            : `${API}/cadastrar`;

        const metodo = produtoEditando ? 'PUT' : 'POST';

        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || 'Erro ao salvar produto.');
        }

        mensagem.textContent = resultado.mensagem;
        mensagem.className = 'mensagem sucesso';

        modal.close();
        formulario.reset();

        await listarProdutos();

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = erro.message;
        mensagem.className = 'mensagem erro';
    }
});

// EDITAR E EXCLUIR
tabela.addEventListener('click', async (evento) => {
    const id = evento.target.dataset.id;

    if (!id) return;

    // EDITAR
    if (evento.target.classList.contains('btn-editar')) {
        const produto = produtos.find(p => p.id == id);

        if (!produto) return;

        produtoEditando = id;

        document.getElementById('tituloModal').textContent =
            'Editar Produto';

        document.getElementById('nome').value = produto.nome;
        document.getElementById('categoria').value = produto.categoria;
        document.getElementById('descricao').value = produto.descricao;
        document.getElementById('marca').value = produto.marca;
        document.getElementById('preco').value = produto.preco;
        document.getElementById('quantidade').value = produto.quantidade;
        document.getElementById('imagem_url').value = produto.imagem_url;
        document.getElementById('data_lancamento').value =
            produto.data_lancamento
                ? String(produto.data_lancamento).slice(0, 10)
                : '';

        const condicao = document.querySelector(
            `input[name="condicao"][value="${produto.condicao}"]`
        );

        if (condicao) condicao.checked = true;

        document.getElementById('destaque').checked =
            Boolean(produto.destaque);

        modal.showModal();
    }

    // EXCLUIR
    if (evento.target.classList.contains('btn-excluir')) {
        if (!confirm('Deseja realmente excluir este produto?')) {
            return;
        }

        try {
            const resposta = await fetch(`${API}/deletar/${id}`, {
                method: 'DELETE'
            });

            const resultado = await resposta.json();

            if (!resposta.ok) {
                throw new Error(resultado.erro);
            }

            mensagem.textContent = resultado.mensagem;
            mensagem.className = 'mensagem sucesso';

            await listarProdutos();

        } catch (erro) {
            console.error(erro);
            mensagem.textContent = erro.message;
            mensagem.className = 'mensagem erro';
        }
    }
});

// PESQUISAR PRODUTOS
pesquisa.addEventListener('input', () => {
    const termo = pesquisa.value.toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    mostrarProdutos(filtrados);
});


listarProdutos();