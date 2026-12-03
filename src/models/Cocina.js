import {DataTypes} from 'sequelize';
import sequelize from './config/database.js';       

const Cocina = sequelize.define('Cocina', {
    id: {
        type: DataTypes.INTEGER, 
        primaryKey: true,
        autoIncrement: true
    },
    
  nombre: {     
        type: DataTypes.STRING,
        allowNull: false,
  },
}, {
   tableName: "cocinas",
   timestamps: false

});
 export default Cocina;