// Producto base
const productDatabase = {
  '7460743300097': { name: 'Sal Alta Pureza', price: 30.00 },
  '7461063094345': {name: 'Agua Cool Heaven 500ml', price: 10.00 },
  '75012345678': { name: 'Coca Cola 600ml', price: 25.00 },
  '75758833648': { name: 'Pepsi 600ml', price: 24.00 },
  '75012489363': { name: 'Sabritas Originales 45g', price: 18.00 },
  '75012345575': { name: 'Leche Lala 1L', price: 22.00 },
  '75012345673': { name: 'Pan Bimbo Blanco Grande', price: 35.00 },
  '75012345373': { name: 'Café Nescafé Clásico 200g', price: 89.99 },
  '75012345657': { name: 'Coca Cola 2L', price: 35.00 },
  '98765432100': { name: 'Detergente Ace 1kg', price: 45.00 },
  '54321678901': { name: 'Shampoo Pantene 400ml', price: 67.89 }
};

let lastScannedCode = null;
let scanCooldown = false;
let countdownInterval = null;

const scannerInput = document.getElementById("scannerInput");
const status = document.getElementById('status');
const productPopup = document.getElementById('productPopup');
const popupOverlay = document.getElementById('popupOverlay');

function showProductPopup(barcode, product) {
  document.getElementById('productName').textContent = product.name;
  document.getElementById('productPrice').textContent = `$${product.price.toFixed(2)}`;
  document.getElementById('productBarcode').textContent = `Código: ${barcode}`;

  popupOverlay.classList.add('show');
  productPopup.classList.add('show');

  let countdown = 2;
  const countdownElement = document.getElementById('countdown');

  countdownInterval = setInterval(() => {
    countdown--;
    countdownElement.textContent = countdown;

    if (countdown <= 0) {
      clearInterval(countdownInterval);
      hideProductPopup();
    }
  }, 1000);
}

function hideProductPopup() {
  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }
  popupOverlay.classList.remove('show');
  productPopup.classList.remove('show');

  lastScannedCode = null;
  scanCooldown = false;
}

function searchProduct(barcode) {
  const cleanBarcode = barcode.replace(/\s+/g, '');

  if (scanCooldown || lastScannedCode === cleanBarcode) return;

  scanCooldown = true;
  lastScannedCode = cleanBarcode;

  setTimeout(() => scanCooldown = false, 1500);

  if (productDatabase[cleanBarcode]) {
    showStatus(`<i class="fa-solid fa-check-circle"></i> ${productDatabase[cleanBarcode].name}`, 'success');
    showProductPopup(cleanBarcode, productDatabase[cleanBarcode]);
    if ('vibrate' in navigator) navigator.vibrate(200);
  } else {
    showStatus('<i class="fa-solid fa-triangle-exclamation"></i> Producto no encontrado', 'error');
  }
}

function showStatus(message, type) {
  status.innerHTML = message;
  status.className = `status ${type}`;
  status.style.display = 'block';

  setTimeout(() => { status.style.display = 'none'; }, 2500);
}

scannerInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const code = scannerInput.value.trim();
    scannerInput.value = "";
    searchProduct(code);
  }
});

window.addEventListener("load", () => scannerInput.focus());
window.addEventListener("click", () => scannerInput.focus());

popupOverlay.addEventListener('click', hideProductPopup);

// Array de anuncios
const ads = [
  { banner: '<i class="fa-solid fa-bullhorn"></i> ¡OFERTA!', text: 'Coca Cola 2L', price: '$35.99' },
  { banner: '<i class="fa-solid fa-fire"></i> HOY SOLO', text: 'Pan Bimbo', price: '$35.00' },
  { banner: '<i class="fa-solid fa-star"></i> ¡OFERTA!', text: 'Zanahoria 2x1', price: '$59.99 LB' },
  { banner: '<i class="fa-solid fa-star"></i> PROMO', text: 'Sabritas 2x1', price: '$18.00' },
  { banner: '<i class="fa-solid fa-star"></i> ¡OFERTA!', text: 'Sandia 2x1', price: '$149.99' }
];

const adsLabel = document.querySelector('.ads-label');
let currentAdIndex = 0;

// Función para mostrar los anuncios
function showAd() {
  const ad = ads[currentAdIndex];
  adsLabel.innerHTML = `
    <div class="ad-item">
      <div class="ad-banner">${ad.banner}</div>
      <div class="ad-text">${ad.text} — <span class="ad-price">${ad.price}</span></div>
    </div>
  `;

  // Avanzar al siguiente anuncio
  currentAdIndex = (currentAdIndex + 1) % ads.length;
}

// Mostrar el primer anuncio al cargar
showAd();

// Cambiar anuncio cada 5 segundos
setInterval(showAd, 5000);

//error cuando no se encuentra el producto
