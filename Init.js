
const header = document.getElementById('site-header');
header.innerHTML = `
<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <a class="navbar-brand" href="index.html">PC Tech Market</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="index.html">Startsida</a></li>
        <li class="nav-item"><a class="nav-link" href="products.html">Produkter</a></li>
        <li class="nav-item"><a class="nav-link" href="contact.html">Kontakt</a></li>
      </ul>
    </div>
  </div>
</nav>
`;


const footer = document.getElementById('site-footer');
footer.innerHTML = `
<div class="container text-center py-3">
  &copy; ${new Date().getFullYear()} PC Tech Market. Alla rättigheter förbehållna.
</div>
`;