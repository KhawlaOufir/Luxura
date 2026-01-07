var products = [
    { id: 1, name: 'Montre Elegante', price: 299, category: 'accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', rating: 4.5 },
    { id: 2, name: 'Sac a Main Luxe', price: 450, category: 'accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', rating: 5 },
    { id: 3, name: 'Chaussures Sport', price: 120, category: 'shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', rating: 4 },
    { id: 4, name: 'Veste en Cuir', price: 380, category: 'clothing', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', rating: 4.5 },
    { id: 5, name: 'Lunettes de Soleil', price: 180, category: 'accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', rating: 4.5 },
    { id: 6, name: 'Portefeuille Premium', price: 95, category: 'accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400', rating: 4 }
];

var categories = [
    { id: 'all', name: 'Tout' },
    { id: 'clothing', name: 'Vetements' },
    { id: 'accessories', name: 'Accessoires' },
    { id: 'shoes', name: 'Chaussures' }
];

var cart = [];
var selectedCategory = 'all';

function renderCategories() {
    var container = document.getElementById('categoriesContainer');
    var html = '';
    
    for (var i = 0; i < categories.length; i++) {
        var cat = categories[i];
        var activeClass = selectedCategory === cat.id ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100';
        html += '<button onclick="filterByCategory(\'' + cat.id + '\')" class="px-6 py-2 rounded-full whitespace-nowrap transition ' + activeClass + '">' + cat.name + '</button>';
    }
    
    container.innerHTML = html;
}

function generateStars(rating) {
    var stars = '';
    for (var i = 0; i < 5; i++) {
        if (i < Math.floor(rating)) {
            stars += '<svg class="w-4 h-4 text-yellow-400 fill-current inline-block" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>';
        } else {
            stars += '<svg class="w-4 h-4 text-gray-300 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.905c.969 0 1.371 1.24.588 1.81l-3.97 2.88a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.97-2.88a1 1 0 00-1.176 0l-3.97 2.88c-.784.57-1.838-.196-1.539-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.97-2.88c-.783-.57-.38-1.81.588-1.81h4.905a1 1 0 00.95-.69l1.519-4.674z"></path></svg>';
        }
    }
    return stars;
}

function renderProducts() {
    var container = document.getElementById('productsGrid');
    var html = '';
    
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        if (selectedCategory !== 'all' && product.category !== selectedCategory) continue;

        html += '<div class="product-card bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer">';
        html += '<img src="' + product.image + '" alt="' + product.name + '" class="product-image w-full aspect-[4/3] object-cover"/>';
        html += '<div class="p-4">';
        html += '<h4 class="font-semibold mb-2">' + product.name + '</h4>';
        html += '<div class="flex mb-2">' + generateStars(product.rating) + '</div>';
        html += '<p class="text-purple-600 font-bold mb-2">' + product.price + ' DH</p>';
        html += '<button onclick="addToCart(' + product.id + ')" class="w-full bg-purple-600 text-white py-2 rounded-full hover:bg-purple-700 transition">Ajouter au panier</button>';
        html += '</div></div>';
    }
    
    container.innerHTML = html;
}

function filterByCategory(catId) {
    selectedCategory = catId;
    renderCategories();
    renderProducts();
}

function addToCart(productId) {
    var product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
}

function updateCart() {
    var cartItemsContainer = document.getElementById('cartItems');
    var cartCount = document.getElementById('cartCount');
    var cartTotal = document.getElementById('cartTotal');
    var cartBadge = document.getElementById('cartBadge');

    cartItemsContainer.innerHTML = '';
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price;
        cartItemsContainer.innerHTML += '<div class="flex justify-between">' + item.name + '<span>' + item.price + ' DH</span></div>';
    }

    cartCount.innerText = cart.length;
    cartTotal.innerText = total;
    cartBadge.innerText = cart.length;
    cartBadge.classList.toggle('hidden', cart.length === 0);

    document.getElementById('cartSummary').classList.toggle('hidden', cart.length === 0);
}

document.getElementById('menuToggle').addEventListener('click', function(){
    document.getElementById('mobileMenu').classList.toggle('hidden');
});

renderCategories();
renderProducts();
