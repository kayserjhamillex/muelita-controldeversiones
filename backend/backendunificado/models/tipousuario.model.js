const {
    DataTypes
} = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('TipoUsuario', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        Nombre: {
            type: DataTypes.STRING,
            allowNull: false
        }
    });
};
