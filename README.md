# 🏙️ API ZelaCidade 

## 📌 Sobre o Projeto

A API **ZelaCidade** é uma API para registrar e gerenciar problemas urbanos como:
 
 - Buraco
 - Vazamentos
 - Lixo
 - Iluminação

Ela permite criar, visualizar, atualizar e deletar ocorreências.

## 🛠️ Tecnologias utilizadas

- Node.js
- Postman
- Express
- SQLite
- SQLite3

---

## 📦 Instalação



```bash
npm install

```
---
## ▶️ Como Executar
```
npm run dev
````
Servidor disponível em: http://localhost:300

---

## 🗄️ Banco de Dados

O banco de dados é criado automaticamente ao iniciar o projeto.

``` 
database.db
```

## 🧾 Tabela

| Campo | Descrição |
|-------|-----------|
|id | Identificador Único
|tipo_problema| Tipo de problema|
|localizacao | Onde ocorreu |
|descricao | Detalhe do incidente |
| prioridade |Baixa, Média ou Alta |
| nome_solicitante | Quem Registrou |
|contato_solicitante | Contato |
| data_registro | Data do registro |
| status_resolucao | Status (padrão:Pendente)
|imagem_problema | URL da imagem |


## 🔗 Endpoints

## Rota Inicial

```http
GET / 
```
Body (JSON):

```json
{}
```
### Rota para listar todos os incidentes

```http
GET /incidentes
```
Body (JSON):

```json
{}
```

### Rota pra buscar um incidente por ID

```http
GET /incidentes/:id
```
Body (JSON):

```json
{}
```

### Rota para criar um novo incidente

```http
POST /incidentes
```
Body (JSON):

```json
{
	"tipo_problema": "Buraco na rua",
	"localizacao": "Rua Cecilia, 23",
	"descricao": "Buraco aberto ha dias, risco para motos.",
	"prioridade": "Alta",
	"nome_solicitante": "Maria Souza",
	"contato_solicitante": "(21) 90000-1234",
	"data_registro": "2026-03-27",
	"horario_registro": "14:30",
	"imagem_problema": "https://exemplo.com/imagens/buraco.jpg"
}
```

### Rota para atualizar um incidente

```http
PUT /incidentes/:id
```
Body (JSON):

```json
{
	"localizacao": "Rua Cecilia, 25",
	"descricao": "Buraco sinalizado, equipe a caminho.",
	"prioridade": "Media",
	"status_resolucao": "Em andamento",
	"imagem_problema": "https://exemplo.com/imagens/buraco-atualizado.jpg"
}
```

### Rota para deletar um incidente

```http
DELETE /incidentes/:id
```
Body (JSON):

```json
{}
```

---

## 🔐 Seguranca

A API utiliza **?** nas queries SQL:

```
WHERE id = ?
```
Isso evita o SQL Injection

## 📚 Conceitos

- CRUD (Create, Read, Update e Delete)
- Rotas com Express
- Metodos/Verbos HTTP (GET, POST, PUT, DELETE)
- Banco de dados SQLite
- SQL basico
- Uso de **req.params** e **req.body**

## 🎯 Observacoes

- O banco e criado automaticamente
- Dados iniciais sao inseridos apenas se estiver vazio
- A API pode ser testada com o Postman

## 👩‍💻 Projeto educacional

Este projeto foi desenvolvido para fins de aprendizado em back-end com Node.js