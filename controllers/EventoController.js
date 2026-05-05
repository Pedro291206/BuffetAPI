import Evento from "../models/Evento.js";
import TipoCardapio from "../models/TipoCardapio.js";

async function listar(req, res) {
  const dados = await Evento.findAll({
    include: TipoCardapio
  });
  res.json(dados);
}

async function selecionar(req, res) {
  const dados = await Evento.findByPk(req.params.id, {
    include: TipoCardapio
  });
  res.json(dados);
}

async function inserir(req, res) {
  const {
    cliente,
    numero_convidados,
    data,
    duracao,
    id_tipo_cardapio
  } = req.body;

  const tipo = await TipoCardapio.findByPk(id_tipo_cardapio);

  if (!tipo) {
    return res.status(404).send("Tipo de cardápio não encontrado");
  }

  const valor_total =
    numero_convidados * tipo.valor_por_pessoa * duracao;

  const dados = await Evento.create({
    cliente,
    numero_convidados,
    data,
    duracao,
    id_tipo_cardapio,
    valor_total
  });

  res.json(dados);
}

async function alterar(req, res) {
  const {
    cliente,
    numero_convidados,
    data,
    duracao,
    id_tipo_cardapio
  } = req.body;

  const tipo = await TipoCardapio.findByPk(id_tipo_cardapio);

  if (!tipo) {
    return res.status(404).send("Tipo de cardápio não encontrado");
  }

  const valor_total =
    numero_convidados * tipo.valor_por_pessoa * duracao;

  await Evento.update(
    {
      cliente,
      numero_convidados,
      data,
      duracao,
      id_tipo_cardapio,
      valor_total
    },
    { where: { id: req.params.id } }
  );

  res.send("Atualizado");
}

async function excluir(req, res) {
  await Evento.destroy({
    where: { id: req.params.id }
  });

  res.send("Excluído");
}

export default { listar, selecionar, inserir, alterar, excluir };