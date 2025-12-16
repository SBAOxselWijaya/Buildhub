// Data Produk Anda (Sama seperti sebelumnya, tidak diubah)
const products = [
    { id: 1, name: "Semen Tiga Roda 50 Kg", category: "Bahan Bangunan", price: 75000, stock: 100, modal: 65000, margin: 10000, img: "1.jpg" },
    { id: 2, name: "Semen Holcim 50 Kg", category: "Bahan Bangunan", price: 74000, stock: 80, modal: 64000, margin: 10000, img: "2.jpg" },
    { id: 3, name: "Batu Bata Merah", category: "Bahan Bangunan", price: 800, stock: 10000, modal: 600, margin: 200, img: "3.jpg" },
    { id: 4, name: "Batako Press", category: "Bahan Bangunan", price: 4500, stock: 3000, modal: 3800, margin: 700, img: "4.jpg" },
    { id: 5, name: "Pasir 1 Colt", category: "Agregat", price: 1250000, stock: 20, modal: 1100000, margin: 150000, img: "5.jpg" },
    { id: 6, name: "Besi Beton Ø10mm (12m)", category: "Besi & Baja", price: 78000, stock: 200, modal: 70000, margin: 8000, img: "6.jpg" },
    { id: 7, name: "Baja Ringan 0.75mm", category: "Besi & Baja", price: 120000, stock: 250, modal: 105000, margin: 15000, img: "7.jpg" },
    { id: 8, name: "Triplek 9mm (4x8)", category: "Kayu & Papan", price: 115000, stock: 100, modal: 98000, margin: 17000, img: "8.jpg" },
    { id: 9, name: "Papan Gypsum 9mm (1,2x2,4m)", category: "Kayu & Papan", price: 65000, stock: 120, modal: 55000, margin: 10000, img: "9.jpg" },
    { id: 10, name: "Cat Tembok Dulux 5kg", category: "Cat & Pelapis", price: 160000, stock: 60, modal: 140000, margin: 20000, img: "10.jpg" },
    { id: 11, name: "Cat Besi & Kayu Nippon 1L", category: "Cat & Pelapis", price: 75000, stock: 90, modal: 62000, margin: 13000, img: "11.jpg" },
    { id: 12, name: "Pipa PVC 3\" Panjang 4m", category: "Pipa & Fitting", price: 95000, stock: 120, modal: 80000, margin: 15000, img: "12.jpg" },
    { id: 13, name: "Kran Air PVC", category: "Pipa & Fitting", price: 35000, stock: 150, modal: 28000, margin: 7000, img: "13.jpg" },
    { id: 14, name: "Paku 2” (1kg)", category: "Perlengkapan", price: 28000, stock: 80, modal: 22000, margin: 6000, img: "14.jpg" },
    { id: 15, name: "Paku 3” (1kg)", category: "Perlengkapan", price: 30000, stock: 100, modal: 24000, margin: 6000, img: "15.jpg" },
    { id: 16, name: "Engsel Pintu 4”", category: "Perlengkapan", price: 22000, stock: 200, modal: 16000, margin: 6000, img: "16.jpg" },
    { id: 17, name: "Kunci Pintu Dekson", category: "Perlengkapan", price: 175000, stock: 50, modal: 150000, margin: 25000, img: "17.jpg" },
    { id: 18, name: "Genteng Metal", category: "Atap", price: 23000, stock: 2000, modal: 18000, margin: 5000, img: "18.jpg" },
    { id: 19, name: "Asbes Gelombang 180x80cm", category: "Atap", price: 75000, stock: 300, modal: 65000, margin: 10000, img: "19.jpg" },
    { id: 20, name: "Keramik 40x40 (per dus)", category: "Lantai & Dinding", price: 125000, stock: 100, modal: 110000, margin: 15000, img: "20.jpg" },
    { id: 21, name: "Keramik 60x60 (per dus)", category: "Lantai & Dinding", price: 180000, stock: 80, modal: 160000, margin: 20000, img: "21.jpg" },
    { id: 22, name: "Palu Tukang", category: "Alat Tukang", price: 55000, stock: 120, modal: 45000, margin: 10000, img: "22.jpg" },
    { id: 23, name: "Tang Kombinasi", category: "Alat Tukang", price: 65000, stock: 90, modal: 52000, margin: 13000, img: "23.jpg" },
    { id: 24, name: "Obeng Set (Plus & Minus)", category: "Alat Tukang", price: 75000, stock: 100, modal: 60000, margin: 15000, img: "24.jpg" },
    { id: 25, name: "Gergaji Kayu", category: "Alat Tukang", price: 85000, stock: 70, modal: 68000, margin: 17000, img: "25.jpg" },
    { id: 26, name: "Meteran Gulung 5m", category: "Alat Tukang", price: 45000, stock: 150, modal: 35000, margin: 10000, img: "26.jpg" },
    { id: 27, name: "Waterpass 40cm", category: "Alat Tukang", price: 95000, stock: 60, modal: 78000, margin: 17000, img: "27.jpg" },
    { id: 28, name: "Sekop Besi", category: "Alat Tukang", price: 110000, stock: 80, modal: 92000, margin: 18000, img: "28.jpg" },
    { id: 29, name: "Cangkul Baja", category: "Alat Tukang", price: 120000, stock: 50, modal: 100000, margin: 20000, img: "29.jpg" },
    { id: 30, name: "Gerinda Tangan 4”", category: "Alat Listrik", price: 450000, stock: 30, modal: 400000, margin: 50000, img: "30.jpg" }
];

// Nomor WhatsApp tujuan Checkout (tanpa + atau spasi)
const WHATSAPP_NUMBER = '6281219888790'; 

const productList = document.getElementById('product-list');
const cart = []; 

const cartCountElement = document.getElementById('cart-count');
const cartItemsListElement = document.getElementById('cart-items-list');
const cartTotalElement = document.getElementById('cart-total');
const emptyCartMessage = document.getElementById('empty-cart-message');
const checkoutButton = document.getElementById('checkout-wa-button'); // Ambil tombol Checkout


const formatRupiah = (number) => {
    if (typeof Intl !== 'undefined' && Intl.NumberFormat) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0
        }).format(number);
    }
    return `Rp ${number.toLocaleString('id-ID')}`;
};

// --- FUNGSI BARU: GENERATE WA LINK ---
function generateWhatsAppLink(totalHarga) {
    if (cart.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}?text=Halo,%20saya%20ingin%20bertanya%20mengenai%20produk%20bahan%20bangunan.`;

    let text = `*FORMULIR PEMESANAN BUILDHUB*\n\n`;
    text += `Halo, saya ingin melakukan pemesanan berikut:\n\n`;
    
    let itemsList = '';
    cart.forEach((item, index) => {
        itemsList += `${index + 1}. ${item.name} (${item.quantity} unit) - ${formatRupiah(item.price * item.quantity)}\n`;
    });

    text += itemsList;
    text += `\n------------------------------------\n`;
    text += `*TOTAL HARGA:* ${formatRupiah(totalHarga)}\n`;
    text += `------------------------------------\n\n`;
    text += `Mohon konfirmasi ketersediaan barang dan biaya pengirimannya.\n\nTerima kasih.`;

    // Mengganti spasi, baris baru, dan karakter khusus agar sesuai dengan format URL
    const encodedText = encodeURIComponent(text);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
}

// --- FUNGSI KERANJANG UTAMA ---

function updateCart() {
    if (!cartCountElement) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    cartItemsListElement.innerHTML = '';
    let totalHarga = 0;

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        checkoutButton.classList.add('disabled');
        checkoutButton.removeAttribute('href');
    } else {
        emptyCartMessage.style.display = 'none';
        checkoutButton.classList.remove('disabled');

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalHarga += itemTotal;

            const listItem = document.createElement('li');
            listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
            listItem.innerHTML = `
                ${item.name} <span class="badge bg-primary rounded-pill me-2">${item.quantity}</span>
                <span class="text-success">${formatRupiah(itemTotal)}</span>
            `;
            cartItemsListElement.appendChild(listItem);
        });
        
        // PENTING: Update link checkout setelah total harga dihitung
        checkoutButton.setAttribute('href', generateWhatsAppLink(totalHarga));
    }

    cartTotalElement.textContent = formatRupiah(totalHarga);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
             alert(`Maksimum stok ${product.name} adalah ${product.stock} unit.`);
             return;
        }
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    console.log(`${product.name} berhasil ditambahkan ke keranjang!`); 
}

// --- FUNGSI RENDER PRODUK ---

function renderProducts(productArray) {
    if (!productList) return;
    
    productList.innerHTML = ''; 
    
    productArray.forEach(product => {
        const outOfStock = product.stock === 0;
        const buttonClass = outOfStock ? 'btn-danger' : 'btn-success add-to-cart-btn';
        const buttonText = outOfStock ? 'HABIS' : '<i class="bi bi-cart-plus-fill"></i> TAMBAH KE KERANJANG';
        
        const productCardHTML = `
            <div class="col">
                <div class="card h-100 product-card ${outOfStock ? 'bg-light text-muted' : ''}">
                    <img src="./img/${product.img}" class="card-img-top product-img-top" alt="${product.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name} ${outOfStock ? '(HABIS)' : ''}</h5>
                        <p class="card-text text-muted">${product.category} | Stok: ${product.stock}</p>
                        <p class="price-tag mt-auto">${formatRupiah(product.price)}</p>
                        
                        <button class="btn ${buttonClass} mt-2" data-product-id="${product.id}" ${outOfStock ? 'disabled' : ''}>
                            ${buttonText}
                        </button>
                    </div>
                </div>
            </div>
        `;
        productList.insertAdjacentHTML('beforeend', productCardHTML);
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = parseInt(event.currentTarget.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });
}

// Panggil fungsi render dan inisialisasi keranjang
if (productList) {
    renderProducts(products);
    updateCart(); 
}