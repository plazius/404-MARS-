
// function cambiarTexto() {
//     console.log("Cambio texto");
    
//     document.getElementById("titulo-1").style.display = "none";
//     document.getElementById("titulo-2").style.display = "flex";
// }

document.getElementById('boton').addEventListener('click', function () {
    const t1 = document.getElementById('titulo-1');
    const t2 = document.getElementById('titulo-2');

    // ocultar el primero y mostrar el segundo con animación
    t1.classList.add('hidden');
    t2.classList.remove('hidden');
    // forzar reflow para asegurar que la animación se ejecute correctamente
    void t2.offsetWidth;
    t2.classList.add('show');
  });