const {
    DataTypes
} = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('Sede', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        Nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        TipoSede: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Direccion: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Referencia: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Telefono: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Celular: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Encargado: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Foto: {
            type: DataTypes.STRING,
            allowNull: false
        },
        EmpresaId: {
            type: DataTypes.INTEGER,
            references: {
                model: 'Empresas',
                key: 'id'
            }
        }
    });
};
