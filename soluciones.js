// ============================================================
// DAM2 - ACCESO A DATOS
// PRÁCTICA MONGODB - TIENDA ONLINE
// ============================================================
// Nombre:
// Fecha:
//
// Escribe debajo de cada enunciado la consulta correspondiente.
// Utiliza la chuleta de MongoDB como referencia.
// ============================================================

// BLOQUE 1. EXPLORACIÓN DE LA BASE DE DATOS
// ============================================================

// 1. Muestra todas las bases de datos disponibles.

show dbs

// 2. Selecciona la base de datos `tienda`.

use tienda

// 3. Lista todas sus colecciones.

show collections

// 4. Averigua cuántos documentos tiene cada colección.

db.productos.countDocuments()

// 5. Muestra todos los productos registrados.

db.productos.find()

// 6. Obtén un único producto.

db.productos.findOne()

// 7. Descubre qué categorías de productos existen.

db.categorias.distinct("nombre")

// 8. Muestra únicamente el nombre y el precio de todos los
// productos, sin mostrar su _id.

db.productos.find({}, { _id: 0, nombre: 1, precio: 1 })


// BLOQUE 2. CONSULTAS Y FILTROS
// ============================================================

// 9. Busca todos los productos de informática.

db.productos.find({ categoriaId: "CAT01" })

// 10. Encuentra los productos cuyo precio sea superior a 100 €.

db.productos.find({ precio: { $gt: 100 } })

// 11. Busca los productos que cuestan entre 50 € y 500 €,
// ambos incluidos.

db.productos.find({ precio: { $gte: 50, $lte: 500 } })

// 12. Localiza los productos que no tienen stock.

db.productos.find({stock: 0})

// 13. Encuentra los productos con stock superior a 10 unidades
// y precio inferior a 100 €.

db.productos.find({ stock: { $gt: 10 }, precio: { $lt: 100 } })

// 14. Busca productos pertenecientes a las categorías
// `audio` o `movil`.

db.productos.find({ categoriaId: {$in: [ "CAT02", "CAT03" ]}})

// 15. Encuentra los productos que no pertenecen
// a la categoría `informatica`.

db.productos.find({ categoriaId: { $ne: "CAT01" } })

// 16. Busca productos que cuesten menos de 30 € o tengan
// más de 50 unidades en stock.

db.productos.find({ $or: [{ precio: { $lt: 30 } }, { stock: { $gt: 50 } }] })

// 17. Encuentra productos cuyo precio no sea superior a 100 €.

db.productos.find({ precio: { $not: { $gt: 100 } }})

// 18. Localiza todos los productos cuyo nombre contenga
// la palabra `móvil`, sin distinguir mayúsculas de minúsculas.

db.productos.find({ nombre: { $regex: /móvil/} })

// BLOQUE 3. CAMPOS, TIPOS Y ORDENACIÓN
// ============================================================

// 19. Encuentra los productos que tienen el campo `descuento`.

db.productos.find({ descuento: { $exists: true } })

// 20. Busca los productos que no tienen descuento definido.

db.productos.find({ $or: [{ descuento: { $exists: false } }, { descuento: null }] })

// 21. Comprueba qué productos tienen el precio almacenado
// como número.

db.productos.find({ precio: { $type: 'number'}})

// 22. Encuentra los productos cuyo precio de venta
// sea superior a su coste.

db.productos.find({precio: {$gt: coste}})

// 23. Ordena los productos del más barato al más caro.

db.productos.find().sort({ precio: 1 })


// 24. Obtén los tres productos más caros.

db.productos.find().sort({ precio: -1 }).limit(3)

// 25. Muestra los tres productos más baratos que tengan stock.

db.productos.find({stock: {$gt: 0}}).sort({precio: 1}).limit(3)

// 26. Implementa una paginación que muestre tres productos
// por página, ordenados por _id.
// Obtén las páginas 1, 2 y 3.

db.productos.find().sort({ _id: 1 }).skip(0).limit(3)
db.productos.find().sort({ _id: 1 }).skip(3).limit(3)
db.productos.find().sort({ _id: 1 }).skip(6).limit(3)


// BLOQUE 4. INSERCIÓN Y ACTUALIZACIÓN
// ============================================================
// IMPORTANTE: trabaja sobre una colección de prácticas.

// 27. Inserta un producto nuevo con código, nombre, categoría,
// precio, coste, stock y etiquetas.

db.productos.insertOne({ codigo: 'P999', nombre: 'Prueba', categoria: 'Prueba', precio: 1000, coste: 25, stock: 10, etiquetas: [ "eco", "Calidad" ]})

// 28. Inserta cinco productos adicionales en una única operación.

db.productos.insertMany([
    {
        codigo: 'P900',
        nombre: 'Objeto1',
        categoria: 'Categoria1',
        precio: 1,
        coste: 0.8,
        etiquetas: ["eco", "reutilizable"]
    },
    {
        codigo: 'P901',
        nombre: 'Objeto2',
        categoria: 'Categoria1',
        precio: 13,
        coste: 8,
        etiquetas: ["C", "si"]
    },
    {
        codigo: 'P902',
        nombre: 'Objeto3',
        categoria: 'Categoria2',
        precio: 33,
        coste: 40,
        etiquetas: ["B", "no"]
    },
    {
        codigo: 'P903',
        nombre: 'Objeto4',
        categoria: 'Categoria2',
        precio: 3,
        coste: 0.4,
        etiquetas: ["eco", "dale", "futbol"]
    },
    {
        codigo: 'P904',
        nombre: 'Objeto5',
        categoria: 'Categoria2',
        precio: 20,
        coste: 10,
        etiquetas: ["B", "reutilizable"]
    }
])

// 29. Cambia el precio de uno de los productos insertados.



// 30. Incrementa en 20 unidades su stock.



// 31. Reduce el precio de todos los productos de una categoría
// multiplicándolo por 0.9.



// 32. Añade un campo `activo` con valor true
// a todos los productos.

// 33. Cambia el nombre del campo `activo` por `disponible`.

// 34. Elimina el campo `disponible` de un producto.

// 35. Realiza una operación upsert sobre un producto
// con código `P999`.
// Si existe, actualízalo; si no, insértalo.

// 36. Sustituye completamente uno de los documentos de prueba,
// conservando su _id.

// BLOQUE 5. ELIMINACIÓN
// ============================================================

// 37. Elimina un producto concreto utilizando su código.

db.productos.deleteOne({ codigo: "P999" })


// 38. Elimina todos los productos de prueba cuyo stock sea cero.

db.productos_prueba.deleteMany({ stock: 0 })

// 39. Crea una colección temporal, inserta varios documentos
// y vacíala sin eliminar la colección.

db.temporal.insertMany([
  { tempId: 1, nota: "Prueba A" },
  { tempId: 2, nota: "Prueba B" },
  { tempId: 3, nota: "Prueba C" }
])

db.temporal.deleteMany({})


// 40. Elimina completamente la colección temporal.


db.temporal.drop()


// BLOQUE 6. ARRAYS Y DOCUMENTOS ANIDADOS
// ============================================================

// 41. Busca todos los productos que tengan la etiqueta `gaming`.

db.productos.find({etiquetas: "gaming"})

// 42. Encuentra productos que tengan simultáneamente
// las etiquetas `gaming` y `oficina`.

db.productos.find({ etiquetas: { $all: ['gaming', 'oficina'] } })

// 43. Busca productos que tengan exactamente dos etiquetas.

db.productos.find({ etiquetas: { $size: 2 }})

// 44. Añade una etiqueta `destacado` a un producto.

db.productos.updateOne({ codigo: 'P001' }, { $push: { etiquetas: 'destacado'} })

// 45. Intenta añadir de nuevo `destacado`, evitando duplicados.

db.productos.updateOne({ codigo: 'P001' }, { $addToSet: { etiquetas: 'destacado'} })

// 46. Elimina la etiqueta `destacado`.

db.productos.updateOne({ codigo: 'P001' }, { $pull: { etiquetas: 'destacado'} })

// 47. Añade varias etiquetas en una única operación.

db.productos_practica.updateOne({ codigo: "P101" },{ $addToSet: { etiquetas: { $each: ["ergonomico", "top-ventas"]}}})

// 48. Añade al producto P001 dos valoraciones,
// cada una con usuario y nota.

db.productos_practica.updateOne({ codigo: "P101" },{ $push: { $each: [{usuario: "ana", nota: 5} ] } })

// 49. Busca productos con alguna valoración
// de nota igual o superior a 4.

db.productos.find({ "valoraciones.nota": { $gte : 4}})


// 50. Busca productos que tengan una valoración realizada
// por `ana` con nota superior o igual a 4.
// Ambas condiciones deben cumplirse en la misma valoración.

db.productos.find({valoraciones: {$elemMatch: { usuario: "luis", nota: { $gte: 4 } }}})

// 51. Modifica la nota de una valoración concreta
// dentro del array.



// 52. Incrementa en una unidad las notas de todas
// las valoraciones de un producto de prueba,
// sin superar el valor máximo permitido.

// BLOQUE 7. AGREGACIONES
// ============================================================

// 53. Calcula el número de productos, el precio medio
// y el stock total de cada categoría.

db.productos.aggregate([
  {
    $group: {
      _id: "$categoria",
      numProductos: { $sum: 1 },
      precioMedio: { $avg: "$precio" },
      stockTotal: { $sum: "$stock" }
    }
  }
])

// 54. Obtén el precio máximo y mínimo de cada categoría.

db.productos.aggregate([
  {
    $group: {
      _id: "$categoria",
      precioMaximo: { $max: "$precio"},
      precioMinimo: { $min: "$precio"}
      }
  }
])


// 55. Calcula el margen de beneficio de cada producto
// (precio - coste).


db.productos.aggregate([
  {
    $project: {
      _id: 0,
      nombre: 1,
      precio: 1,
      coste: 1,
      margenBeneficio: { $subtract: ["$precio", "$coste"] }
    }
  }
])





// 56. Calcula el valor total del inventario por categoría
// (precio × stock).

// 57. Ordena las categorías según su precio medio,
// de mayor a menor.

// 58. Obtén una lista de los nombres de los productos
// agrupados por categoría.

// 59. Descubre qué etiquetas son las más utilizadas.

// 60. Genera un informe que incluya, en una única consulta:
// - El número total de productos.
// - Las estadísticas de productos por categoría.
// - La cantidad de productos en los intervalos de precio:
//   0-50 €, 50-200 € y 200 € o más.

// BLOQUE 8. RELACIONES ENTRE COLECCIONES
// ============================================================

// 61. Muestra cada pedido junto con los datos
// del cliente que lo realizó.

db.pedidos.aggregate([
    { $lookup: {
        from: "clientes",
        localField: "clienteId",
        foreignField: "_id",
        as: "cliente"
  }},
  { $unwind: "$cliente" },        
])





// 62. Obtén todos los pedidos de Luis,
// mostrando también la información del cliente.

// La coma del $match se puede poner o no

db.pedidos.aggregate([
    { $lookup: {
        from: "clientes",
        localField: "clienteId",
        foreignField: "_id",
        as: "cliente"
  }},
  { $unwind: "$cliente" },        
  { $match: { "cliente.nombre":"Luis"}}
])



// 63. Muestra cada línea de pedido junto con:
// - El nombre del producto.
// - Su precio.
// - La cantidad solicitada.
// - El importe total de esa línea (precio × cantidad).


db.pedidos.aggregate([
  { $unwind: "$lineas" },
  {
    $lookup: {
      from: "productos",
      localField: "lineas.productoId",
      foreignField: "_id",
      as: "producto"
    }
  },
  { $unwind: "$producto" },
  {
    $project: {
      _id: 0,
      pedidoId: "$_id",
      producto: "$producto.nombre",
      precio: "$producto.precio",
      cantidad: "$lineas.cantidad",
      importeLinea: { $multiply: ["$producto.precio", "$lineas.cantidad"] }
    }
  }
])



// 64. Obtén los cinco clientes que más dinero han gastado
// en pedidos no cancelados, mostrando su nombre
// y el importe total gastado.

// BLOQUE 9. ÍNDICES Y RENDIMIENTO
// ============================================================

// 65. Consulta los índices existentes en `productos`.
// Ejecuta una búsqueda por categoría y examina
// su plan de ejecución con explain("executionStats").

db.productos.getIndexes()

db.productos.find({ categoria: "informatica" }).explain("executionStats")


// 66. Crea un índice compuesto sobre `categoria` y `precio`.
// Ejecuta una consulta que filtre por categoría
// y ordene por precio.
// Compara el plan de ejecución antes y después
// de crear el índice.


db.productos.find({ categoria: "informatica" }).sort({ precio: 1 }).explain("executionStats")
db.productos.createIndex({ categoria: 1, precio: 1 })
db.productos.find({ categoria: "informatica" }).sort({ precio: 1 }).explain("executionStats")


// 67. Crea un índice único sobre `codigo` e intenta
// insertar un producto con un código duplicado.
// Explica qué ocurre.




// BLOQUE 10. VALIDACIÓN DE DOCUMENTOS
// ============================================================

// 68. Crea una colección `usuarios` con estas reglas:
// - nombre: obligatorio y de tipo texto.
// - email: obligatorio y de tipo texto.
// - edad: número entre 0 y 120.
// - rol: únicamente `alumno` o `profesor`.

db.createCollection("usuarios3", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nombre", "email"],
            properties: {
                nombre: {
                    bsonType: "string",
                    description: "Debe ser un String y es obligatorio"
                },
                email: {
                    bsonType: "string",
                    pattern: "^.+@.+$",
                    description: "Debe ser un String y es obligatorio"
                },
                edad: {
                    bsonType: "int",
                    minimum: 0,
                    maximum: 120,
                    description: "Debe ser un numero entre 0 y 120"

                },
                rol: {
                    enum: ["alumno" , "profesor"],
                    description: "solo puede ser o alumno o profesor"
                }
            }
        }
    }
})


// 69. Comprueba las reglas de validación:
// - Intenta insertar un usuario sin email.

db.usuarios3.insertOne({
  nombre: "Laura",
  edad: 30
})

//Document failed validation

// - Intenta insertar un usuario con edad fuera del intervalo.

// ERROR: edad fuera del intervalo permitido
db.usuarios3.insertOne({
  nombre: "Pedro",
  email: "pedro@instituto.es",
  edad: -5
})

//Document failed validation


// - Intenta insertar un usuario con un rol no permitido.

db.usuarios3.insertOne({
  nombre: "Pedro",
  email: "pedro@instituto.es",
  edad: 30,
  rol: "Conserje"
})
//Document failed validation

// - Inserta un usuario válido.

db.usuarios3.insertOne({
  nombre: "Pedro",
  email: "pedro@instituto.es",
  edad: 30,
  rol: "profesor"
})


//{
//  acknowledged: true,
//  insertedId: ObjectId('6b11664610742ad8db58c953')
//}


// - Comprueba qué operaciones funcionan y cuáles fallan.




// 70. Modifica la validación mediante collMod para añadir
// el campo obligatorio `activo` de tipo booleano.
// Comprueba que la nueva restricción funciona.


db.runCommand({
  collMod: "usuarios3",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "email", "activo"],
      properties: {
        nombre: { bsonType: "string" },
        email: {
          bsonType: "string",
          pattern: "^.+@.+$"
        },
        edad: {
          bsonType: "number",
          minimum: 0,
          maximum: 120
        },
        departamento: {
          enum: ["profesor", "alumno"]
        },
        activo: {
            enum: ["true", "false"]
        }
      }
    }
  },
  validationAction: "error"
})


// ============================================================
// FIN DE LA PRÁCTICA - 70 EJERCICIOS
// ============================================================
