document.getElementById('formulariologin').addEventListener('submit, function(event') 
Event.preventDefault(); // Evita que el formulario se envie automaticamente 

// Obtener valores 
const usuario = document.getElementById('usuario').value;
  const contrasena = document.getElementById('contrasena').value;

    // Validación básica
    if (usuario === 'Maresanz'  && contrasena === 'alexhermano') {
        alert('Inicio de sesión exitoso.¡Bienvenido!')
        // Aquí podrías redirigir a otra página:
        window.location.href = "login.html";
    } else {
        alert('Usuario o contraseña incorrectos. Intenta nuevamente.')
    }
