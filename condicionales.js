const prompt = require("prompt-sync")();

//hacer una funcion que va a recibir un comando como texto y un lod.

function recibir_comando(numeros){
   let nuevo = []
   let primero = numeros.split(",")
      for (const datos of primero){
        nuevo.push(Number(datos)) 
      }
   
   return nuevo
}
 
const texto = recibir_comando("1, 2, 6, 9, 4")
console.log(texto)

