import {DataTypes} from 'sequelize';
import sequelize from './config/database.js';

const RecetaCategoria = sequelize.define('RecetaCategoria', {
    idReceta: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    idCategoria: {  
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    tableName: 'recetas_categorias',
    timestamps: false
}); 
export default RecetaCategoria;
