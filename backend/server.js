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

// nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque 

const mostrarProdutos = (req, res) => {
    const sql = "SELECT nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque from produtos"

    db.query(sql,(erro, resultados)=>{
        if(erro){
            return res.status(500).send("Erro ao consultar o BD")
        }
        res.send(resultados)
    })
}
//Cadastrar Disco
const novoProduto = (req, res)=>{
    const { nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque } = req.body

        if(nome && categoria && descricao && marca && imagem_url && condicao){
            const sql = "INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
            const valores = [nome, categoria, descricao, marca, imagem_url, condicao]

            db.query(sql, valores, (erro, resultado)=>{
                if(erro){
                    return res.status(500).send("Erro ao inserir produto")
                }
                res.send("Produto cadastrado com sucesso")
            })
        }else{
            res.status(400).send("Erro: Preencha todos os campos")
        }
}
const atualizarProduto = (req, res)=>{
    const {id} = req.params
    const {album, artista, genero, imagem, preco} = req.body

    if(nome && categoria && descricao && marca && imagem_url && condicao){
        const sql = "UPDATE produtos SET nome = ?, categoria = ?, descricao = ?, marca = ?, preco = ?, quantidade = ?, imagem_url = ?, data_lancamento = ?, condicao = ?, destaque = ? WHERE id = ?"
        const valores = [nome, categoria, descricao, marca, imagem_url, condicao]

        db.query(sql,valores,(erro, resultado)=>{
            if(erro){
                return res.status(500).send("Erro ao atualizar produto")
            }
            res.send("Produto atualizado com sucesso")
        })
    }else{
        res.status(400).send("Erro: Preencha todos os campos")
    }
}

const deletarProduto = (req, res)=>{
    const{id}=req.params
    const sql="DELETE FROM produtos WHERE id = ?"

    db.query(sql,[id],(erro,resultado)=>{
        if(erro){
            return res.status(500).send("Erro ao deletar produto")
        }
        res.send("Produto deletado com sucesso")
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