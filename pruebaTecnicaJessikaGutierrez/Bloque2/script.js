var contactos = [
  { nombre: "Laura", correo: "laura@correo.com" },
  { nombre: "Carlos", correo: "carloscorreo.com" },
  { nombre: "mario", correo: "mario@empresa.co" },
  { nombre: "Jessika", correo: "jessika@" },
  { nombre: "Ana", correo: "ana@familia.org" }
];

function correoValido(correo) {
  var patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(correo);
}

function limpiar(lista) {
  var resultado = [];
  for (var i = 0; i < lista.length; i++) {
    var contacto = lista[i];
    if (correoValido(contacto.correo)) {
      resultado.push(contacto);
    }
  }

  return resultado;
}

var contactosLimpios = limpiar(contactos);

console.log("Lista original:");
console.log(contactos);
console.log("Lista con correos válidos:");
console.log(contactosLimpios);
