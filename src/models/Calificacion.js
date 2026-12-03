import {DataTypes} from 'sequelize';
import sequelize from './config/database.js';   

const Calificacion = sequelize.define('Calificacion', {
    id: {
        type: DataTypes.INTEGER,    
    primaryKey: true,
    autoIncrement: true
    },
    idUsuario: {    
        type: DataTypes.INTEGER,
        allowNull: false
    },
    idReceta: {
        type: DataTypes.INTEGER,
        allowNull: false    
    },
    puntaje: {
        type: DataTypes.INTEGER,
        allowNull: false        
    },
    
    fecha: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW 
    }
}, {
    tableName: 'calificaciones',
    timestamps: false
}); 

export default Calificacion; 