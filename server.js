const express = require("express");

const { criarBanco } = require("./database");

const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send(`
        <body>
            <h1> ZelaCidade</h1>
            <h2> Gestão de problemas urbanos </h2>
            <p> Endpoint que leva aos incidentes cadastrados: /incidentes </p>
        </body>
        `);
});



app.get("/incidentes", async (req, res) => {
  const db = await criarBanco();
  const incidentes = await db.all(`SELECT * FROM incidentes`);
  res.json(incidentes);
});

// Rota especifica: Busca apenas UM incidente por ID

app.get("/incidentes/:id", async (req, res) => {
  const { id } = req.params;
  const db = await criarBanco();
  const incidenteEspecifico = await db.all(
    `SELECT * FROM incidentes WHERE id = ?`,
    [id],
  );
  res.json(incidenteEspecifico);
});

// ROTA POST: Define rota do tipo POST para criar um novo incidente
app.post("/incidentes", async (req, res) => {
  const {
    tipo_problema,
    localizacao,
    descricao,
    prioridade,
    nome_solicitante,
    contato_solicitante,
    data_registro,
    horario_registro,
    imagem_problema,
  } = req.body;

  const db = await criarBanco();
  await db.run(
    `
        INSERT INTO incidentes
        (tipo_problema, 
        localizacao, 
        descricao, 
        prioridade, 
        nome_solicitante, 
        contato_solicitante, 
        data_registro, 
        horario_registro, 
        imagem_problema)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      tipo_problema,
      localizacao,
      descricao,
      prioridade,
      nome_solicitante,
      contato_solicitante,
      data_registro,
      horario_registro,
      imagem_problema,
    ],
  );
  res.send(`Incidende novo registrado: ${tipo_problema} registrado na data ${data_registro} - ${localizacao} - ${nome_solicitante}`);

});

// ROTA DE ATUALIZAÇÃO: Rota para editar um incidente específico
app.put('/incidentes/:id', async (req, res) => {
  // Pega o ID do incidente a ser atualizado a partir dos parâmetros da URL
  const { id } = req.params;
  const {
    localizacao,
    descricao,
    prioridade,
    status_resolucao,
    imagem_problema
  } = req.body;

  const db = await criarBanco();
  
  await db.run(`
    UPDATE incidentes
    SET localizacao = ?, 
    descricao = ?, 
    prioridade = ?, 
    status_resolucao = ?, 
    imagem_problema = ?
    WHERE id = ?
  `, [localizacao, descricao, prioridade, status_resolucao, imagem_problema, id]);
   
  res.send(`O Incidente de ID ${id} atualizado com sucesso!!`);
});


// ROTA DE REMOÇÃO: Responsavel por apagaar um incidente específico
app.delete('/incidentes/:id', async (req, res) => {
  const { id } = req.params;
  const db = await criarBanco();
  await db.run(`DELETE FROM incidentes WHERE id = ?`, [id]);
  res.send(`O Incidente de ID ${id} foi removido com sucesso!!`);
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});