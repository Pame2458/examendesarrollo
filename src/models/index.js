import sequelize from 'sequelize';
import Ingrediente from './Ingredientes.js';
import Categoria from './Categoria.js';
import Cocina from './Cocina.js';
import RecetaCategoria from './RecetaCategoria.js';
import RecetaIngrediente from './RecetaIngrediente.js';
import Receta from './Receta.js';
import Usuario from './Usuario.js';
import Calificacion from './Calificacion.js';
import ListaCompra from './ListaCompra.js';

Usuario.hasMany(Receta, { foreignKey: 'idUsuario' });
Receta.belongsTo(Usuario, { foreignKey: 'idUsuario' });

Receta.belongsToMany(Categoria, { through: RecetaCategoria, foreignKey: 'idReceta' });
Categoria.belongsToMany(Receta, { through: RecetaCategoria, foreignKey: 'idCategoria' });

Receta.belongsToMany(Ingrediente, { through: RecetaIngrediente, foreignKey: 'idReceta' });
Ingrediente.belongsToMany(Receta, { through: RecetaIngrediente, foreignKey: 'idIngrediente' });

Receta.belongsTo(Cocina, { foreignKey: 'idCocina' });
Calificacion.belongsTo(Usuario, { foreignKey: 'idUsuario' });
Calificacion.belongsTo(Receta, { foreignKey: 'idReceta' });
Usuario.hasMany(Calificacion, { foreignKey: 'idUsuario' });
Receta.hasMany(Calificacion, { foreignKey: 'idReceta' });

ListaCompra.belongsTo(Usuario, { foreignKey: 'idUsuario' });
Usuario.hasMany(ListaCompra, { foreignKey: 'idUsuario' });

Cocina.hasMany(Receta, { foreignKey: 'idCocina' });
Receta.belongsTo(Cocina, { foreignKey: 'idCocina' });

export {
    Ingrediente,
    Categoria,
    Cocina,
    RecetaCategoria,
    RecetaIngrediente,
    Receta,
    Usuario,
    Calificacion,
    ListaCompra
};