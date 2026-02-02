const menuData = [
  { id: 1, name: 'Hamburguesa', price: 350 },
  { id: 2, name: 'Papas fritas', price: 200 },
  { id: 3, name: 'Cerveza', price: 180 }
];

const cart = {};

const menuEl = document.getElementById('menu');
const statusEl = document.getElementById('status');

menuData.forEach(item => {
  const div = document.createElement('div');
  div.className = 'item';
  div.innerHTML = `
    <span>${item.name} - $${item.price}</span>
    <button onclick="add(${item.id})">+</button>
  `;
  menuEl.appendChild(div);
});

window.add = (id) => {
  cart[id] = (cart[id] || 0) + 1;
};

document.getElementById('orderBtn').onclick = () => {
  if (Object.keys(cart).length === 0) {
    alert('Agregá algo primero');
    return;
  }

  statusEl.innerText = '⏳ Pedido enviado a cocina...';

  // mock de backend
  setTimeout(() => {
    statusEl.innerText = '✅ Pedido en preparación';
  }, 2000);

  setTimeout(() => {
    statusEl.innerText = '🍽 Pedido listo';
  }, 5000);
};
