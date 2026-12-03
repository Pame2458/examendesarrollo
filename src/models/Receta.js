import {DataTypes} from 'sequelize';
import sequelize from './config/database.js';   

const Receta = sequelize.define('Receta', {
    id: { 
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false,   
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: false,   
    },
    tiempoPreparacion: {
        type: DataTypes.INTEGER,
        allowNull: false,   
    },
  tiempoCoccion: {
        type: DataTypes.INTEGER,
        allowNull: false,   
        },
    dificultad: {
        type: DataTypes.ENUM('Fácil', 'Media', 'Difícil'),
        allowNull: false,      
    },
    idUsuario: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Usuario', // Nombre de la tabla referenciada
            key: 'id',        // Columna referenciada
        },
    },
    idCocina: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Cocina', // Nombre de la tabla referenciada
            key: 'id',       // Columna referenciada    
    },
    },
}, {
    tableName: 'recetas',
    timestamps: false,
});
export default Receta;
