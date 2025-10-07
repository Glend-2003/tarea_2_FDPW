const menu = [
  { id: 1, nombre: "Hamburguesa Clásica", tipo: "Platillo", precio: 3500 },
  { id: 2, nombre: "Pizza Margarita", tipo: "Platillo", precio: 5000 },
  { id: 3, nombre: "Casado con Pollo", tipo: "Platillo", precio: 4000 },
  { id: 4, nombre: "Ensalada César", tipo: "Platillo", precio: 2800 },
  { id: 5, nombre: "Sopa de Mariscos", tipo: "Platillo", precio: 4500 },
  { id: 6, nombre: "Taco de Carne", tipo: "Platillo", precio: 1500 },
  { id: 7, nombre: "Filete de Res", tipo: "Platillo", precio: 6000 },
  { id: 8, nombre: "Ceviche Mixto", tipo: "Platillo", precio: 3700 },
  { id: 9, nombre: "Papas Fritas", tipo: "Platillo", precio: 1200 },
  { id: 10, nombre: "Nachos con Queso", tipo: "Platillo", precio: 2500 },
  { id: 11, nombre: "Helado Vainilla", tipo: "Platillo", precio: 1200 },
  { id: 12, nombre: "Pollo Frito", tipo: "Platillo", precio: 3200 },
  { id: 13, nombre: "Limonada con Hierbabuena", tipo: "Bebida", precio: 1400 },
  { id: 14, nombre: "Jugo de Sandía", tipo: "Bebida", precio: 1100 },
  { id: 15, nombre: "Batido de Banano", tipo: "Bebida", precio: 1300 },
  { id: 16, nombre: "Agua Mineral", tipo: "Bebida", precio: 700 },
  { id: 17, nombre: "Té Frío", tipo: "Bebida", precio: 1000 },
  { id: 18, nombre: "Refresco Natural Naranja", tipo: "Bebida", precio: 1200 },
  { id: 19, nombre: "Cerveza Artesanal", tipo: "Bebida", precio: 2200 },
  { id: 20, nombre: "Café Negro", tipo: "Bebida", precio: 800 },
];

let comandas = [];
let contadorComandas = 1;

$(document).ready(function () {
  //llenar el select con el json
  cargarMenu();

  $("#agregarComanda").click(agregarComanda);
  $("#finalizarComanda").click(finalizarComanda);
});

function cargarMenu() {
  const $select = $("#menuSelect");
  $select
    .empty()
    .append('<option value="">Seleccione un elemento del menú</option>');

  menu.forEach((item) => {
    const opcionText = `${item.tipo} - ${item.nombre} - ₡${item.precio}`;
    $select.append(
      `<option value='${JSON.stringify(item)}'>${opcionText}</option>`
    );
  });
}

function agregarComanda() {
  const menuSeleccionado = $("#menuSelect").val();
  const cantidad = parseInt($("#cantidad").val());

  // Validaciones
  if (!menuSeleccionado) {
    alert("Por favor, seleccione un elemento del menú.");
    return;
  }
  if (!cantidad || cantidad <= 0) {
    alert("Por favor, ingrese una cantidad válida.");
    return;
  }

  const itemMenu = JSON.parse(menuSeleccionado);

  const comanda = {
    id: contadorComandas++,
    nombre: itemMenu.nombre,
    precio: itemMenu.precio,
    cantidad: cantidad,
    subtotal: itemMenu.precio * cantidad,
  };

  comandas.push(comanda);

  actualizarTabla();
  calcularTotal();

  // Resetear campos
  $("#menuSelect").val("");
  $("#cantidad").val("");
}

function actualizarTabla() {
  const $tbody = $("#tablaComandas");
  $tbody.empty();

  if (comandas.length === 0) {
    $tbody.html(`
                <tr class="empty-state">
                    <td colspan="5">
                        <i class="fas fa-shopping-cart"></i> 
                        <h5>No hay comandas agregadas</h5>
                        <p class="mb-0">Agregue elementos del menú para comenzar</p>
                    </td>
                </tr>
            `);
    return;
  }

  comandas.forEach((comanda) => {
    const fila = `
            <tr>
                <td><strong>${comanda.nombre}</strong></td>
                <td><span class="badge bg-info">${comanda.cantidad}</span></td>
                <td><strong>₡${comanda.precio.toLocaleString()}</strong></td>
                <td><strong>₡${comanda.subtotal.toLocaleString()}</strong></td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="eliminarComanda(${
                      comanda.id
                    })">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    $tbody.append(fila);
  });
}

function eliminarComanda(id) {
  comandas = comandas.filter((comanda) => comanda.id !== id);
  actualizarTabla();
  calcularTotal();
}

function calcularTotal() {
  const total = comandas.reduce((sum, comanda) => sum + comanda.subtotal, 0);
  $("#totalGeneral").text(total.toLocaleString());
}
function finalizarComanda() {
  if (comandas.length === 0) {
    alert("No hay comandas para finalizar.");
    return;
  }

  const comandasJSON = JSON.stringify(comandas, null, 2);
  console.log("Comandas guardadas:", comandasJSON);
  console.log(comandasJSON);

  alert("Comandas guardadas en la consola.");

  if (confirm("¿Desea iniciar una nueva comanda?")) {
    comandas = [];
    contadorComandas = 1;
    actualizarTabla();
    calcularTotal();
  }
}
