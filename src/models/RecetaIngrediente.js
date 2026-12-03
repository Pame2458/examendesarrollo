import {DataTypes} from 'sequelize';
import sequelize from './config/database.js';

const RecetaIngrediente = sequelize.define('RecetaIngrediente', {
    idReceta: {
        type: DataTypes.INTEGER,
        allowNull: false,       
    },
    idIngrediente: {
        type: DataTypes.INTEGER,
        allowNull: false,       
    },
    cantidad: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    unidad: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    tableName: 'recetas_ingredientes',
    timestamps: false
}); 
export default RecetaIngrediente;

