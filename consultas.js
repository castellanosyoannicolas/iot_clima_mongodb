// Mostrar todos los documentos
db.lecturas.find().pretty();

// Filtrar por sensor_id
db.lecturas.find({ sensor_id: 3 }).pretty();

// Filtrar por ubicación
db.lecturas.find({ ubicacion: "Bogotá" }).pretty();

// Temperaturas mayores a 25°C
db.lecturas.find({ temperature: { $gt: 25 } }).pretty();

// Humedad entre 40 y 70
db.lecturas.find({
  humidity: { $gte: 40, $lte: 70 }
}).pretty();

// AGGREGATIONS
// Promedio de temperatura por sensor
db.lecturas.aggregate([
  { $group: { _id: "$sensor_id", promedio_temperatura: { $avg: "$temperature" } } }
]);

// Conteo de lecturas por ciudad
db.lecturas.aggregate([
  { $group: { _id: "$ubicacion", total_lecturas: { $sum: 1 } } }
]);

// Temperatura máxima y mínima por sensor
db.lecturas.aggregate([
  {
    $group: {
      _id: "$sensor_id",
      temperatura_maxima: { $max: "$temperature" },
      temperatura_minima: { $min: "$temperature" }
    }
  }
]);
