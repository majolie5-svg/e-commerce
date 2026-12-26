/* =====================================================
   BNBM E-COMMERCE
   Langues, recherche, filtres, panier et commandes
   Les produits sont écrits directement dans boutique.html
===================================================== */

/* 1. LANGUES */

const translations = {
    fr: {
        search: "Rechercher un produit...",
        all: "Toutes les catégories",
        categories: "Catégorie",
        reset: "Réinitialiser",
        noProducts: "Aucun produit trouvé.",
        add: "Ajouter au panier",
        added: "Ajouté !",
        remove: "Supprimer",
        empty: "Votre panier est actuellement vide.",
        cart: "Panier",
        summary: "Résumé de la commande",
        subtotal: "Sous-total",
        delivery: "Livraison",
        deliveryValue: "À définir",
        total: "Total",
        checkout: "Passer la commande",
        clear: "Vider le panier",
        quantity: "Quantité",

        heroTag: "BIENVENUE CHEZ BNBM",
        heroTitle: "Tout ce que vous aimez, au même endroit.",
        heroDescription: "Découvrez nos produits et profitez de nos offres.",
        heroButton: "Découvrir la boutique",

        deliveryTitle: "Livraison",
        deliveryText: "Simple et pratique",
        paymentTitle: "Paiement",
        paymentText: "Options de paiement",
        qualityTitle: "Qualité",
        qualityText: "Des produits variés",

        shopKicker: "NOTRE SÉLECTION",
        shopTitle: "Découvrez nos produits",
        shopDescription: "Des produits pour tous les besoins et tous les budgets.",

        cartKicker: "VOTRE SÉLECTION",
        cartTitle: "Mon panier",

        checkoutKicker: "DERNIÈRE ÉTAPE",
        checkoutTitle: "Finaliser ma commande",
        checkoutDescription: "Remplissez vos informations pour simuler votre commande.",

        name: "Nom complet",
        email: "Adresse e-mail",
        phone: "Téléphone",
        address: "Adresse de livraison",
        payment: "Mode de paiement",
        choosePayment: "Choisir un mode de paiement",
        cash: "Paiement à la livraison",
        card: "Carte bancaire (simulation)",
        confirm: "Confirmer la commande",

        footer: "Votre boutique en ligne, simplement.",
        orders: "Mes commandes",
        allProducts: "☰ Tous les produits",
        product: "produits",

        emptyError: "Votre panier est vide. Ajoutez des produits avant de commander.",
        formError: "Veuillez remplir tous les champs du formulaire.",
        success: "Félicitations",
        successEnd: "Votre commande a été validée avec succès.",
        paymentMode: "Mode de paiement",
        cashName: "Paiement à la livraison",
        cardName: "Carte bancaire (simulation)",
        language: "Langue",
        searchButton: "Rechercher",
        badge: "OFFRE",

        navCategories: [
            "Informatique",
            "Téléphones",
            "Vêtements",
            "Maison",
            "Beauté",
            "Sport"
        ],

        categoriesNames: {
            informatique: "Informatique",
            telephones: "Téléphones et tablettes",
            vetements: "Vêtements et chaussures",
            beaute: "Beauté et soins",
            maison: "Maison et cuisine",
            audio: "Audio et accessoires",
            sport: "Sport",
            jouets: "Jouets et enfants",
            bijoux: "Montres et bijoux",
            livres: "Livres et fournitures"
        }
    },

    en: {
        search: "Search for a product...",
        all: "All categories",
        categories: "Category",
        reset: "Reset",
        noProducts: "No products found.",
        add: "Add to cart",
        added: "Added!",
        remove: "Remove",
        empty: "Your cart is currently empty.",
        cart: "Cart",
        summary: "Order summary",
        subtotal: "Subtotal",
        delivery: "Delivery",
        deliveryValue: "To be determined",
        total: "Total",
        checkout: "Proceed to checkout",
        clear: "Empty cart",
        quantity: "Quantity",

        heroTag: "WELCOME TO BNBM",
        heroTitle: "Everything you love, all in one place.",
        heroDescription: "Discover our products and enjoy our offers.",
        heroButton: "Discover the store",

        deliveryTitle: "Delivery",
        deliveryText: "Simple and convenient",
        paymentTitle: "Payment",
        paymentText: "Payment options",
        qualityTitle: "Quality",
        qualityText: "A wide range of products",

        shopKicker: "OUR SELECTION",
        shopTitle: "Discover our products",
        shopDescription: "Products for every need and budget.",

        cartKicker: "YOUR SELECTION",
        cartTitle: "My cart",

        checkoutKicker: "LAST STEP",
        checkoutTitle: "Complete my order",
        checkoutDescription: "Fill in your details to simulate your order.",

        name: "Full name",
        email: "Email address",
        phone: "Phone number",
        address: "Delivery address",
        payment: "Payment method",
        choosePayment: "Choose a payment method",
        cash: "Cash on delivery",
        card: "Bank card (simulation)",
        confirm: "Confirm order",

        footer: "Your online store, made simple.",
        orders: "My orders",
        allProducts: "☰ All products",
        product: "products",

        emptyError: "Your cart is empty. Add products before ordering.",
        formError: "Please fill in all form fields.",
        success: "Congratulations",
        successEnd: "Your order has been successfully validated.",
        paymentMode: "Payment method",
        cashName: "Cash on delivery",
        cardName: "Bank card (simulation)",
        language: "Language",
        searchButton: "Search",
        badge: "DEAL",

        navCategories: [
            "Computers",
            "Phones",
            "Clothing",
            "Home",
            "Beauty",
            "Sports"
        ],

        categoriesNames: {
            informatique: "Computers and IT",
            telephones: "Phones and tablets",
            vetements: "Clothing and shoes",
            beaute: "Beauty and skincare",
            maison: "Home and kitchen",
            audio: "Audio and accessories",
            sport: "Sports",
            jouets: "Toys and children",
            bijoux: "Watches and jewelry",
            livres: "Books and stationery"
        }
    },

    ar: {
        search: "ابحث عن منتج...",
        all: "جميع الفئات",
        categories: "الفئة",
        reset: "إعادة ضبط",
        noProducts: "لم يتم العثور على منتجات.",
        add: "أضف إلى السلة",
        added: "تمت الإضافة!",
        remove: "حذف",
        empty: "سلة التسوق فارغة حالياً.",
        cart: "السلة",
        summary: "ملخص الطلب",
        subtotal: "المجموع الفرعي",
        delivery: "التوصيل",
        deliveryValue: "يحدد لاحقاً",
        total: "المجموع",
        checkout: "إتمام الطلب",
        clear: "إفراغ السلة",
        quantity: "الكمية",

        heroTag: "مرحباً بكم في BNBM",
        heroTitle: "كل ما تحبونه في مكان واحد.",
        heroDescription: "اكتشفوا منتجاتنا واستفيدوا من عروضنا.",
        heroButton: "اكتشف المتجر",

        deliveryTitle: "التوصيل",
        deliveryText: "سهل ومريح",
        paymentTitle: "الدفع",
        paymentText: "خيارات الدفع",
        qualityTitle: "الجودة",
        qualityText: "منتجات متنوعة",

        shopKicker: "اختياراتنا",
        shopTitle: "اكتشفوا منتجاتنا",
        shopDescription: "منتجات تناسب جميع الاحتياجات والميزانيات.",

        cartKicker: "اختياراتكم",
        cartTitle: "سلة التسوق",

        checkoutKicker: "الخطوة الأخيرة",
        checkoutTitle: "إتمام الطلب",
        checkoutDescription: "املأوا معلوماتكم لمحاكاة الطلب.",

        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        address: "عنوان التوصيل",
        payment: "طريقة الدفع",
        choosePayment: "اختر طريقة الدفع",
        cash: "الدفع عند الاستلام",
        card: "بطاقة بنكية (محاكاة)",
        confirm: "تأكيد الطلب",

        footer: "متجركم الإلكتروني بكل سهولة.",
        orders: "طلباتي",
        allProducts: "☰ جميع المنتجات",
        product: "منتج",

        emptyError: "سلة التسوق فارغة. أضف منتجات قبل الطلب.",
        formError: "يرجى ملء جميع حقول النموذج.",
        success: "تهانينا",
        successEnd: "تم تأكيد طلبكم بنجاح.",
        paymentMode: "طريقة الدفع",
        cashName: "الدفع عند الاستلام",
        cardName: "بطاقة بنكية (محاكاة)",
        language: "اللغة",
        searchButton: "بحث",
        badge: "عرض",

        navCategories: [
            "الحواسيب",
            "الهواتف",
            "الملابس",
            "المنزل",
            "الجمال",
            "الرياضة"
        ],

        categoriesNames: {
            informatique: "الحواسيب والإعلامية",
            telephones: "الهواتف والأجهزة اللوحية",
            vetements: "الملابس والأحذية",
            beaute: "الجمال والعناية",
            maison: "المنزل والمطبخ",
            audio: "الصوتيات والإكسسوارات",
            sport: "الرياضة",
            jouets: "الألعاب والأطفال",
            bijoux: "الساعات والمجوهرات",
            livres: "الكتب واللوازم المكتبية"
        }
    }
};


/* 2. INITIALISATION */

document.addEventListener("DOMContentLoaded", function () {

    const $ = id => document.getElementById(id);

    let currentLanguage =
        localStorage.getItem("bnbm-language") || "fr";

    if (!translations[currentLanguage]) {
        currentLanguage = "fr";
    }

    let cart = [];

    try {
        cart = JSON.parse(
            localStorage.getItem("bnbm-cart")
        ) || [];

        if (!Array.isArray(cart)) {
            cart = [];
        }

    } catch (error) {
        cart = [];
    }

    const productList = $("product-list");
    const searchInput = $("product-search");
    const categoryFilter = $("category-filter");
    const languageSelect = $("language-select");

    const cartItems = $("cart-items");
    const cartCount = $("cart-count");
    const cartSubtotal = $("cart-subtotal");
    const cartTotal = $("cart-total");
    const orderMessage = $("order-message");


    /* 3. FONCTIONS UTILITAIRES */

    function currentText() {
        return translations[currentLanguage];
    }

    function money(value) {

        const locale =
            currentLanguage === "fr" ? "fr-TN" :
            currentLanguage === "ar" ? "ar-TN" :
            "en-US";

        return Number(value).toLocaleString(locale, {
            maximumFractionDigits: 2
        }) + " DT";
    }

    function saveCart() {

        localStorage.setItem(
            "bnbm-cart",
            JSON.stringify(cart)
        );

    }

    function setText(id, value) {

        const element = $(id);

        if (element) {
            element.textContent = value;
        }

    }


    /* 4. RÉCUPÉRER LES PRODUITS DU HTML
       Aucune création automatique de cartes
    */

    function getProduct(id) {

        if (!productList) {
            return null;
        }

        const button = Array.from(
            productList.querySelectorAll(".add-button")
        ).find(btn => btn.dataset.productId === id);

        if (!button) {
            return null;
        }

        const card = button.closest(".product-card");

        if (!card) {
            return null;
        }

        const nameElement =
            card.querySelector(".product-name");

        const priceElement =
            card.querySelector(".product-price");

        const categoryElement =
            card.querySelector(".product-category");

        const imageElement =
            card.querySelector("img");

        const name = nameElement
            ? nameElement.textContent.trim()
            : id;

        const price = Number(
            button.dataset.price ||
            card.dataset.price ||
            (priceElement
                ? priceElement.textContent
                    .replace(/\s/g, "")
                    .replace(",", ".")
                    .replace(/[^\d.]/g, "")
                : 0)
        );

        const category =
            button.dataset.category ||
            card.dataset.category ||
            "";

        return {
            id: id,
            name: name,
            price: price,
            category: category,
            card: card,
            nameElement: nameElement,
            categoryElement: categoryElement,
            image: imageElement
                ? imageElement.getAttribute("src")
                : ""
        };

    }


    /* 5. TRADUCTION DE LA PAGE */

    function translatePage() {

        const t = currentText();

        document.documentElement.lang = currentLanguage;

        document.documentElement.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";

        document.title = "BNBM E-Commerce";

        if (searchInput) {
            searchInput.placeholder = t.search;
            searchInput.setAttribute("aria-label", t.search);
        }

        if (languageSelect) {
            languageSelect.value = currentLanguage;
        }

        const textElements = {

            "cart-label": t.cart,
            "orders-link": t.orders,
            "all-products-link": t.allProducts,

            "hero-tag": t.heroTag,
            "hero-title": t.heroTitle,
            "hero-description": t.heroDescription,
            "hero-button": t.heroButton,

            "benefit-delivery": t.deliveryTitle,
            "benefit-delivery-text": t.deliveryText,

            "benefit-payment": t.paymentTitle,
            "benefit-payment-text": t.paymentText,

            "benefit-quality": t.qualityTitle,
            "benefit-quality-text": t.qualityText,

            "shop-kicker": t.shopKicker,
            "shop-title": t.shopTitle,
            "shop-description": t.shopDescription,

            "category-label": t.categories,
            "reset-filters": t.reset,

            "cart-kicker": t.cartKicker,
            "cart-title": t.cartTitle,

            "summary-title": t.summary,
            "subtotal-label": t.subtotal,
            "delivery-label": t.delivery,
            "delivery-price": t.deliveryValue,
            "total-label": t.total,

            "go-checkout": t.checkout,
            "clear-cart": t.clear,

            "checkout-kicker": t.checkoutKicker,
            "checkout-title": t.checkoutTitle,
            "checkout-description": t.checkoutDescription,

            "name-label": t.name,
            "email-label": t.email,
            "phone-label": t.phone,
            "address-label": t.address,
            "payment-label": t.payment,

            "confirm-order": t.confirm,
            "footer-description": t.footer,
            "search-button": t.searchButton,
            "no-products": t.noProducts

        };

        Object.entries(textElements).forEach(
            ([id, value]) => setText(id, value)
        );


        /* Traduction des catégories */

        if (categoryFilter) {

            const selected = categoryFilter.value || "all";

            categoryFilter.innerHTML = "";

            const allOption = document.createElement("option");

            allOption.value = "all";
            allOption.textContent = t.all;

            categoryFilter.appendChild(allOption);

            Object.entries(t.categoriesNames).forEach(
                ([key, name]) => {

                    const option =
                        document.createElement("option");

                    option.value = key;
                    option.textContent = name;

                    categoryFilter.appendChild(option);

                }
            );

            categoryFilter.value = selected;

        }


        /* Traduction du mode de paiement */

        const paymentMethod = $("payment-method");

        if (paymentMethod) {

            const selectedPayment = paymentMethod.value;

            paymentMethod.innerHTML = `
                <option value="">${t.choosePayment}</option>
                <option value="cash">${t.cash}</option>
                <option value="card">${t.card}</option>
            `;

            paymentMethod.value = selectedPayment;

        }


        /* Traduction des raccourcis */

        const shortcutKeys = [
            "informatique",
            "telephones",
            "vetements",
            "maison",
            "beaute",
            "sport"
        ];

        document.querySelectorAll(
            "[data-shortcut-category]"
        ).forEach((link, index) => {

            if (t.navCategories[index]) {

                link.textContent = t.navCategories[index];

                link.dataset.shortcutCategory =
                    shortcutKeys[index];

            }

        });


        /* Traduction des produits déjà présents en HTML */

        if (productList) {

            productList.querySelectorAll(
                ".product-card"
            ).forEach(card => {

                const name =
                    card.querySelector(".product-name");

                if (name) {

                    const translatedName =
                        name.getAttribute(
                            "data-" + currentLanguage
                        );

                    if (translatedName) {
                        name.textContent = translatedName;
                    }

                }

                const category =
                    card.dataset.category ||
                    card.querySelector(".add-button")
                        ?.dataset.category;

                const categoryElement =
                    card.querySelector(".product-category");

                if (
                    categoryElement &&
                    t.categoriesNames[category]
                ) {

                    categoryElement.textContent =
                        t.categoriesNames[category];

                }

                const button =
                    card.querySelector(".add-button");

                if (button) {
                    button.textContent = t.add;
                }

            });

        }

    }


    /* 6. RECHERCHE ET FILTRES
       Les produits existent déjà dans boutique.html
       Cette fonction ne génère aucun produit
    */

    function filterProducts() {

        if (!productList) {
            return;
        }

        const t = currentText();

        const search = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const category = categoryFilter
            ? categoryFilter.value
            : "all";

        const columns = productList.querySelectorAll(
            ".product-column"
        );

        let count = 0;

        columns.forEach(column => {

            const card =
                column.querySelector(".product-card");

            if (!card) {
                return;
            }

            const nameElement =
                card.querySelector(".product-name");

            const name = nameElement
                ? nameElement.textContent.toLowerCase()
                : "";

            const button =
                card.querySelector(".add-button");

            const productCategory =
                card.dataset.category ||
                button?.dataset.category ||
                column.dataset.category ||
                "";

            const matchesSearch =
                name.includes(search);

            const matchesCategory =
                category === "all" ||
                productCategory === category;

            const visible =
                matchesSearch && matchesCategory;

            column.style.display = visible ? "" : "none";

            if (visible) {
                count++;
            }

        });

        setText(
            "product-count",
            count + " " + t.product
        );

        const noProducts = $("no-products");

        if (noProducts) {
            noProducts.hidden = count !== 0;
        }

    }


    /* 7. AFFICHER LE PANIER */

    function displayCart() {

        const t = currentText();

        let total = 0;
        let totalQuantity = 0;

        if (cartItems) {
            cartItems.innerHTML = "";
        }

        cart = cart.filter(item => getProduct(item.id));

        if (cart.length === 0) {

            if (cartItems) {

                cartItems.textContent = t.empty;
                cartItems.className = "empty-cart";

            }

        } else {

            if (cartItems) {
                cartItems.className = "";
            }

            cart.forEach(item => {

                const product = getProduct(item.id);

                if (!product) {
                    return;
                }

                const quantity = Math.max(
                    1,
                    Number(item.quantity) || 1
                );

                item.quantity = quantity;

                const lineTotal =
                    product.price * quantity;

                total += lineTotal;
                totalQuantity += quantity;

                if (!cartItems) {
                    return;
                }

                const row = document.createElement("div");
                row.className = "cart-item";

                const details =
                    document.createElement("div");

                const name =
                    document.createElement("p");

                name.className = "cart-item-name";
                name.textContent = product.name;

                const information =
                    document.createElement("p");

                information.className =
                    "cart-item-details";

                information.textContent =
                    quantity + " × " +
                    money(product.price) + " = " +
                    money(lineTotal);

                details.append(name, information);

                const actions =
                    document.createElement("div");

                actions.className = "cart-item-actions";

                const decrease =
                    document.createElement("button");

                decrease.className = "quantity-button";
                decrease.type = "button";
                decrease.textContent = "−";
                decrease.dataset.action = "decrease";
                decrease.dataset.id = item.id;

                const quantityText =
                    document.createElement("span");

                quantityText.textContent = quantity;

                const increase =
                    document.createElement("button");

                increase.className = "quantity-button";
                increase.type = "button";
                increase.textContent = "+";
                increase.dataset.action = "increase";
                increase.dataset.id = item.id;

                const remove =
                    document.createElement("button");

                remove.className = "remove-button";
                remove.type = "button";
                remove.textContent = t.remove;
                remove.dataset.action = "remove";
                remove.dataset.id = item.id;

                actions.append(
                    decrease,
                    quantityText,
                    increase,
                    remove
                );

                row.append(details, actions);

                cartItems.appendChild(row);

            });

        }

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        if (cartSubtotal) {
            cartSubtotal.textContent = money(total);
        }

        if (cartTotal) {
            cartTotal.textContent = money(total);
        }

        saveCart();

    }


    /* 8. AJOUTER UN PRODUIT AU PANIER */

    if (productList) {

        productList.addEventListener("click", function (event) {

            const button =
                event.target.closest(".add-button");

            if (!button) {
                return;
            }

            const id = button.dataset.productId;

            const product = getProduct(id);

            if (!product) {
                return;
            }

            const existing = cart.find(
                item => item.id === id
            );

            if (existing) {

                existing.quantity++;

            } else {

                cart.push({
                    id: id,
                    quantity: 1
                });

            }

            displayCart();

            button.textContent = currentText().added;

            setTimeout(() => {

                if (button.isConnected) {
                    button.textContent = currentText().add;
                }

            }, 900);

        });

    }


    /* 9. MODIFIER LE PANIER */

    if (cartItems) {

        cartItems.addEventListener("click", function (event) {

            const button =
                event.target.closest("button[data-action]");

            if (!button) {
                return;
            }

            const id = button.dataset.id;
            const action = button.dataset.action;

            const item = cart.find(
                product => product.id === id
            );

            if (!item) {
                return;
            }

            if (action === "increase") {
                item.quantity++;
            }

            if (action === "decrease") {

                item.quantity--;

                if (item.quantity <= 0) {

                    cart = cart.filter(
                        product => product.id !== id
                    );

                }

            }

            if (action === "remove") {

                cart = cart.filter(
                    product => product.id !== id
                );

            }

            displayCart();

        });

    }


    /* 10. VIDER LE PANIER */

    if ($("clear-cart")) {

        $("clear-cart").addEventListener(
            "click",
            function () {

                cart = [];
                displayCart();

            }
        );

    }


    /* 11. RECHERCHE ET FILTRES */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterProducts
        );

    }

    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            filterProducts
        );

    }

    if ($("search-button")) {

        $("search-button").addEventListener(
            "click",
            function () {

                filterProducts();

                if ($("produits")) {

                    $("produits").scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }

    if ($("reset-filters")) {

        $("reset-filters").addEventListener(
            "click",
            function () {

                if (searchInput) {
                    searchInput.value = "";
                }

                if (categoryFilter) {
                    categoryFilter.value = "all";
                }

                filterProducts();

            }
        );

    }

    document.querySelectorAll(
        "[data-shortcut-category]"
    ).forEach(link => {

        link.addEventListener("click", function () {

            if (categoryFilter) {

                categoryFilter.value =
                    link.dataset.shortcutCategory;

            }

            if (searchInput) {
                searchInput.value = "";
            }

            filterProducts();

        });

    });


    /* 12. CHANGER DE LANGUE */

    if (languageSelect) {

        languageSelect.addEventListener(
            "change",
            function () {

                currentLanguage = languageSelect.value;

                if (!translations[currentLanguage]) {
                    currentLanguage = "fr";
                }

                localStorage.setItem(
                    "bnbm-language",
                    currentLanguage
                );

                translatePage();
                filterProducts();
                displayCart();

            }
        );

    }


    /* 13. ALLER AU FORMULAIRE */

    if ($("go-checkout")) {

        $("go-checkout").addEventListener(
            "click",
            function () {

                if ($("commande")) {

                    $("commande").scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    }


    /* 14. VALIDATION DE LA COMMANDE */

    const checkoutForm = $("checkout-form");

    if (checkoutForm) {

        checkoutForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const t = currentText();

                if (!orderMessage) {
                    return;
                }

                orderMessage.textContent = "";
                orderMessage.className = "";

                if (cart.length === 0) {

                    orderMessage.textContent =
                        t.emptyError;

                    orderMessage.className =
                        "order-error";

                    return;

                }

                const name =
                    $("customer-name").value.trim();

                const email =
                    $("customer-email").value.trim();

                const phone =
                    $("customer-phone").value.trim();

                const address =
                    $("customer-address").value.trim();

                const payment =
                    $("payment-method").value;

                if (
                    !name ||
                    !email ||
                    !phone ||
                    !address ||
                    !payment
                ) {

                    orderMessage.textContent =
                        t.formError;

                    orderMessage.className =
                        "order-error";

                    return;

                }

                const total = cart.reduce(
                    (sum, item) => {

                        const product =
                            getProduct(item.id);

                        return sum + (
                            product
                                ? product.price * item.quantity
                                : 0
                        );

                    },
                    0
                );

                const paymentName =
                    payment === "cash"
                        ? t.cashName
                        : t.cardName;

                orderMessage.textContent =
                    t.success + " " + name + " ! " +
                    t.successEnd + " " +
                    t.total + " : " + money(total) + ". " +
                    t.paymentMode + " : " +
                    paymentName + ".";

                orderMessage.className =
                    "order-success";

                cart = [];

                displayCart();

                checkoutForm.reset();

                orderMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }
        );

    }


    /* 15. DÉMARRAGE */

    translatePage();
    filterProducts();
    displayCart();

});