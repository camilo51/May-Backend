const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Client = db.define('Client', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    document: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
}, {
    tableName: 'clients',
    timestamps: true
})


module.exports = Client;
const Pet = require('./Pet');
Client.hasMany(Pet, {
    foreignKey: 'clientId',
    as: 'pets'
});