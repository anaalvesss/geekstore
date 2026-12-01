CREATE DATABASE IF NOT EXISTS db_geekstore;

USE db_geekstore;

DROP TABLE IF EXISTS produtos;

CREATE TABLE produtos ( 
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE NULL,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) VALUES
('Réplica Master Sword em Aço', 'Colecionáveis', 'Espada com bainha azul detalhada e suporte de parede.', 'Nintendo / Hylian Forge', 649.90, 12, 'https://www.tendamedieval.com.br/produto/espada-master-sword-the-legend-of-zelda-tamanho-real-azul.html', '2023-05-12', 'Novo', TRUE),
('Luminária Bloco de Interrogação', 'Decoração Geek', 'Luminária de mesa recarregável que emite o som clássico de moeda.', 'Paladone', 149.90, 35, 'https://amazon.com.br', '2022-11-10', 'Novo', TRUE),
('Machado Leviatã Tamanho Real', 'Réplicas e Cosplay', 'Réplica detalhada do machado de Kratos de resina.', 'Santa Monica Studio Gear', 489.00, 8, 'https://toyshow.com.br', '2022-11-09', 'Novo', FALSE),
('Tocha de Parede LED Pixelada', 'Iluminação', 'Tocha decorativa articulada.', 'Mojang / ThinkGeek', 119.50, 50, 'https://geekdemilhoes.com.br/produtos/luminaria-tocha-minecraft-led-minecraft-decoracao/', '2021-08-15', 'Novo', FALSE),
('Cubo de Companhia Pelúcia', 'Pelúcias', 'Pelúcia macia de 20cm do icônico Weighted Companion Cube da Aperture Science.', 'Valve', 135.00, 20, '•  https://glitchgear.com', '2020-03-20', 'Novo', TRUE);