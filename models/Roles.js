const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Role = db.define('Role', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
},{
    timestamps: true,
    tableName: 'roles'
})

module.exports = Role;