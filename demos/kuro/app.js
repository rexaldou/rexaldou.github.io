const products = {
  gayo: { id: 'gayo', name: 'Gayo Highland Lot 04', size: '250 g · whole bean', price: 125000, image: 'assets/gayo-coffee.jpg', category: 'coffee' },
  velvet: { id: 'velvet', name: 'Velvet Espresso Blend', size: '250 g · whole bean', price: 110000, image: 'assets/espresso.jpg', category: 'coffee' },
  flores: { id: 'flores', name: 'Bajawa Lot 08', size: '200 g · whole bean', price: 140000, image: 'assets/flores-coffee.jpg', category: 'coffee' },
  dripper: { id: 'dripper', name: 'Kuro Ceramic Dripper', size: 'Size 02 · charcoal', price: 195000, image: 'assets/dripper.jpg', category: 'gear' }
};
const cart = new Map();
const rupiah = value => `Rp ${value.toLocaleString('id-ID')}`;
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const countEl = $('#cartCount');
const drawerCount = $('#drawerCount');
const linesEl = $('#cartLines');
const drawer = $('#cartDrawer');
const backdrop = $('#drawerBackdrop');
let toastTimer;

function announce(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function renderCart() {
  const items = [...cart.values()];
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  countEl.textContent = count;
  drawerCount.textContent = `(${count})`;
  $('#cartTotal').textContent = rupiah(total);
  if (!items.length) {
    linesEl.innerHTML = '<div class="cart-empty"><span>☕</span><p>Your bag is waiting for a roast.</p><a href="#shop" class="text-link" id="browseCoffee">Explore coffee ↘</a></div>';
    $('#browseCoffee').addEventListener('click', closeCart);
    return;
  }
  linesEl.innerHTML = items.map(item => `
    <article class="cart-row">
      <img src="${item.image}" alt="">
      <div><h3>${item.name}</h3><small>${rupiah(item.price)} · ${item.size}</small><div class="qty"><button type="button" data-qty="-1" data-id="${item.id}" aria-label="Remove one ${item.name}">−</button><span>${item.qty}</span><button type="button" data-qty="1" data-id="${item.id}" aria-label="Add one ${item.name}">＋</button></div></div>
      <button type="button" class="remove-item" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
    </article>`).join('');
}

function openCart() {
  drawer.classList.add('open');
  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add('open'));
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
  $('#closeCart').focus();
}
function closeCart() {
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
  setTimeout(() => { if (!drawer.classList.contains('open')) backdrop.hidden = true; }, 280);
}

function addToCart(id) {
  const product = products[id];
  const existing = cart.get(id);
  cart.set(id, { ...product, qty: (existing?.qty || 0) + 1 });
  renderCart();
  announce(`${product.name} added to your bag`);
}

$('#openCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });
$$('[data-add]').forEach(button => button.addEventListener('click', () => addToCart(button.dataset.add)));
linesEl.addEventListener('click', event => {
  const quantityButton = event.target.closest('[data-qty]');
  const removeButton = event.target.closest('[data-remove]');
  if (quantityButton) {
    const item = cart.get(quantityButton.dataset.id);
    if (item) item.qty += Number(quantityButton.dataset.qty);
    if (item?.qty <= 0) cart.delete(quantityButton.dataset.id);
    renderCart();
  } else if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    renderCart();
  }
});

$('#checkoutButton').addEventListener('click', () => {
  if (!cart.size) {
    announce('Add a roast to your bag first.');
    return;
  }
  announce('Demo checkout ready — no order has been placed.');
});

let activeFilter = 'all';
function filterProducts() {
  const query = $('#searchInput').value.trim().toLowerCase();
  let visible = 0;
  $$('.product-card').forEach(card => {
    const matches = (activeFilter === 'all' || card.dataset.category === activeFilter) && card.dataset.search.includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  $('#noResults').hidden = visible > 0;
}
$('#filterList').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  $$('.filter').forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  filterProducts();
});
$('#searchInput').addEventListener('input', filterProducts);

$('#menuToggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const open = $('#mainNav').classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
$$('#mainNav a').forEach(link => link.addEventListener('click', () => {
  $('#mainNav').classList.remove('open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  $('#menuToggle').setAttribute('aria-label', 'Open menu');
}));

$('#newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  $('#newsletterMessage').textContent = 'Demo signup complete — no email was saved. ☕';
  $('#emailInput').value = '';
  announce('Demo signup complete — no email was saved.');
});

renderCart();
