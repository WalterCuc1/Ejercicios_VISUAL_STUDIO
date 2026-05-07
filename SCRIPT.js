const form = document.getElementById('formulario');

if (form) {
    form.addEventListener('submit', function (pollo) {
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        if (nombre === '' || correo === '' || password === '') {
            alert('Por favor, complete todos los campos del formulario.');
            pollo.preventDefault();
            return false; 
        } else {
            alert('Formulario enviado correctamente.');
            return true; 
        }
    });
}

if (form) {
    form.addEventListener('submit', function (pollo) {
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        if (nombre === '' || correo === '' || password === '') {
            alert('Por favor, complete todos los campos del formulario.');
            pollo.preventDefault();
            return false; 
        } else {
            alert('Formulario enviado correctamente.');
            return true; 
        }
    });
}

if (form) {
    form.addEventListener('submit', function (pollo) {
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        if (nombre === '' || correo === '' || password === '') {
            alert('Por favor, complete todos los campos del formulario.');
            pollo.preventDefault();
            return false; 
        } else {
            alert('Formulario enviado correctamente.');
            return true; 
        }
    });
}

