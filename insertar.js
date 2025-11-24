db = connect("localhost:27017/iot_clima");

const lecturas = [
  // Pega AQUÍ dentro todo el contenido del archivo lecturas.json
];

db.lecturas.insertMany(lecturas);

print("Datos insertados correctamente.");
