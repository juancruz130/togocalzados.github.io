const products = [
  {
    id: 1,
    name: "Lacoste Green",
    category: "DEPORTIVAS",
    description: "Zapatillas deportivas con amortiguación superior",
    price: 89.99,
    image: "/img/lacoste green.png",
    sizes: [38, 39, 40, 41, 42, 43]
  },
  {
    id: 2,
    name: "Nike Travis Scott",
    category: "DEPORTIVAS",
    description: "Comodidad extrema para running",
    price: 129.99,
    image: "/img/nike scott.jpeg",
    sizes: [37, 38, 39, 40, 41, 42]
  },
  {
    id: 3,
    name: "New Balance White",
    category: "CASUALES",
    description: "Estilo urbano atemporal",
    price: 49.00,
    image: "/img/newbalance white.jpeg",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 4,
    name: "New Balance Black",
    category: "DEPORTIVAS",
    description: "Comodidad y estilo retro combinados",
    price: 99.99,
    image: "/img/newbalance black.jpeg",
    sizes: [37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 5,
    name: "DC Black",
    category: "CASUALES",
    description: "Diseño retro con tecnología moderna",
    price: 49.00,
    image: "/img/dc black.jpeg",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 6,
    name: "Addidas Campus Red",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49.00,
    image: "/img/addidas campus red.jpeg",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 7,
    name: "Nike Jordan Mid One Brown",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49.00,
    image: "/img/jordan brown.jpeg",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 8,
    name: "Addidas Buzzenits",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49000,
    image: "/img/adidas buzzenits.png",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 9,
    name: "Addidas Samba Ceniza",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49000,
    image: "/img/addidas samba ceniza.png",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 10,
    name: "Addidas Campus Verde Militar",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49000,
    image: "/img/addidas campus verde militar.png",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 11,
    name: "Addidas Campus Verde Militar",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49000,
    image: "/img/addidas campus verde militar.png",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: 12,
    name: "Addidas Samba Animal Print",
    category: "CASUALES",
    description: "Clásico de skate versátil",
    price: 49000,
    image: "/img/addidas samba animal print.png",
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  
];

let cart = [];

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  let sizesHTML = '';
  product.sizes.forEach(size => {
    sizesHTML += `<button class="size-btn" data-size="${size}" onclick="selectSize(this, ${product.id})">${size}</button>`;
  });

  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600'">
    </div>
    <div class="product-info">
      <div class="product-category">${product.category}</div>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-description">${product.description}</p>
      <div>
        <div class="size-label">Talla:</div>
        <div class="sizes-container" id="sizes-${product.id}">
          ${sizesHTML}
        </div>
      </div>
      <div class="product-footer">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <button class="add-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
          <span>+</span>
          <span>Agregar</span>
        </button>
      </div>
    </div>
  `;

  return card;
}

function selectSize(button, productId) {
  const container = document.getElementById(`sizes-${productId}`);
  const allButtons = container.querySelectorAll('.size-btn');
  allButtons.forEach(btn => btn.classList.remove('selected'));
  button.classList.add('selected');
}

function addToCart(productId, productName, price) {
  const container = document.getElementById(`sizes-${productId}`);
  const selectedSize = container.querySelector('.size-btn.selected');

  if (!selectedSize) {
    alert('Por favor, selecciona una talla');
    return;
  }

  const size = selectedSize.dataset.size;
  cart.push({
    id: productId,
    name: productName,
    price: price,
    size: size
  });

  const message = `Hola, quisiera agregar al carrito: ${productName} (Talla ${size}) - $${price.toFixed(2)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}

function renderProducts() {
  const container = document.getElementById('products-container');
  container.innerHTML = '';

  products.forEach(product => {
    container.appendChild(createProductCard(product));
  });
}

document.addEventListener('DOMContentLoaded', renderProducts);
