const {
    DataTypes
} = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('CargoUsuario', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        Nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Funcion: {
            type: DataTypes.STRING,
            allowNull: false
        }
    });
};
