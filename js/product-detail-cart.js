document.addEventListener("DOMContentLoaded", function() {
    const addToCartButton = document.getElementById('add-to-cart-detail-btn');
    if (addToCartButton) {
        addToCartButton.addEventListener('click', function() {
            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
            if (!currentUser) {
                showToast("Vui lòng đăng nhập để mua hàng!");
                setTimeout(() => { window.location.href = "login.html"; }, 1200);
                return;
            }

            const name = document.querySelector('h1').textContent.trim();
            const priceText = document.querySelector('.text-3xl.text-primary').textContent.replace(/[^\d]/g, "");
            const price = parseInt(priceText, 10);
            const quantity = parseInt(document.getElementById('quantity').value, 10);

            let cart = JSON.parse(localStorage.getItem("cart") || "[]");
            const itemIndex = cart.findIndex(item => item.name === name);

            if (itemIndex > -1) {
                cart[itemIndex].qty += quantity;
            } else {
                cart.push({ name, price, qty: quantity });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            showToast(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);

            this.innerHTML = '<i class="ri-check-line mr-2"></i>Đã thêm vào giỏ';
            this.classList.add("bg-green-500");
            setTimeout(() => {
                this.innerHTML = '<i class="ri-shopping-cart-line mr-2"></i>Thêm vào giỏ hàng';
                this.classList.remove("bg-green-500");
            }, 2000);
        });
    }
});
