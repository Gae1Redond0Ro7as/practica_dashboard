var API_URL = 'https://dummyjson.com/products';
var skip = 0;
var limit = 10;
var totalProductos = 0;
var busquedaActual = '';
var categoriaActual = '';

window.addEventListener('load', function() {
  cargarCategorias();
  cargarProductos();
});

const cargarCategorias = () => {
  fetch('https://dummyjson.com/products/category-list')
    .then(respuesta => respuesta.json())
    .then(categorias => {
      var select = document.getElementById('selectCategoria');
      for (var i = 0; i < categorias.length; i++) {
        var option = document.createElement('option');
        option.value = categorias[i];
        option.textContent = categorias[i];
        select.appendChild(option);
      }
    })
    .catch(error => {
      console.error("Error al cargar categorías:", error);
    })
}

const cargarProductos = () => {
    mostrarCarga(true);
    var url = '';
    if (busquedaActual !== '') {
        url = API_URL + '/search?q=' + busquedaActual + '&limit=' + limit + '&skip=' + skip;
    } 
    else if (categoriaActual !== '') {
        url = API_URL + '/category/' + categoriaActual + '?limit=' + limit + '&skip=' + skip;
    } 
    else {
        url = API_URL + '?limit=' + limit + '&skip=' + skip;
    }
    fetch(url)
    .then(respuesta => respuesta.json())
    .then(datos => {
        console.log("Productos recibidos:", datos);
        totalProductos = datos.total;
        mostrarCarga(false);
        if (datos.products.length === 0) {
            mostrarVacio(true);
            return;
        }
        mostrarVacio(false);
        renderizarTabla(datos.products);
        actualizarPaginacion();
    })
    .catch(error => {
        console.error("Error al cargar productos:", error);
        mostrarCarga(false);
        mostrarVacio(true);
    })
}

const renderizarTabla = (productos) => {
    var tbody = document.getElementById('tablaBody');
    tbody.innerHTML = '';
    for (var i = 0; i < productos.length; i++) {
        var p = productos[i];
        var fila = document.createElement('tr');
        fila.innerHTML = '<td>' + p.id + '</td>' + '<td><img src="' + p.thumbnail + '" alt="' + p.title + '" /></td>' +
        '<td>' + p.title + '</td>' + '<td>$' + p.price.toFixed(2) + '</td>' + '<td>' + p.category + '</td>' +
        '<td class="acciones">' + '<button class="btn-editar" onclick="editarProducto(' + p.id + ')">Editar</button>' +
        '<button class="btn-eliminar" onclick="eliminarProducto(' + p.id + ')">Eliminar</button>' + '</td>';
        tbody.appendChild(fila);
    }
}

const actualizarPaginacion = () => {
    var paginaActual = Math.floor(skip / limit) + 1;
    var totalPaginas = Math.ceil(totalProductos / limit);
    document.getElementById('infoPagina').textContent = 'Página ' + paginaActual + ' de ' + totalPaginas;
    document.getElementById('btnAnterior').disabled = skip === 0;
    document.getElementById('btnSiguiente').disabled = skip + limit >= totalProductos;
}

const mostrarCarga = (mostrar) => {
    document.getElementById('loadingState').style.display = mostrar ? 'block' : 'none';
    document.getElementById('tablaProductos').style.display = mostrar ? 'none' : 'table';
    document.getElementById('paginacion').style.display = mostrar ? 'none' : 'flex';
}

const mostrarVacio = (mostrar) => {
    document.getElementById('emptyState').style.display = mostrar ? 'block' : 'none';
    document.getElementById('tablaProductos').style.display = mostrar ? 'none' : 'table';
    document.getElementById('paginacion').style.display = mostrar ? 'none' : 'flex';
}

document.getElementById('btnBuscar').addEventListener('click', function() {
    busquedaActual = document.getElementById('inputBuscar').value.trim();
    categoriaActual = '';
    skip = 0; 
    cargarProductos();
});

document.getElementById('inputBuscar').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('btnBuscar').click();
    }
});

document.getElementById('selectCategoria').addEventListener('change', function() {
    categoriaActual = this.value;
    busquedaActual = '';
    skip = 0; 
    cargarProductos();
});

document.getElementById('btnSiguiente').addEventListener('click', function() {
    skip += limit;
    cargarProductos();
});

document.getElementById('btnAnterior').addEventListener('click', function() {
    skip -= limit;
    if (skip < 0) skip = 0;
    cargarProductos();
});

function editarProducto(id) {
    window.location.href = 'editar.html?id=' + id;
}

function eliminarProducto(id) {
    var confirmar = confirm("¿Esta seguro de querer eliminar este producto?");
    if (!confirmar) return;
    fetch(API_URL + '/' + id, {
        method: 'DELETE'
    })
    .then(respuesta => respuesta.json())
    .then(datos => {
        console.log("Producto eliminado:", datos);
        alert("Producto eliminado exitosamente (simulacion)");
        cargarProductos();
    })
    .catch(error => {
        console.error("Error al eliminar:", error);
        alert("Error al eliminar el producto");
    })
}