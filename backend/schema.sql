CREATE DATABASE IF NOT EXISTS db_geekstore;

USE db_geekstore;

CREATE TABLE IF NOT EXISTS produtos ( 
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR (100) NOT NULL,
    categoria VARCHAR (50) NOT NULL,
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
('Teclado Mecânico RGB Switch Blue', 'Periféricos Gamer', 'Teclado mecânico compacto 60% com iluminação RGB customizável e switches táteis.', 'Redragon', 289.90, 15, 'https://placehold.co', '2024-05-10', 'Novo', TRUE),
('Action Figure Cyberpunk Samurai', 'Colecionáveis', 'Estátua colecionável em PVC de alta densidade com 25cm e base iluminada.', 'Bandai', 459.00, 5, 'https://placehold.co', '2023-11-20', 'Novo', TRUE),
('Console Retro portátil 64GB', 'Games e Consoles', 'Console portátil emulador com tela IPS de 3.5 polegadas e mais de 10.000 jogos clássicos.', 'Anbernic', 399.50, 8, 'https://placehold.co', '2024-01-15', 'Novo', FALSE),
('Box Mangá Akuma No Blade Vol. 1-5', 'Mangás e HQs', 'Coleção completa do primeiro arco com pôster exclusivo e acabamento fosco.', 'Panini', 149.90, 20, 'https://placehold.co', '2022-08-05', 'Usado', FALSE),
('Headset Wireless 7.1 Surround', 'Periféricos Gamer', 'Fone sem fio com bateria de 30 horas, microfone removível e almofadas em espuma de memória.', 'HyperX', 549.00, 12, 'https://placehold.co', '2024-09-01', 'Novo', TRUE);