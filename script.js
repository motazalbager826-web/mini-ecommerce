// المنتجات
const products = [
    {id:1, name:'ساعة ذكية X1', price:350, image:'assets/product1.jpg', featured:true},
    {id:2, name:'سماعة بلوتوث Aero', price:220, image:'assets/b.jpg', featured:true},
    {id:3, name:'هاتف ذكي Nova', price:1200, image:'assets/b.jpg', featured:true},
    {id:4, name:'كاميرا HD Capture', price:500, image:'assets/b.jpg', featured:false},
    {id:5, name:'لابتوب Gamer Pro', price:2500, image:'assets/product5.jpg', featured:true},
    {id:6, name:'تابلت UltraPad', price:900, image:'assets/product6.jpg', featured:false},
    {id:7, name:'شنطة ذكية SmartBag', price:180, image:'assets/product7.jpg', featured:false},
    {id:8, name:'سوار رياضي FitBand', price:150, image:'assets/product1.jpg', featured:true},
    {id:9, name:'مكبر صوت MiniBoom', price:300, image:'assets/product1.jpg', featured:false},
    {id:10, name:'مصباح LED ذكي Glow', price:120, image:'assets/product1.jpg', featured:false},
  ];
  
  const productsContainer = document.getElementById('products');
  const carouselContainer = document.getElementById('carousel');
  
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  function updateCartCount() {
    document.getElementById('cartCount').innerText = cart.length;
  }
  
  // إضافة منتج للسلة
  function addToCart(id){
    const product = products.find(p => p.id === id);
    const exist = cart.find(item => item.id === id);
    if(exist){
      exist.qty += 1;
    } else {
      cart.push({...product, qty:1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
  }
  
  // عرض المنتجات
  function renderProducts(filter=''){
    productsContainer.innerHTML = '';
    const filtered = products.filter(p => p.name.includes(filter));
    filtered.forEach(p=>{
      const card = document.createElement('div');
      card.className = 'product-card bg-white p-5 rounded-xl shadow flex flex-col items-center';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}" class="mb-3 rounded w-40 h-40 object-cover">
        <h3 class="font-bold mb-1">${p.name}</h3>
        <p class="text-gray-600 mb-3">${p.price} ريال</p>
        <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onclick="addToCart(${p.id})">أضف للسلة</button>
      `;
      productsContainer.appendChild(card);
    });
  }
  
  // عرض Carousel المنتجات المميزة
  function renderCarousel(){
    carouselContainer.innerHTML = '';
    products.filter(p => p.featured).forEach(p=>{
      const card = document.createElement('div');
      card.className = 'min-w-[250px] rounded-xl overflow-hidden shadow flex-shrink-0';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}" class="w-full h-48 object-cover">
        <div class="p-3 bg-white">
          <h3 class="font-bold">${p.name}</h3>
          <p>${p.price} ريال</p>
        </div>
      `;
      carouselContainer.appendChild(card);
    });
  }
  
  // Cart Modal
  const cartModal = document.getElementById('cartModal');
  const cartItems = document.getElementById('cartItems');
  const totalPriceEl = document.getElementById('totalPrice');
  
  document.getElementById('cartBtn').onclick = () => {
    renderCart();
    cartModal.classList.remove('hidden');
  };
  document.getElementById('closeCart').onclick = () => cartModal.classList.add('hidden');
  
  function renderCart(){
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item=>{
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.className = 'flex justify-between items-center bg-gray-100 p-3 rounded';
      div.innerHTML = `
        <span>${item.name} x ${item.qty}</span>
        <span>${item.price * item.qty} ريال</span>
        <button onclick="removeFromCart(${item.id})" class="text-red-500 font-bold">&times;</button>
      `;
      cartItems.appendChild(div);
    });
    totalPriceEl.innerText = total;
  }
  
  function removeFromCart(id){
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
  }
  
  document.getElementById('checkoutBtn').onclick = () => {
    if(cart.length === 0) { alert('السلة فارغة!'); return; }
    alert('تم تأكيد الطلب! شكراً لتسوقك.');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    cartModal.classList.add('hidden');
  }
  
  // Dark Mode
  const darkModeToggle = document.getElementById('darkModeToggle');
  darkModeToggle.onclick = () => {
    document.body.classList.toggle('dark-mode');
    darkModeToggle.innerText = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
  };
  
  // البحث
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', ()=>renderProducts(searchInput.value));
  
  // Initialize
  renderProducts();
  renderCarousel();
  updateCartCount();
  