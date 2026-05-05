import { DataTypes } from "sequelize";
import sequelize from "../banco.js";
import TipoCardapio from "./TipoCardapio.js";

const Evento = sequelize.define("Evento", {
  cliente: DataTypes.STRING,
  numero_convidados: DataTypes.INTEGER,
  data: DataTypes.DATE,
  duracao: DataTypes.INTEGER,
  valor_total: DataTypes.FLOAT
});

// Esse aqui é para o relacionamento entre as tabelas

Evento.belongsTo(TipoCardapio, {
  foreignKey: "id_tipo_cardapio"
});

export default Evento;