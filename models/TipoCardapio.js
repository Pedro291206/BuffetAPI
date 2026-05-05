import { DataTypes } from "sequelize";
import sequelize from "../banco.js";

const TipoCardapio = sequelize.define("TipoCardapio", {
  nome: DataTypes.STRING,
  valor_por_pessoa: DataTypes.FLOAT
});

export default TipoCardapio;