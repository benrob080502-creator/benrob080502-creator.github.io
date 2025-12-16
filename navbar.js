const header = document.getElementById("site-header");
header.innerHTML = `
<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">

        <a class="navbar-brand" href="index.html">
            PC Tech Market
        </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarMenu">
            <ul class="navbar-nav ms-auto">

                <li class="nav-item">
                    <a class="nav-link" href="index.html">Start</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="product.html">Produkt</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="Kontakt.html">Kontakt</a>
                </li>

            </ul>
        </div>
    </div>
</nav>
`;
