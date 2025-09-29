// Función para generar la secuencia de Fibonacci
function generarFibonacci(n) {
    console.log(`\n--- Secuencia de Fibonacci (hasta ${n} términos) ---`);
    
    // Lista (Array) para almacenar la secuencia
    const secuencia = [0, 1]; 
    
    // Tupla (simulada) para el estado inicial
    const estadoInicial = [0, 1]; 

    // Bucle para generar el resto de la secuencia
    // Empezamos en i=2 porque ya tenemos los 2 primeros términos
    for (let i = 2; i < n; i++) {
        const siguiente = secuencia[i - 1] + secuencia[i - 2];
        secuencia.push(siguiente);
    }
    
    // Mostrar el resultado en consola
    console.log(secuencia);
    
    // Ejemplo de uso de diccionario (no es central, pero cumple el requisito)
    const info = {
        terminosGenerados: secuencia.length,
        ultimoTermino: secuencia[secuencia.length - 1]
    };
    console.log("\nInformación de la secuencia:");
    console.log(info);
}

// Llamada a la función (generar 10 términos)
generarFibonacci(10);