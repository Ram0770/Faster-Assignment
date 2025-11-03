const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const dialect = process.env.DB_DIALECT || 'sqlite';

const sequelize = new Sequelize({
  dialect,
  storage: process.env.DB_STORAGE || './crm_db.sqlite',
  logging: false
});

module.exports = sequelize;
