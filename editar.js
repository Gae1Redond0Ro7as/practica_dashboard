var urlParams = new URLSearchParams(window.location.search);
var productoId = urlParams.get('id');

if (!productoId) {
    alert("No se especificó un producto para editar");
    window.location.href = 'index.html';
}
window.addEventListener('load', function() {
    cargarDatosProducto();
});
const cargarDatosProducto = () => {
    fetch('https://dummyjson.com/products/' + productoId)
    .then(respuesta => respuesta.json())
    .then(producto => {
        console.log("Producto cargado:", producto); 
        document.getElementById('titulo').value = producto.title;
        document.getElementById('precio').value = producto.price;
        document.getElementById('categoria').value = producto.category;
        document.getElementById('loadingForm').style.display = 'none';
        document.getElementById('formEditar').style.display = 'block';
    })
    .catch(error => {
        console.error("Error al cargar el producto:", error);
        alert("Error al cargar los datos del producto");
        window.location.href = 'index.html';
    });
}
document.getElementById('formEditar').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var titulo = document.getElementById('titulo').value.trim();
    var precio = parseFloat(document.getElementById('precio').value);
    var categoria = document.getElementById('categoria').value.trim();

    if (titulo === '' || precio <= 0 || categoria === '') {
        alert("Favor de completar todos los campos correctamente.");
        return;
    }

    var productoActualizado = {
        title: titulo,
        price: precio,
        category: categoria
    };

    console.log("Actualizando producto:", productoActualizado);

    fetch('https://dummyjson.com/products/' + productoId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productoActualizado)
    })
    .then(respuesta => respuesta.json())
    .then(datos => {
        console.log("Respuesta de la API:", datos);
        var mensaje = document.getElementById('mensaje');
        mensaje.style.display = 'block';
        mensaje.className = 'mensaje-exito';
        mensaje.textContent = 'Producto actualizado exitosamente (Simulación)';

        setTimeout(function() {
            window.location.href = 'index.html'; 
        }, 2000);
    })
    .catch(error => {
        console.error("Error al actualizar producto:", error);
        var mensaje = document.getElementById('mensaje');
        mensaje.style.display = 'block';
        mensaje.className = 'mensaje-error';
        mensaje.textContent = 'Error al actualizar el producto, trata de nuevo.';
    });
});