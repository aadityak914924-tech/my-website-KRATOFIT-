
// ===== TOAST FUNCTION =====
function showToast(msg) {
  let toast = document.getElementById("toast");

  if (!toast) return;

  toast.innerText = msg;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 5000);
}


// ===== MAIN CART LOGIC =====
document.addEventListener("DOMContentLoaded", () => {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  document.querySelectorAll(".cart-btn").forEach((btn) => {

    btn.addEventListener("click", () => {

      let product = btn.closest(".product-card");

      if (!product) return;

      let name = product.querySelector(".name")?.innerText || "Item";
      let price = parseInt(product.querySelector(".price").innerText.replace("₹", "")) || 0;
      let img = product.querySelector(".product-img")?.src || "";

      let existing = cart.find(item => item.name === name);

      if (existing) {
        existing.qty++;
      } else {
        cart.push({ name, price, img, qty: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      showToast("Added to cart 🛒");
    });

  });

});


let btn = document.getElementById("backToTop");

// Show button when scroll down
window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Scroll to top smoothly
btn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};





// about
// no bug JS (safe)
console.log("About page loaded");