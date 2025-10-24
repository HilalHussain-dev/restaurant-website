
  let cart = [];
  
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      let name = this.getAttribute('data-name');
      let price = parseInt(this.getAttribute('data-price'));

      cart.push({ name, price });

      document.getElementById('cart-count').textContent = cart.length;

      updateCartDisplay();
    });
  });

  function updateCartDisplay() {
  let cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    let li = document.createElement('li');
    li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');

    li.innerHTML = `
      ${item.name} <span>Rs. ${item.price}</span>
      <button class="btn btn-sm btn-danger remove-item" data-index="${index}">✖</button>
    `;

    cartItems.appendChild(li);
  });

  document.getElementById('total-price').textContent = `Rs. ${total}`;

  // Reattach remove buttons after refresh
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', function() {
      let index = this.getAttribute('data-index');
      cart.splice(index, 1); // remove item from cart
      document.getElementById('cart-count').textContent = cart.length;
      updateCartDisplay();
    });
  });
}

