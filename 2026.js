//obtener daros de la web page 
//creacion de constantes con informacion
const formulario = document.getElmentById("formulario")
const nota1 = document.getElementById("nota1")
const nota2 = document.getElementById("nota2")
const nota3 = document.getElementById("nota3")
const nota4 = document.getElementById("nota4")

//generar evento sonoro al enviar infromacion

formulario.addEventListener("submit", function(valido){
    valido.preventDefault(); //PreventDefault evita la recarga del formulario al enviar datos 
    //envio de alerta sonora al enviar datos con el boton 
});

//Tomar informacion de notas ingresadas 
const valor1 = nota1.value.trim();
const valor2 = nota2.value.trim();
const valor3 = nota3.value.trim();
const valor4 = nota4.value.trim();
//value tomar el valor del objeto 
//trim eliminar espacios en blaco 

//Validacion de ingresos completos 
if (valor1 ===''||valor2 ===''||valor3 ===''||valor4 ===''){
    alert('TODOS LOS CAMPOS DEBEN ESTRA LLENOS');//ALERTA VSUAL CON TEXTO
    mensaje.texContent = 'TODOS LOS CAMPOS DEEN DE ESTAR LLENOS';//
    return false;
}
//Conversión a numérico
const Num1 = Number(valor1);
const Num2 = Number(valor2);
const Num3 = Number(valor3);
const Num4 = Number(valor4);

//Validación de datos Numérico NaN (Not a Number)
if (isNaN(Num1) || isNaN(Num2) || isNaN(Num3) || isNaN(Num4)) {
    mensaje.textContent = "¡TODOS LOS CAMPOS DEBEN SER NUMÉRICOS!"; //Texto a mostrar en el HTML
    return false;
}

//Validacion de rango de notas 
if(
    Num1 < 0 || Num1 >100||
    Num2 < 0 || Num2 >100||
    Num3 < 0 || Num3 >100||
    Num4 < 0 || Num4 >100
){
    mensaje.textContent = "LAS NOTAS DEBEN ESTAR EN EL RANGO DE 0 A 100";
return false;
}

//Cálculo de promedio y redondeo de datos si es decimal
const Promedio = (Num1 + Num2 + Num3 + Num4) / 4;
const promedioTotal = Math.floor(promedio);//redondeado 

//determina status de la nota
let estado = '';
if (PromedioTotal >= 90 && PromedioTotal <= 100) {
    estado = 'A';
} else if (PromedioTotal >= 70 ){
    estado = 'B';
} else if (PromedioTotal >= 60){
    estado = 'C';
} else if (PromedioTotal >= 50){
    estado = 'D';
} else{
    estado = 'E';
}

mensaje.textContent = 'El promedio es: ' + PromedioTotal + ' Clasificado en: ' + estado;
//El promedio es: 85 clasificado en:A 
