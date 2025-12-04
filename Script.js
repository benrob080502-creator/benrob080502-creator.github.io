
const PRODUCTS = [
    {id: 1, name: "Intel i7 Processor", brand: "Intel", category: "Processor", price: 3290, image: "images/intel_i7.jpg", specs: {cores: 8, threads: 16, frequency: "3.8GHz"}},
    {id: 2, name: "AMD Ryzen 5", brand: "AMD", category: "Processor", price: 2290, image: "images/amd_ryzen5.jpg", specs: {cores: 6, threads: 12, frequency: "3.6GHz"}},
    {id: 3, name: "NVIDIA GeForce RTX 4070", brand: "NVIDIA", category: "Grafikkort", price: 7490, image: "images/rtx4070.jpg", specs: {memory: "12GB", clock: "1.8GHz"}},
    {id: 4, name: "Corsair Vengeance 16GB RAM", brand: "Corsair", category: "RAM", price: 1290, image: "images/corsair_ram.jpg", specs: {size: "16GB", type: "DDR4", speed: "3200MHz"}},
    {id: 5, name: "Samsung 1TB SSD", brand: "Samsung", category: "Lagring", price: 1390, image: "images/samsung_ssd.jpg", specs: {capacity: "1TB", type: "SSD", interface: "NVMe"}},
    {id: 6, name: "Seagate 2TB HDD", brand: "Seagate", category: "Lagring", price: 790, image: "images/seagate_hdd.jpg", specs: {capacity: "2TB", type: "HDD", interface: "SATA"}},
    {id: 7, name: "ASUS ROG Strix B550", brand: "ASUS", category: "Moderkort", price: 1990, image: "images/asus_mobo.jpg", specs: {chipset: "B550", socket: "AM4"}},
    {id: 8, name: "MSI B450 Gaming Plus", brand: "MSI", category: "Moderkort", price: 1590, image: "images/msi_mobo.jpg", specs: {chipset: "B450", socket: "AM4"}},
    {id: 9, name: "Cooler Master Chassi MasterBox", brand: "Cooler Master", category: "Chassi", price: 990, image: "images/cm_chassi.jpg", specs: {type: "Mid Tower", color: "Svart"}},
    {id: 10, name: "NZXT H510 Chassi", brand: "NZXT", category: "Chassi", price: 1190, image: "images/nzxt_h510.jpg", specs: {type: "Mid Tower", color: "Vit"}}
];


const popularContainer = document.getElementById('popular-products');
if(popularContainer){
    PRODUCTS.slice(0, 3).forEach(p => {
        const card = document.createElement('div');
        card.className = 'col-md-4';
        card.innerHTML = `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}">
                <h5>${p.name}</h5>
                <p class="price">${p.price} kr</p>
                <a href="product.html#${p.id}" class="btn btn-primary btn-sm">Se produkt</a>
            </div>
        `;
        popularContainer.appendChild(card);
    });
}


const productList = document.getElementById('product-list');
const brandFilter = document.getElementById('filter-brand');
const categoryFilter = document.getElementById('filter-category');
const searchInput = document.getElementById('search');

if(brandFilter && categoryFilter){
    const brands = [...new Set(PRODUCTS.map(p => p.brand))];
    brands.forEach(b => {
        const option = document.createElement('option');
        option.value = b;
        option.textContent = b;
        brandFilter.appendChild(option);
    });
    const categories = [...new Set(PRODUCTS.map(p => p.category))];
    categories.forEach(c => {
        const option = document.createElement('option');
        option.value = c;
        option.textContent = c;
        categoryFilter.appendChild(option);
    });
}

function renderProducts(filterBrand = '', filterCategory = '', search = ''){
    if(!productList) return;
    productList.innerHTML = '';
    let filtered = PRODUCTS.filter(p => {
        return (!filterBrand || p.brand === filterBrand) &&
               (!filterCategory || p.category === filterCategory) &&
               (!search || p.name.toLowerCase().includes(search.toLowerCase()));
    });
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'col-md-4';
        card.innerHTML = `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}">
                <h5>${p.name}</h5>
                <p class="price">${p.price} kr</p>
                <a href="product.html#${p.id}" class="btn btn-primary btn-sm">Se produkt</a>
                <input type="checkbox" class="compare-checkbox mt-2" data-id="${p.id}"> Jämför
            </div>
        `;
        productList.appendChild(card);
    });
}

renderProducts();

if(brandFilter) brandFilter.addEventListener('change', e => renderProducts(e.target.value, categoryFilter.value, searchInput.value));
if(categoryFilter) categoryFilter.addEventListener('change', e => renderProducts(brandFilter.value, e.target.value, searchInput.value));
if(searchInput) searchInput.addEventListener('input', e => renderProducts(brandFilter.value, categoryFilter.value, e.target.value));

const clearFilters = document.getElementById('clear-filters');
if(clearFilters) clearFilters.addEventListener('click', () => {
    brandFilter.value = '';
    categoryFilter.value = '';
    searchInput.value = '';
    renderProducts();
});


const productPage = document.getElementById('product-page');
if(productPage){
    const id = parseInt(window.location.hash.replace('#','')) || 1;
    const p = PRODUCTS.find(x => x.id === id);
    if(p){
        productPage.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <img src="${p.image}" alt="${p.name}" class="img-fluid">
                </div>
                <div class="col-md-6">
                    <h2>${p.name}</h2>
                    <p class="price">${p.price} kr</p>
                    <ul>
                        ${Object.entries(p.specs).map(([k,v]) => `<li>${k}: ${v}</li>`).join('')}
                    </ul>
                    <button class="btn btn-primary" onclick="editPrice(${p.id})">Redigera pris</button>
                </div>
            </div>
        `;
    }
}

function editPrice(id){
    const newPrice = prompt('Ange nytt pris i kr');
    if(newPrice){
        const prod = PRODUCTS.find(p => p.id === id);
        prod.price = parseInt(newPrice);
        alert('Pris uppdaterat!');
        window.location.reload();
    }
}


const contactForm = document.getElementById('contact-form');
if(contactForm){
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        document.getElementById('form-success').style.display = 'block';
        contactForm.reset();
    });
}
