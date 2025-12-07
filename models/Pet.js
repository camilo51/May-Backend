const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Pet = db.define('Pet', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    species: {
        type: DataTypes.STRING,
        allowNull: false
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    clientId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'clients',
            key: 'id'
        }
    }
}, {
    tableName: 'pets',
    timestamps: true
})


module.exports = Pet;
const Client = require('./Client');
Pet.belongsTo(Client, {
    foreignKey: 'clientId',
    as: 'client',
    onDelete: 'CASCADE'
});