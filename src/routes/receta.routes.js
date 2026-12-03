import {Router} from 'express'; 
import {
    sequelize,
    Receta
} from '../models/index.js';
import { Op } from 'sequelize';


const router = Router();
//obtener todas las recetas
router.get('/', async (req, res) => {
    try {
           const receta = await Receta.findAll();
            res.status(200).json(receta);
        } catch (error) {
            console.error("Error al obtener recetas:", error);
            res.status(500).json({ message: 'Error interno del servidor', error: error.message });
        }
    });
//crear una receta
router.post('/', async (req, res) => {


    try { const nuevaReceta = await Receta.create(req.body);
            res.status(201).json(nuevaReceta); // 201 Created
        } catch (error) {
            console.error("Error al crear receta:", error);
    
            if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
                return res.status(400).json({ message: 'Error de validación', errors: error.errors.map(e => e.message) });
            }
            res.status(500).json({ message: 'Error interno del servidor', error: error.message });
        }
    });

    //actualizar una receta 
      router.put('/:cuit', async (req, res) => {
        try {
            const { cuit } = req.params;
            const datosActualizar = req.body;

            
            const receta = await Receta.findByPk(cuit);

            if (receta) {
                
                const recetaActualizada = await receta.update(datosActualizar);
                res.status(200).json(recetaActualizada);
            } else {
                res.status(404).json({ message: 'Receta no encontrada para actualizar' });
            }
        } catch (error) {
            console.error("Error al actualizar receta:", error);
            if (error.name === 'SequelizeValidationError') {
                return res.status(400).json({ message: 'Error de validación', errors: error.errors.map(e => e.message) });
            }
            res.status(500).json({ message: 'Error interno del servidor', error: error.message });
        }
    });
 //eliminar una receta
 router.delete('/:cuit', async (req, res) => {
        try {
            const { cuit } = req.params;

        
            const resultado = await Receta.destroy({
                where: { cuit: cuit }
            });

            if (resultado > 0) { // Si resultado es mayor que 0, significa que se eliminó al menos una fila.
                res.status(200).json({ message: 'Receta eliminada exitosamente' }); // O 204 No Content si no se devuelve cuerpo
            } else {
                res.status(404).json({ message: 'Receta no encontrada para eliminar' });
            }
        } catch (error) {
            console.error("Error al eliminar receta:", error);
            res.status(500).json({ message: 'Error interno del servidor', error: error.message });
        }
    });


