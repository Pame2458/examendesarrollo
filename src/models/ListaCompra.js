import {DataTypes} from 'sequelize';
import sequelize from './config/database.js';

const ListaCompra = sequelize.define('ListaCompra', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false    
    },
    idUsuario: {
        type: DataTypes.INTEGER,
        allowNull: false,   
    }
}, {
    tableName: 'listas_compra',
    timestamps: false
}); 

export default ListaCompra; 