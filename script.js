checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const email = document.getElementById("email").value;
  const payment = document.getElementById("payment").value;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // --- Logo en base64 (reemplaza con tu logo real) ---
  const logoBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABvklEQVQ4T6WTz0sCURCFv5rIMoBzSxoOggYg4EBYw0N1xEFqwgqKBsLBWZ2sLQ0UETi4G7iCMIiCcj1kxlxlXb6+v/ezs3O42M9OTNf5fN9/XEA0r/fjWdrJ5F7o3wYyP8BPeg6Z8vR7CJQv6gZ47yZPBGKXoEvLf0QyPo1JhNGC1VZ1ZCw2UQEC/n+42uH3eUTM+R3FHe1RLWm7xKk+guhH+l5IDaMCg5JQDJMHT3YwkI5oKa+hhV6U0nkn9zXvOd9sK9k6jN0kE6Xl+QfI9mcj2kFh+MSxWaz14MZ4OlKm0zD5RfKX5V+TbI6Q2U0iwPSYkpMpkMsZ1QfZ1YyODD0ONxHyLXE21IoSHppkYNH0ZRm0AbMyLZpY95jvYkjcJ0x4DwT3w1i+q8dp6F5kSPtY1KziYDwGHB+NnG0NeW6wBf66LqDhOBN/E4RTjFGSVzBFh+L3ayzXyOeT8Ncwp6+l8V6ZqjNQ+LyqC0M0sxh6Gc4aXypGeSxCGQxLNNiHgGdjTnnvDpV72lP3H+0AAAAASUVORK5CYII=";

  // --- Header con logo ---
  doc.addImage(logoBase64, "PNG", 15, 10, 30, 30);
  doc.setFontSize(18);
  doc.setTextColor(0, 50, 100);
  doc.text("Recibo de Compra", 50, 25);

  // --- Datos del cliente ---
  doc.setFontSize(12);
  doc.setTextColor(0,0,0);
  doc.text("Datos del Cliente:", 20, 50);
  doc.rect(20, 52, 170, 28); // borde sección
  doc.text(`Nombre: ${name}`, 25, 60);
  doc.text(`Dirección: ${address}`, 25, 68);
  doc.text(`Email: ${email}`, 25, 76);
  doc.text(`Método de pago: ${payment}`, 25, 84);

  // --- Tabla de productos ---
  doc.text("Productos:", 20, 100);
  doc.rect(20, 102, 170, 8); // header tabla
  doc.setFillColor(0, 50, 100);
  doc.setTextColor(255,255,255);
  doc.text("Producto", 25, 107);
  doc.text("Cant.", 100, 107);
  doc.text("Precio", 130, 107);
  doc.text("Subtotal", 160, 107);

  doc.setTextColor(0,0,0);
  let y = 115;
  let total = 0;
  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    doc.text(item.name, 25, y);
    doc.text(`${item.quantity}`, 100, y);
    doc.text(`$${item.price.toFixed(2)}`, 130, y);
    doc.text(`$${subtotal.toFixed(2)}`, 160, y);
    total += subtotal;
    y += 8;
  });

  // --- Total final con fondo ---
  doc.setFillColor(0,50,100);
  doc.setTextColor(255,255,255);
  doc.rect(20, y, 170, 10, 'F');
  doc.text(`TOTAL: $${total.toFixed(2)}`, 140, y+7);

  // Descargar PDF
  doc.save("recibo_compra.pdf");

  // Mensaje de confirmación
  alert(`✅ Gracias por tu compra, ${name}!\n📦 Tus productos serán enviados a: ${address}`);

  cart = [];
  renderCart();
  checkoutPanel.classList.add("hidden");
});
