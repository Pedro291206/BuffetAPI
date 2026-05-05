import TipoCardapio from "../models/TipoCardapio.js";

async function listar(req, res) {
  const dados = await TipoCardapio.findAll();
  res.json(dados);
}

async function selecionar(req, res) {
  const dados = await TipoCardapio.findByPk(req.params.id);
  res.json(dados);
}

async function inserir(req, res) {
  const { nome, valor_por_pessoa } = req.body;
  const dados = await TipoCardapio.create({ nome, valor_por_pessoa });
  res.json(dados);
}

async function alterar(req, res) {
  const { nome, valor_por_pessoa } = req.body;

  await TipoCardapio.update(
    { nome, valor_por_pessoa },
    { where: { id: req.params.id } }
  );

  res.send("Atualizado");
}

async function excluir(req, res) {
  await TipoCardapio.destroy({
    where: { id: req.params.id }
  });

  res.send("Excluído");
}

export default { listar, selecionar, inserir, alterar, excluir };