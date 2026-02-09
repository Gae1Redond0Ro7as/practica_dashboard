document.getElementById('formAgregar').addEventListener('submit', function(e) {
    e.preventDefault();
    var titulo = document.getElementById('titulo').value.trim();
    var precio = parseFloat(document.getElementById('precio').value);
    var categoria = document.getElementById('categoria').value.trim();

    if (titulo === '' || precio <= 0 || categoria === '') {
        alert("Favor de completar todos los campos.");
        return;
    }

    var nuevoProducto = {
        title: titulo,
        price: precio,
        category: categoria
    };

    console.log("Enviando producto:", nuevoProducto);

    fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProducto)
    })
    .then(respuesta => respuesta.json())
    .then(datos => {
        console.log("Respuesta de la API:", datos);
        var mensaje = document.getElementById('mensaje');
        mensaje.style.display = 'block';
        mensaje.className = 'mensaje-exito';
        mensaje.textContent = 'Producto creado exitosamente ID: ' + datos.id;
        document.getElementById('formAgregar').reset();
    })
    .catch(error => {
        console.error("Error al crear producto:", error);
        var mensaje = document.getElementById('mensaje');
        mensaje.style.display = 'block';
        mensaje.className = 'mensaje-error';
        mensaje.textContent = 'Error al crear el producto, trata de nuevo.';
    })
});