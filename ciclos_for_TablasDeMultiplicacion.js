const formulario = document.getElementById("formulario");
if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();
        const numero = document.getElementById("numero").value;
        const numero2 = document.getElementById("limite").value;
        let salida = '';
        // Ciclo para las tablas
        for (let i = 1; i <= numero; i++) { //padre
            salida += '<h3>Tabla del ' + i + '</h3>';
            // Ciclo para multiplicaciones
            for (let j = 1; j <= numero2; j++) { //hijo
                let resultado = i * j;
                salida += '<p>' + i + ' x ' + j + ' = ' + resultado + '</p>'; //parrafo que muestra el contenido del ciclo padre 
            }
            salida += '<br>';
        }
        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv.innerHTML = salida;
        // innerHTML hace que el resultado se muestre en el HTML, es decir, en la página web.
    });
}