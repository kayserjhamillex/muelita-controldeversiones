const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('Empresa', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        RazonSocial: {
            type: DataTypes.STRING,
            allowNull: false
        },
        NombreComercial: {
            type: DataTypes.STRING,
            allowNull: false
        },
        RUC: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: 'empresa_ruc_unique'
        },
        TipoEmpresa: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Sector: {
            type: DataTypes.STRING,
            allowNull: false
        },
        SitioWeb: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Facebook: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Instagram: {
            type: DataTypes.STRING,
            allowNull: true
        },
        TikTok: {
            type: DataTypes.STRING,
            allowNull: true
        },
        YouTube: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Correo: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: 'empresa_correo_unique'
        },
        Telefono: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Celular: {
            type: DataTypes.STRING,
            allowNull: true
        },
    }, {
    tableName: 'Empresas',
    indexes: [
      { unique: true, fields: ['RUC'], name: 'empresa_ruc_unique' },
      { unique: true, fields: ['Correo'], name: 'empresa_correo_unique' },
    ],
  });
};
