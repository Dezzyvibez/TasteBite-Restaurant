/* =========================================
     JAVASCRIPT
========================================= */

    /* =========================================
       VARIABLES
    ========================================= */

    const whatsappNumber = "2347031817171";

    let cart = [];



    /* =========================================
       MOBILE NAVIGATION
    ========================================= */

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");


    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    document.querySelectorAll(".nav-links a")
        .forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

            });

        });



    /* =========================================
       HEADER SCROLL
    ========================================= */

    const header =
        document.getElementById("header");


    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });



    /* =========================================
       MENU FILTER
    ========================================= */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const menuItems =
        document.querySelectorAll(".menu-item");


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category =
                button.dataset.category;


            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            menuItems.forEach(item => {

                const itemCategory =
                    item.dataset.category;


                if (
                    category === "all" ||
                    category === itemCategory
                ) {

                    item.style.display = "flex";

                    setTimeout(() => {

                        item.style.opacity = "1";

                    }, 50);

                } else {

                    item.style.display = "none";

                }

            });

        });

    });



    /* =========================================
       ADD TO CART
    ========================================= */

    function addToCart(name, price) {

        const existingItem =
            cart.find(item => item.name === name);


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({

                name: name,
                price: price,
                quantity: 1

            });

        }


        updateCart();

        openCart();


        // Small confirmation
        showNotification(
            `${name} added to your order`
        );

    }



    /* =========================================
       UPDATE CART
    ========================================= */

    function updateCart() {

        const cartItems =
            document.getElementById("cartItems");

        const cartCount =
            document.getElementById("cartCount");

        const cartTotal =
            document.getElementById("cartTotal");


        cartItems.innerHTML = "";


        if (cart.length === 0) {

            cartItems.innerHTML = `

                <div class="cart-empty">

                    <div style="font-size:40px;">
                        🛒
                    </div>

                    <h3>
                        Your cart is empty
                    </h3>

                    <p>
                        Add something delicious from the menu.
                    </p>

                </div>

            `;

        }


        let total = 0;

        let itemCount = 0;


        cart.forEach((item, index) => {

            total +=
                item.price * item.quantity;

            itemCount +=
                item.quantity;


            const cartItem =
                document.createElement("div");


            cartItem.className =
                "cart-item";


            cartItem.innerHTML = `

                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <small>
                        ₦${formatNumber(item.price)}
                    </small>


                    <div class="quantity">

                        <button
                            onclick="changeQuantity(${index}, -1)">
                            −
                        </button>

                        <strong>
                            ${item.quantity}
                        </strong>

                        <button
                            onclick="changeQuantity(${index}, 1)">
                            +
                        </button>

                        <button
                            class="remove-item"
                            onclick="removeFromCart(${index})">
                            Remove
                        </button>

                    </div>

                </div>

            `;


            cartItems.appendChild(cartItem);

        });


        cartCount.textContent =
            itemCount;


        cartTotal.textContent =
            `₦${formatNumber(total)}`;

    }



    /* =========================================
       CHANGE QUANTITY
    ========================================= */

    function changeQuantity(index, change) {

        cart[index].quantity += change;


        if (cart[index].quantity <= 0) {

            cart.splice(index, 1);

        }


        updateCart();

    }



    /* =========================================
       REMOVE FROM CART
    ========================================= */

    function removeFromCart(index) {

        cart.splice(index, 1);

        updateCart();

    }



    /* =========================================
       FORMAT NUMBER
    ========================================= */

    function formatNumber(number) {

        return number.toLocaleString("en-NG");

    }



    /* =========================================
       CART OPEN / CLOSE
    ========================================= */

    const cartButton =
        document.getElementById("cartButton");

    const cartPanel =
        document.getElementById("cartPanel");

    const closeCart =
        document.getElementById("closeCart");

    const overlay =
        document.getElementById("overlay");


    function openCart() {

        cartPanel.classList.add("open");

        overlay.classList.add("active");

        document.body.style.overflow =
            "hidden";

    }


    function closeCartPanel() {

        cartPanel.classList.remove("open");

        overlay.classList.remove("active");

        document.body.style.overflow =
            "";

    }


    cartButton.addEventListener(
        "click",
        openCart
    );


    closeCart.addEventListener(
        "click",
        closeCartPanel
    );


    overlay.addEventListener(
        "click",
        closeCartPanel
    );



    /* =========================================
       WHATSAPP CHECKOUT
    ========================================= */

    const checkoutBtn =
        document.getElementById("checkoutBtn");


    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            alert(
                "Please add at least one item to your order."
            );

            return;

        }


        let message =
            "Hello Chikini Monie! 🍽️\n\n";

        message +=
            "I would like to place this order:\n\n";


        let total = 0;


        cart.forEach(item => {

            const itemTotal =
                item.price * item.quantity;


            total += itemTotal;


            message +=
                `• ${item.name} x${item.quantity} — ₦${formatNumber(itemTotal)}\n`;

        });


        message +=
            `\n*Total: ₦${formatNumber(total)}*`;

        message +=
            "\n\nPlease confirm my order and delivery details.";


        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.open(url, "_blank");

    });



    /* =========================================
       ORDER FORM → WHATSAPP
    ========================================= */

    const orderForm =
        document.getElementById("orderForm");


    orderForm.addEventListener("submit", (event) => {

        event.preventDefault();


        const name =
            document.getElementById("customerName")
                .value.trim();


        const phone =
            document.getElementById("customerPhone")
                .value.trim();


        const order =
            document.getElementById("customerOrder")
                .value.trim();


        const address =
            document.getElementById("customerAddress")
                .value.trim();


        if (!name || !phone || !order || !address) {

            alert(
                "Please complete all the fields."
            );

            return;

        }


        let message =
            `Hello Chikini Monie! 🍽️\n\n`;

        message +=
            `*New Order Request*\n\n`;

        message +=
            `Name: ${name}\n`;

        message +=
            `Phone: ${phone}\n\n`;

        message +=
            `Order:\n${order}\n\n`;

        message +=
            `Delivery Address:\n${address}`;


        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.open(url, "_blank");

    });



    /* =========================================
       SCROLL REVEAL
    ========================================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });



    /* =========================================
       NOTIFICATION
    ========================================= */

    function showNotification(message) {

        const notification =
            document.createElement("div");


        notification.textContent =
            "✓ " + message;


        notification.style.position =
            "fixed";

        notification.style.left =
            "50%";

        notification.style.bottom =
            "100px";

        notification.style.transform =
            "translateX(-50%)";

        notification.style.background =
            "#24140d";

        notification.style.color =
            "white";

        notification.style.padding =
            "12px 20px";

        notification.style.borderRadius =
            "50px";

        notification.style.zIndex =
            "3000";

        notification.style.fontSize =
            "13px";

        notification.style.fontWeight =
            "700";

        notification.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.2)";


        document.body.appendChild(
            notification
        );


        setTimeout(() => {

            notification.style.opacity =
                "0";

            notification.style.transition =
                "0.3s";


            setTimeout(() => {

                notification.remove();

            }, 300);

        }, 1800);

    }



    /* =========================================
       CURRENT YEAR
    ========================================= */

    document.getElementById(
        "currentYear"
    ).textContent =
        new Date().getFullYear();



    /* =========================================
       PREVENT BROKEN # LINKS
    ========================================= */

    document.querySelectorAll(
        'a[href="#"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => event.preventDefault()
        );

    });


    /* =========================================
       INITIAL CART
    ========================================= */

    updateCart();