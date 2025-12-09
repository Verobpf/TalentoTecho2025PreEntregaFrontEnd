
let cart = JSON.parse(localStorage.getItem('productos')) || [];
let totalPrice = JSON.parse(localStorage.getItem('total')) || 0;

const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    const button = card.querySelector('button');
    const titleProduct = card.querySelector('h4').textContent;
    const priceProduct = parseFloat(card.querySelector('p:last-child span').textContent.slice(1));
    const imgProduct = card.querySelector('img').getAttribute("src");


    button?.addEventListener('click', (event) => {
        event.preventDefault();

        const exist = cart.find(item => item.title === titleProduct);

        if (exist) {
            exist.count++;
        } else {
            cart.push({
                title: titleProduct,
                price: priceProduct,
                img: imgProduct,
                count: 1
            });
        }

        totalPrice = calcularTotal();
        guardarCarrito();

        document.querySelector('.count').textContent = cart.length;
    });
});
function guardarCarrito() {
    localStorage.setItem('productos', JSON.stringify(cart));
    localStorage.setItem('total', JSON.stringify(totalPrice));
}

function calcularTotal() {
    return cart.reduce((acc, item) => acc + item.price * item.count, 0);
}


function handleCart() {
    cart = JSON.parse(localStorage.getItem('productos')) || [];
    totalPrice = parseFloat(localStorage.getItem('total')) || 0;

    const carritoProduct = document.getElementById('carrito-contenido');
if(!carritoProduct) return;

    if (cart.length === 0) {
        carritoProduct.innerHTML = '<div class="carrito-vacio">El carrito está vacío</div>';
        return;
    }

    const isInsidePages = window.location.pathname.includes('/pages/');

    const tabla = document.createElement('table');
    tabla.classList.add('name-class-tabla');

tabla.innerHTML = `
        <thead>
            <tr>
                <th>Nombre del Producto</th>
                <th>Imagen</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody>
            ${cart.map((producto, index) => {
                const rutaimagen = isInsidePages
                    ? producto.img.replace("./","../")
                    : producto.img;

                return `
                    <tr>
                        <td>${producto.title}</td>
                        <td><img src="${rutaimagen}" class="img-carrito"></td>
                        <td>$${producto.price}</td>
                        <td>${producto.count}</td>
                        <td>
                            <button class="sumar" data-index="${index}">+</button>
                            <button class="restar" data-index="${index}">-</button>
                            <button class="eliminar" data-index="${index}">Eliminar</button>
                        </td>
                    </tr>
            `
            }).join('')}
        </tbody>
        <tfoot>
            <tr>
                <td colspan="3">Precio final:</td>
                <td><strong>$${totalPrice}</strong></td>
            </tr>
        </tfoot>
`;


    carritoProduct.innerHTML = '';
    carritoProduct.appendChild(tabla);

    activarBotones();
}

function activarBotones() {

    document.querySelectorAll('.sumar').forEach(btn => {
        btn.addEventListener('click', () => {
            const i = btn.dataset.index;
            cart[i].count++;
            totalPrice = calcularTotal();
            guardarCarrito();
            handleCart();
        });
    });

    document.querySelectorAll('.restar').forEach(btn => {
        btn.addEventListener('click', () => {
            const i = btn.dataset.index;

            if (cart[i].count > 1) {
                cart[i].count--;
            } else {
                cart.splice(i, 1);
            }

            totalPrice = calcularTotal();
            guardarCarrito();
            handleCart();
        });
    });

    document.querySelectorAll('.eliminar').forEach(btn => {
        btn.addEventListener('click', () => {
            const i = btn.dataset.index;
            cart.splice(i, 1);
            totalPrice = calcularTotal();
            guardarCarrito();
            handleCart();
        });
    });
}
function limpiarCarrito() {
    if(confirm('¿Estas seguro de vaciar el carrito?')) {
        
        cart = [];
        totalPrice = 0;

        localStorage.removeItem('productos');
        localStorage.removeItem('total');
        
        document.querySelector('.count').textContent = 0;
        handleCart();

    }

}


document.addEventListener("DOMContentLoaded", () => {
    handleCart();
    
    const finalizarBtn = document.getElementById("finalizar-compra");

    if (finalizarBtn) {
        finalizarBtn.addEventListener("click", () => {

            const cart = JSON.parse(localStorage.getItem("productos")) || [];

            if (cart.length === 0) {
                alert("Tu carrito está vacío.");
                return;
            }


            if (!confirm("¿Confirmás la compra?")) return;


            const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);
            localStorage.setItem("ultimoTotal", total);


            localStorage.removeItem("productos");
            localStorage.removeItem("total");


            window.location.href = "./compra-finalizada.html";
        });
    }

});