// main.js
document.addEventListener('DOMContentLoaded', () => {
  const category = document.body.getAttribute('data-category'); // e.g. pendant
  const productsContainer = document.getElementById('products');

  if(productsContainer){
    const filtered = category ? PRODUCTS.filter(p => p.category === category) : PRODUCTS;
    if(filtered.length === 0){
      productsContainer.innerHTML = '<p>No products found.</p>';
      return;
    }
    productsContainer.innerHTML = filtered.map(p => `
      <article class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <div class="price">₹ ${p.price}</div>
      </article>
    `).join('');
  }
});
