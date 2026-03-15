import { leerSuperheroes,agregarSuperheroes } from "./utils.mjs";

    const archivoOriginal = './superheroes.txt';
    const archivoNuevos = './agregarSuperheroes.txt';
    
//agregar nuevo superheroes
agregarSuperheroes(archivoOriginal, archivoNuevos);

//leer y mostrar la lista actualizada de superheroes ordenada
const superheroes = leerSuperheroes(archivoOriginal)
console.log ('Superheroes Ordenados: ');
console.log(superheroes);