// ===== CONFIGURACIÓN DE PRECIOS =====
let precioLavado = 25000;
let precioSecado = 20000;
let precioCombo = 40000;

// ===== LÓGICA DE COMPRA =====
let carrito = [];
let total = 0;

function agregarCarrito(servicio, precio) {
  carrito.push({ servicio, precio });
  total += precio;
  actualizarCarrito();
  alert("Item agregado al carrito correctamente. Si no desea agregar más productos, diríjase al carrito para efectuar su pago.");
}

function actualizarCarrito() {
  let contenedor = document.getElementById('carrito');
  contenedor.innerHTML = carrito.map(item => `<p>${item.servicio} - $${item.precio.toLocaleString()}</p>`).join('');
  document.getElementById('total').textContent = "Total: $" + total.toLocaleString();
}

function pagar() {
  if (carrito.length === 0) {
    alert("Agrega algún servicio antes de pagar.");
    return;
  }
  alert("Gracias por tu compra. Simulación de pago completada. ¡Tu ropa estará lista pronto!");
  carrito = [];
  total = 0;
  actualizarCarrito();
}

// ===== FORMULARIO =====
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert("Tu mensaje fue enviado correctamente. Pronto te contactaremos.");
  e.target.reset();
});

// ===== EFECTO ENLACE ACTIVO EN EL MENÚ =====
const enlaces = document.querySelectorAll('nav a');
const secciones = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let actual = "";
  secciones.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    if (top >= offset && top < offset + height) {
      actual = sec.getAttribute('id');
    }
  });

  enlaces.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(actual)) {
      link.classList.add('active');
    }
  });
});
