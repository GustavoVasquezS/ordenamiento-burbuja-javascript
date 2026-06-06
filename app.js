// Aquí guardo los números que va ingresando el usuario
let guardarnumeros = [];

// Le pido al usuario que ingrese 3 números, los valido y los meto al array
for (let i = 0; i < 3; i++) {
let entrada = prompt("Ingrese número " + (i + 1) + ":");
let numero = parseFloat(entrada);
if (isNaN(numero)) {
  alert("Valor no válido. Solo se aceptan números.");
  break;
}
guardarnumeros.push(numero);
}
// Guardo una copia del array original antes de ordenarlo
let arregloOriginal = [...guardarnumeros];

// Acá aplico el ordenamiento burbuja hasta que no haya más intercambios
let hubocambios;
do {
  hubocambios = false;
  for (let i = 0; i < guardarnumeros.length - 1; i++) {
    if (guardarnumeros[i] > guardarnumeros[i + 1]) {
      let temp = guardarnumeros[i];
      guardarnumeros[i] = guardarnumeros[i + 1];
      guardarnumeros[i + 1] = temp;
      hubocambios = true;
    }
  }
} while (hubocambios);

// El menor queda al inicio y el mayor al final después de ordenarlo
let menor = guardarnumeros[0];
let mayor = guardarnumeros[guardarnumeros.length - 1];

// Muestro los resultados en pantalla
document.write("Arreglo ingresado: [" + arregloOriginal.join(", ") + "]<br>");
document.write("Arreglo ordenado (burbuja): [" + guardarnumeros.join(", ") + "]<br>");

// Si el menor y el mayor son iguales, los tres números son idénticos
if (menor === mayor) {
  document.write("Los tres números son idénticos. No hay mayor/menor distintos.");
} else {
  document.write("Menor: " + menor + " | Mayor: " + mayor);
}