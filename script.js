
document.addEventListener("DOMContentLoaded", function() {

    // Shopping Cart

    let cart = [];

    function updateCart() {

        let cartCount = document.getElementById("cart-count");
        let cartItems = document.getElementById("cart-items");
        let cartTotal = document.getElementById("cart-total");

        cartCount.innerText = cart.length;

        cartItems.innerHTML = "";

        let total = 0;

        cart.forEach(function(item, index) {

            total += item.price;

            cartItems.innerHTML += `
                <div class="cart-item">

                    <span>${item.name}</span>

                    <span>${item.price} جنيه</span>

                    <button onclick="removeItem(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>
            `;

        });

        cartTotal.innerText = "الإجمالي: " + total + " جنيه";

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>السلة فارغة حالياً</p>";
        }

    }

    window.addToCart = function(name, price) {

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        alert("تم إضافة " + name + " إلى السلة");
    };

    window.showCart = function() {

        document.getElementById("cart-modal").style.display = "flex";

        updateCart();

    };

    window.closeCart = function() {

        document.getElementById("cart-modal").style.display = "none";

    };

    window.removeItem = function(index) {

        cart.splice(index, 1);

        updateCart();

    };

    window.clearCart = function() {

        cart = [];

        updateCart();

    };


    // Image Slider

    let currentSlide = 0;

    let slides = document.querySelectorAll(".slide");

    let dots = document.querySelectorAll(".dot");

    let sliderTimer;

    function showSlide(index) {

        slides.forEach(function(slide) {
            slide.classList.remove("active");
        });

        dots.forEach(function(dot) {
            dot.classList.remove("active-dot");
        });

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");

        dots[currentSlide].classList.add("active-dot");

    }

    window.changeSlide = function(direction) {

        showSlide(currentSlide + direction);

        resetSlider();

    };

    window.goToSlide = function(index) {

        showSlide(index);

        resetSlider();

    };

    function startSlider() {

        sliderTimer = setInterval(function() {

            showSlide(currentSlide + 1);

        }, 4000);

    }

    function resetSlider() {

        clearInterval(sliderTimer);

        startSlider();

    }

    if (slides.length > 0) {

        showSlide(0);

        startSlider();

    }


    // Form Validation

    let contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name");

        let phone = document.getElementById("phone");

        let email = document.getElementById("email");

        let message = document.getElementById("message");

        let successMessage = document.getElementById("successMessage");

        let isValid = true;

        function clearError(input) {

            let error = input.parentElement.querySelector(".error");

            error.innerText = "";

            input.classList.remove("invalid");

        }

        function showError(input, text) {

            let error = input.parentElement.querySelector(".error");

            error.innerText = text;

            input.classList.add("invalid");

            isValid = false;

        }


        // Name Validation

        clearError(name);

        if (name.value.trim().length < 3) {

            showError(name, "الاسم لازم يكون 3 حروف على الأقل");

        }


        // Phone Validation

        clearError(phone);

        let phonePattern = /^01[0125][0-9]{8}$/;

        if (!phonePattern.test(phone.value.trim())) {

            showError(phone, "رقم الموبايل المصري غير صحيح");

        }


        // Email Validation

        clearError(email);

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            showError(email, "البريد الإلكتروني غير صحيح");

        }


        // Message Validation

        clearError(message);

        if (message.value.trim().length < 10) {

            showError(message, "الرسالة لازم تكون 10 حروف على الأقل");

        }


        // Final Result

        if (isValid) {

            successMessage.innerText = "تم التحقق من البيانات بنجاح!";

            contactForm.reset();

        } else {

            successMessage.innerText = "";

        }

    });


    // Remove Error While Typing

    let formInputs = document.querySelectorAll(
        "#contactForm input, #contactForm textarea"
    );

    formInputs.forEach(function(input) {

        input.addEventListener("input", function() {

            let error = input.parentElement.querySelector(".error");

            error.innerText = "";

            input.classList.remove("invalid");

            document.getElementById("successMessage").innerText = "";

        });

    });


    // Close Cart When Clicking Outside

    document.getElementById("cart-modal").addEventListener("click", function(event) {

        if (event.target === this) {

            closeCart();

        }

    });

});
