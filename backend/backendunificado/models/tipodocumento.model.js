const {
    DataTypes
} = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('TipoDocumento', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        Nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Digitos: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });
};
