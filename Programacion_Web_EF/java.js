document.addEventListener('DOMContentLoaded', () => {
    const carrusel = document.getElementById('carrusel');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');

    const misProductos = [
        { marca: "APPLE", nombre: "Rojo y fresco", precio: "1", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" },
        { marca: "MARCA", nombre: "Nombre del producto", precio: "10.99", imagen: "image.png" }
    ];

    let contenido = "";
    misProductos.forEach(p => {
        contenido += `
            <div class="tarjeta-producto">
                <img src="${p.imagen}" class="imagen-producto" onerror="this.src='https://via.placeholder.com/150'">
                <div class="info-producto">
                    <span class="marca-texto">${p.marca}</span>
                    <p class="nombre-texto">${p.nombre}</p>
                    <p class="precio-texto">$${p.precio}</p>
                </div>
            </div>
        `;
    });

    carrusel.innerHTML = contenido;

    btnNext.onclick = () => carrusel.scrollLeft += 200;
    btnPrev.onclick = () => carrusel.scrollLeft -= 200;
});