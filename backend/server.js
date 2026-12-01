const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_geekstore"
})

db.connect((erro)=>{
    if(erro){
        console.error("Erro ao conectar o mysql:", erro)
    } else {
        console.log("Conectado ao BD com sucesso!")
    }
})

const sql = `SELECT id, nome, categoria, descricao, marca,
preco, quantidade, imagem_url, data_lancamento, condicao, destaque
FROM produtos`

const novoProduto = (req, res) => {
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = req.body;

    if (nome && categoria && descricao && marca && preco !== undefined &&
        quantidade !== undefined && imagem_url && condicao) {

        const sql = `INSERT INTO produtos
        (nome, categoria, descricao, marca, preco, quantidade,
        imagem_url, data_lancamento, condicao, destaque)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        const valores = [
            nome,
            categoria,
            descricao,
            marca,
            preco,
            quantidade,
            imagem_url,
            data_lancamento || null,
            condicao,
            destaque ? 1 : 0
        ];

        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                console.error(erro);
                return res.status(500).json({
                    erro: "Erro ao inserir produto"
                });
            }

            res.json({
                mensagem: "Produto cadastrado com sucesso!"
            });
        });

    } else {
        res.status(400).json({
            erro: "Preencha todos os campos obrigatórios."
        });
    }
};

const atualizarProduto = (req, res) => {
    const { id } = req.params;

    const {nome,categoria,descricao,marca,preco,quantidade,imagem_url,data_lancamento,condicao,destaque} = req.body;

    const sql = `UPDATE produtos SET
        nome = ?,categoria = ?,descricao = ?,marca = ?,preco = ?,quantidade = ?,imagem_url = ?,data_lancamento = ?,condicao = ?,destaque = ? WHERE id = ?`;

    const valores = [
        nome,categoria,descricao,marca,preco,quantidade,imagem_url,data_lancamento || null,condicao,destaque ? 1 : 0,id
    ];

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({
                erro: "Erro ao atualizar produto"
            });
        }

        res.json({
            mensagem: "Produto atualizado com sucesso!"
        });
    });
};

const deletarProduto = (req, res)=>{
    const{id}=req.params
    const sql="DELETE FROM produtos WHERE id = ?"

    db.query(sql,[id],(erro,resultado)=>{
        if(erro){
            return res.status(500).send("Erro ao deletar produto")
        }
        res.json({
    mensagem: "Produto deletado com sucesso!"
    });
    })
}

const mostrarProdutos = (req, res) => {
    const sql = `SELECT id, nome, categoria, descricao, marca,
    preco, quantidade, imagem_url, data_lancamento, condicao, destaque
    FROM produtos`

    db.query(sql, (erro, resultados) => {
        if (erro) {
            console.error(erro)
            return res.status(500).json({
                erro: "Erro ao consultar o banco de dados"
            })
        }

        res.json(resultados)
    })
}

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const porta = 3000

app.get("/listar",mostrarProdutos)
app.post("/cadastrar", novoProduto)
app.put("/atualizar/:id",atualizarProduto)
app.delete("/deletar/:id",deletarProduto)

app.listen(porta,()=>{
    console.log(`Servidor rodando na porta ${porta}`)
})