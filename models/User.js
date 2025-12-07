const { DataTypes } = require('sequelize');
const db = require('../config/db');
const Role = require('./Roles');

const User = db.define('User', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'roles',
            key: 'id'
        }
    }
},{
    timestamps: true,
    tableName: 'users'
})

User.belongsTo(Role, {
    foreignKey: 'roleId',
    as: 'role',
    onDelete: 'RESTRICT'
})

module.exports = User;