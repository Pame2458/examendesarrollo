import{DataTypes, Model} from 'sequelize';
import sequelize from './config/database.js';

const Ingrediente = sequelize.define('Ingrediente', {
    id: {
        type: DataTypes.INTEGER,      
        primaryKey: true,
        autoIncrement: true,
    },
    
  nombre: {     
        type: DataTypes.STRING,
        allowNull: false,
  },
}, {
   tableName: "ingredientes",
   timestamps: false

});
 export default Ingrediente;