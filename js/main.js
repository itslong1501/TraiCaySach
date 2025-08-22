document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");
  const userGreeting = document.getElementById("user-greeting");
  const userIconLink = document.getElementById("user-icon-link");

  if (username) {
    userGreeting.innerHTML = `Xin chào, <strong class="text-primary">${username}</strong>`;
    if(userIconLink) userIconLink.href = "#"; // Hoặc trang profile nếu có
  } else {
    userGreeting.innerHTML = `Xin chào, <strong class="text-primary">Khách</strong>`;
    if(userIconLink) userIconLink.href = "login.html";
  }
});

// Notification function
function showToast(message) {
  const toast = document.getElementById("toast-notify");
  toast.textContent = message;
  toast.classList.remove("opacity-0", "pointer-events-none");
  toast.classList.add("opacity-100");
  setTimeout(() => {
    toast.classList.add("opacity-0");
    toast.classList.remove("opacity-100");
  }, 1800);
}

document.addEventListener("DOMContentLoaded", function () {
  // Cart modal elements
  const cartModal = document.getElementById("cart-modal");
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotalSpan = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");
  const closeCartBtn = document.getElementById("close-cart");
  const cartIconBtn = document.querySelector('button:has(i.ri-shopping-cart-line)');
  const payBtn = document.getElementById("pay-btn");

  // Helper: Get cart from localStorage
  function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  }
  // Helper: Save cart to localStorage
  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  // Helper: Format currency
  function formatVND(amount) {
    return amount.toLocaleString("vi-VN") + "đ";
  }
  // Show cart modal
  if (cartIconBtn) {
    cartIconBtn.addEventListener("click", function () {
      renderCart();
      cartModal.classList.remove("hidden");
    });
  }
  // Close cart modal
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", function () {
      cartModal.classList.add("hidden");
    });
  }
  // Render cart items
  function renderCart() {
    const cart = getCart();
    cartItemsDiv.innerHTML = "";
    let total = 0;
    if (cart.length === 0) {
      cartItemsDiv.innerHTML = '<p class="text-gray-500 text-center">Giỏ hàng trống.</p>';
    } else {
      cart.forEach((item, idx) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        cartItemsDiv.innerHTML += `
          <div class="flex items-center justify-between">
            <div>
              <div class="font-semibold">${item.name}</div>
              <div class="text-sm text-gray-500 mb-2">${item.qty} x ${formatVND(item.price)}</div>
            </div>
            <button data-idx="${idx}" class="remove-item text-red-500 hover:underline text-sm">Xóa</button>
          </div>
        `;
      });
    }
    cartTotalSpan.textContent = formatVND(total);
    // Remove item
    cartItemsDiv.querySelectorAll(".remove-item").forEach(btn => {
      btn.onclick = function () {
        const idx = +this.dataset.idx;
        const cart = getCart();
        cart.splice(idx, 1);
        saveCart(cart);
        renderCart();
      };
    });
  }
  // Checkout
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (getCart().length === 0) return alert("Giỏ hàng trống!");
      alert("Thanh toán thành công! Cảm ơn bạn đã mua hàng.");
      localStorage.removeItem("cart");
      renderCart();
      cartModal.classList.add("hidden");
    });
  }

  // Thanh toán qua VNPay (giả lập)
  if (payBtn) {
    payBtn.addEventListener("click", function () {
      if (getCart().length === 0) return alert("Giỏ hàng trống!");
      showToast("Đang chuyển hướng tới VNPay...");
      setTimeout(() => {
        alert("Thanh toán VNPay thành công! Cảm ơn bạn đã mua hàng.");
        localStorage.removeItem("cart");
        renderCart();
        cartModal.classList.add("hidden");
      }, 1500);
    });
  }

  // Add to cart logic (override old logic)
  document.querySelectorAll("button:has(i.ri-add-line)").forEach((button) => {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      const productCard = this.closest(".bg-white");
      const name = productCard.querySelector("h3").textContent.trim();
      const priceText = productCard.querySelector(".text-lg.text-primary").textContent.replace(/[^\d]/g, "");
      const price = parseInt(priceText, 10);
      let cart = getCart();
      const idx = cart.findIndex(item => item.name === name);
      if (idx > -1) {
        cart[idx].qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }
      saveCart(cart);
      showToast("Đã thêm vào giỏ hàng!");
      this.innerHTML = '<i class="ri-check-line mr-1"></i>Đã thêm';
      this.classList.add("bg-green-500");
      setTimeout(() => {
        this.innerHTML = '<i class="ri-add-line mr-1"></i>Thêm';
        this.classList.remove("bg-green-500");
      }, 2000);
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const productsGrid = document.getElementById("products");
  const recommendBox = document.getElementById("search-recommend");

  function getProducts() {
    const productUrlMap = {
      "Xoài Cát Hòa Lộc": "product-detail-xoai.html",
      "Bơ Sáp Đắk Lắk": "product-detail-bo.html",
      "Dâu Tây Đà Lạt": "product-detail-dau.html",
      "Thanh Long Ruột Đỏ": "product-detail-thanhlong.html",
      "Cam Sành Hòa Bình": "product-detail-cam.html",
      "Nho Tím Không Hạt": "product-detail-nho.html",
      "Táo Envy New Zealand": "product-detail-tao.html",
      "Chuối Tiêu Hữu Cơ": "product-detail-chuoi.html"
    };
    return Array.from(productsGrid ? productsGrid.querySelectorAll("a > div") : []).map(card => {
      const name = card.querySelector("h3")?.textContent.trim() || "";
      return {
        card,
        name: name,
        desc: card.querySelector("p.text-sm.text-gray-600")?.textContent.trim() || "",
        img: card.querySelector("img")?.src || "",
        price: card.querySelector(".text-lg.text-primary")?.textContent.trim() || "",
        url: productUrlMap[name]
      }
    });
  }

  function showRecommendations(query) {
    const products = getProducts();
    const matched = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query)
    );
    if (query && matched.length > 0) {
      recommendBox.innerHTML = matched.slice(0, 5).map(p => `
        <a href="${p.url}" class="flex items-center gap-3 px-4 py-3 hover:bg-primary/10 cursor-pointer transition-all rounded-lg group">
          <img src="${p.img}" alt="${p.name}" class="w-12 h-12 object-cover rounded-lg border" />
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-primary truncate group-hover:underline">${p.name}</div>
            <div class="text-xs text-gray-500 truncate">${p.price}</div>
          </div>
        </a>
      `).join("");
      recommendBox.classList.remove("hidden");
    } else {
      recommendBox.classList.add("hidden");
      recommendBox.innerHTML = "";
    }
  }

  searchInput && searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();
    showRecommendations(query);
  });

  searchBtn && searchBtn.addEventListener("click", function () {
    const query = searchInput.value.trim().toLowerCase();
    showRecommendations(query);
    productsGrid && productsGrid.querySelectorAll(".bg-white").forEach(card => {
      const name = card.querySelector("h3")?.textContent.toLowerCase() || "";
      const desc = card.querySelector("p.text-sm.text-gray-600")?.textContent.toLowerCase() || "";
      if (name.includes(query) || desc.includes(query)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (recommendBox && !recommendBox.contains(e.target) && e.target !== searchInput) {
      recommendBox.classList.add("hidden");
    }
  });

  searchInput && searchInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      searchBtn.click();
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const addToCartButtons = document.querySelectorAll(
    "button:has(i.ri-add-line)",
  );
  let cartCount = 3;
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      cartCount++;
      const productName =
        this.closest(".bg-white").querySelector("h3").textContent;
      console.log("Đã thêm vào giỏ hàng:", productName);
      this.innerHTML = '<i class="ri-check-line mr-1"></i>Đã thêm';
      this.classList.add("bg-green-500");
      setTimeout(() => {
        this.innerHTML = '<i class="ri-add-line mr-1"></i>Thêm';
        this.classList.remove("bg-green-500");
      }, 2000);
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.querySelector(
    'footer .flex:has(input[type="email"])',
  );
  if (!newsletterForm) return;
  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const submitButton = newsletterForm.querySelector("button");
  submitButton.addEventListener("click", function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (email && email.includes("@")) {
      console.log("Đăng ký newsletter:", email);
      emailInput.value = "";
      this.innerHTML = '<i class="ri-check-line"></i>';
      this.classList.add("bg-green-500");
      setTimeout(() => {
        this.innerHTML = '<i class="ri-send-plane-line"></i>';
        this.classList.remove("bg-green-500");
      }, 2000);
    } else {
      alert("Vui lòng nhập email hợp lệ");
    }
  });
  emailInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      submitButton.click();
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Check if user is logged in
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const userIcon = document.querySelector(".ri-user-line");
  const userDropdown = userIcon?.closest(".relative.group")?.querySelector(".absolute");
  const cartIconBtn = document.getElementById("cart-icon-btn");

  if (currentUser && userDropdown) {
    // Show cart icon if logged in
    if (cartIconBtn) cartIconBtn.style.display = "inline-block";
    // Replace greeting and login/register links with user info
    userDropdown.innerHTML = `
      <div class="px-4 py-2 border-b border-gray-100">
        <p class="text-sm text-gray-600">Xin chào,</p>
        <p class="text-sm font-medium text-primary">${currentUser.name || currentUser.email || currentUser.phone}</p>
      </div>
      <a href="#" id="logout-btn" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
        <i class="ri-logout-box-line mr-2"></i>Đăng xuất
      </a>
    `;
    document.getElementById("logout-btn").onclick = function () {
      localStorage.removeItem("currentUser");
      location.reload();
    };
  } else {
    // Hide cart icon if not logged in
    if (cartIconBtn) cartIconBtn.style.display = "none";
    // Show sign in and sign up options when not logged in
    if (userDropdown) {
      userDropdown.innerHTML = `
        <a href="login.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
          <i class="ri-login-box-line mr-2"></i>Đăng nhập
        </a>
        <a href="login.html#register" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
          <i class="ri-user-add-line mr-2"></i>Đăng ký
        </a>
      `;
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const buyNowBtn = document.getElementById("hero-buy-now");
  const featuredSection = document.getElementById("featured-products");
  if (buyNowBtn && featuredSection) {
    buyNowBtn.addEventListener("click", function () {
      featuredSection.scrollIntoView({ behavior: "smooth" });
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  // Danh mục sản phẩm: tự động mở trang theo nội dung khi click
  const categoryCards = document.querySelectorAll("#categories > div");
  if (categoryCards.length === 3) {
    categoryCards[0].addEventListener("click", function () {
      window.location.href = "category-import.html";
    });
    categoryCards[1].addEventListener("click", function () {
      window.location.href = "category-domestic.html";
    });
    categoryCards[2].addEventListener("click", function () {
      window.location.href = "category-season.html";
    });
  }
  // Nếu click vào nút "Xem thêm" cũng chuyển trang
  categoryCards.forEach((card, idx) => {
    const btn = card.querySelector("button");
    if (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (idx === 0) window.location.href = "category-import.html";
        if (idx === 1) window.location.href = "category-domestic.html";
        if (idx === 2) window.location.href = "category-season.html";
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll(".fade-in-section");
  const options = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };
  const observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  }, options);
  sections.forEach(section => {
    observer.observe(section);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  function requireLogin(e) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser) {
      e.preventDefault();
      showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
      return false;
    }
    return true;
  }

  // Intercept all "Thêm" buttons
  document.querySelectorAll('button:has(i.ri-add-line)').forEach(btn => {
    btn.addEventListener("click", function (e) {
      if (!requireLogin(e)) return;
      // ...existing add-to-cart logic...
    }, true);
  });

  // Intercept category cards and "Xem thêm" buttons
  document.querySelectorAll("#categories > div, #categories button").forEach(card => {
    card.addEventListener("click", function (e) {
      if (!requireLogin(e)) return;
      // ...existing navigation logic...
    }, true);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    // Prevent click on category cards and their buttons
    document.querySelectorAll("#categories > div, #categories button").forEach(el => {
      el.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
    });
    // Prevent click on all "Thêm" buttons
    document.querySelectorAll('button:has(i.ri-add-line)').forEach(btn => {
      btn.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
    });
    // Prevent click on product detail links
    document.querySelectorAll("#products > a").forEach(link => {
      link.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    // Disable all product detail links
    document.querySelectorAll("#products > a").forEach(link => {
      link.style.pointerEvents = "none";
      link.style.opacity = "0.6";
      link.style.cursor = "not-allowed";
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    // Prevent click on category cards and their buttons
    document.querySelectorAll("#categories > div, #categories button").forEach(el => {
      el.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    // Disable pointer events for category cards and buttons (cannot click, no fade)
    document.querySelectorAll("#categories > div, #categories button").forEach(el => {
      el.style.pointerEvents = "none";
      el.style.cursor = "not-allowed";
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    // Prevent click on product detail links, but do NOT fade or change style
    document.querySelectorAll("#products > a").forEach(link => {
      link.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
      // Remove any style changes
      link.style.opacity = "";
      link.style.pointerEvents = "";
      link.style.cursor = "";
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    document.querySelectorAll('button:has(i.ri-add-line)').forEach(btn => {
      btn.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    document.querySelectorAll('button:has(i.ri-add-line)').forEach(btn => {
      btn.disabled = true;
      btn.classList.add("bg-gray-300", "text-gray-400", "cursor-not-allowed");
      btn.classList.remove("bg-primary", "hover:bg-primary/90");
      btn.innerHTML = '<i class="ri-lock-line mr-1"></i> Đăng nhập để mua';
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    document.querySelectorAll("#categories > div, #categories button").forEach(card => {
      card.addEventListener("click", function(e) {
        e.preventDefault();
        showToast("Vui lòng đăng nhập để sử dụng chức năng này!");
        setTimeout(() => { window.location.href = "login.html"; }, 1200);
      }, true);
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    // Only disable "Xem thêm" buttons in categories, not the whole card
    document.querySelectorAll("#categories button").forEach(btn => {
      btn.disabled = true;
      btn.classList.add("bg-gray-300", "text-gray-400", "cursor-not-allowed", "rounded-button", "px-4", "py-2");
      btn.classList.remove("text-primary", "hover:text-primary/80");
      btn.innerHTML = '<i class="ri-lock-line mr-1"></i> Đăng nhập để xem';
    });
  }
});
