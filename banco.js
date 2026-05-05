import { Sequelize } from 'sequelize';

const banco = new Sequelize('banco1', 'postgres', 'gremio', {
  host: 'localhost',
  port: 5432,
  dialect: 'postgres',
});

export default banco;
