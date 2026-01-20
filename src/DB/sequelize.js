import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize('sequelize_app', 'root', 'root', {
    host: 'localhost',
    dialect: 'mysql' 
});
