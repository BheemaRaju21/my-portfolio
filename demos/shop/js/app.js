const $ = (selector) => document.querySelector(selector);
const money = (amount) => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(amount);
let selectedCategory = "All";
let searchTerm = "";
let maxPrice = 10000;
let sortMode = "featured";
let cart = JSON.parse(localStorage.getItem("shopnest-cart") || "[]");

function renderCategories(){
  const categories = ["All", ...new Set(PRODUCTS.map(p=>p.category))];
  $("#categoryFilters").innerHTML = categories.map(c=>`
    <label class="category-option"><input type="radio" name="category" value="${c}" ${selectedCategory===c?"checked":""}> ${c}</label>
  `).join("");
  $("#categoryFilters").querySelectorAll("input").forEach(input=>input.addEventListener("change",e=>{
    selectedCategory=e.target.value; renderProducts();
  }));
}
function filteredProducts(){
  let items=PRODUCTS.filter(p=>
    (selectedCategory==="All" || p.category===selectedCategory) &&
    p.price<=maxPrice &&
    (p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm))
  );
  if(sortMode==="low") items.sort((a,b)=>a.price-b.price);
  if(sortMode==="high") items.sort((a,b)=>b.price-a.price);
  if(sortMode==="rating") items.sort((a,b)=>b.rating-a.rating);
  return items;
}
function renderProducts(){
  const items=filteredProducts();
  $("#resultsCount").textContent=`Showing ${items.length} of ${PRODUCTS.length} products`;
  $("#emptyState").hidden=items.length!==0;
  $("#productGrid").innerHTML=items.map(p=>`
    <article class="product-card">
      <div class="product-art" style="background:${p.color}">
        ${p.tag?`<span class="product-tag">${p.tag}</span>`:""}
        <span class="product-emoji">${p.emoji}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <span class="product-rating">★ ${p.rating.toFixed(1)} <span style="color:#a3a99f">/ 5</span></span>
        <div class="product-footer"><span class="product-price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>
        </div>
      </div>
    </article>`).join("");
  $("#productGrid").querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add))));
}
function saveCart(){localStorage.setItem("shopnest-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){
  const existing=cart.find(item=>item.id===id);
  if(existing) existing.qty++; else cart.push({id,qty:1});
  saveCart(); showToast("Added to your cart");
}
function changeQty(id,delta){
  const item=cart.find(i=>i.id===id); if(!item)return;
  item.qty+=delta; if(item.qty<=0)cart=cart.filter(i=>i.id!==id);
  saveCart();
}
function removeItem(id){cart=cart.filter(i=>i.id!==id);saveCart();}
function renderCart(){
  const count=cart.reduce((sum,i)=>sum+i.qty,0);
  const subtotal=cart.reduce((sum,i)=>sum+PRODUCTS.find(p=>p.id===i.id).price*i.qty,0);
  $("#cartCount").textContent=count; $("#cartSubtotal").textContent=money(subtotal);
  if(!cart.length){$("#cartItems").innerHTML='<div class="empty-cart">Your cart is empty.<br><br>Find something you love!</div>';}
  else $("#cartItems").innerHTML=cart.map(item=>{
    const p=PRODUCTS.find(product=>product.id===item.id);
    return `<div class="cart-row">
      <div class="cart-thumb" style="background:${p.color}">${p.emoji}</div>
      <div><h4>${p.name}</h4><p>${money(p.price)}</p>
        <div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div>
      </div><button class="remove-btn" data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button>
    </div>`;
  }).join("");
  $("#cartItems").querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.qty),Number(b.dataset.delta))));
  $("#cartItems").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeItem(Number(b.dataset.remove))));
  $("#checkoutBtn").disabled=!cart.length;
  $("#checkoutBtn").style.opacity=cart.length?1:.5;
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("active");$("#cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("active");$("#cartDrawer").setAttribute("aria-hidden","true");}
let toastTimer;
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}

$("#searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("#searchInput").value.trim().toLowerCase();renderProducts();$("#shop").scrollIntoView({behavior:"smooth"});});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts();});
$("#sortSelect").addEventListener("change",e=>{sortMode=e.target.value;renderProducts();});
$("#priceRange").addEventListener("input",e=>{maxPrice=Number(e.target.value);$("#priceValue").textContent=money(maxPrice);renderProducts();});
$("#clearFilters").addEventListener("click",()=>{selectedCategory="All";searchTerm="";maxPrice=10000;sortMode="featured";$("#searchInput").value="";$("#priceRange").value=10000;$("#priceValue").textContent=money(10000);$("#sortSelect").value="featured";renderCategories();renderProducts();});
$("#openCart").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeCart);
$("#continueShopping").addEventListener("click",closeCart);
$("#overlay").addEventListener("click",closeCart);
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length)return;alert("Demo checkout: connect a secure payment gateway and backend to accept real orders.");});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
$("#year").textContent=new Date().getFullYear();
renderCategories();renderProducts();renderCart();