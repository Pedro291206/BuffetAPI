import express from 'express';
import banco from './banco.js';
import TipoCardapioController from "./controllers/TipoCardapioController.js";
import EventoController from "./controllers/EventoController.js";

const app = express();
app.use(express.json());

try {
  await banco.authenticate();
  console.log('Banco conectado com sucesso.');

} catch (error) {
  console.error('Banco não conectado:', error);
}

app.get("/tipos", TipoCardapioController.listar);
app.get("/tipos/:id", TipoCardapioController.selecionar);
app.post("/tipos", TipoCardapioController.inserir);
app.put("/tipos/:id", TipoCardapioController.alterar);
app.delete("/tipos/:id", TipoCardapioController.excluir);

app.get("/eventos", EventoController.listar);
app.get("/eventos/:id", EventoController.selecionar);
app.post("/eventos", EventoController.inserir);
app.put("/eventos/:id", EventoController.alterar);
app.delete("/eventos/:id", EventoController.excluir);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});