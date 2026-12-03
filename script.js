{
  id: 1,
  name: "White Tiger Heritage Rugby Polo",
  category: "T-shirts",
  price: 50,
  kind: "tee",
  tone: "Navy & White",
  image: "white-tiger-rugby-polo.png",
  desc: "Navy and white striped rugby polo featuring the White Tiger crest."
}
const money = n => "$" + n.toFixed(2);
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("backdrop");
const modal = document.getElementById("productModal");
const modalBackdrop = document.getElementById("modalBackdrop");
let cart = JSON.parse(localStorage.getItem("whiteTigerCart") || "[]");
let selectedProduct = null;

function art(kind, extra="") { return `<div class="product-art ${kind} ${extra}"><span class="art-label">WHITE TIGER / 001</span></div>`; }
function renderProducts(filter="All") {
  const shown = filter === "All" ? products : products.filter(p=>p.category===filter);
  grid.innerHTML = shown.map(p=>`<article class="product-card" data-id="${p.id}">
    ${art(p.kind)}
    <div class="product-meta"><div><div class="product-name">${p.name}</div><div class="product-category">${p.category} · ${p.tone}</div></div><div class="product-price">${money(p.price)}</div></div>
    <button class="quick-add" data-id="${p.id}">VIEW PRODUCT +</button>
  </article>`).join("");
  grid.querySelectorAll(".product-card").forEach(card=>card.addEventListener("click",()=>openProduct(+card.dataset.id)));
}
document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest("[data-filter]"); if(!b)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));
  renderProducts(b.dataset.filter);
});
function openProduct(id) {
  selectedProduct=products.find(p=>p.id===id);
  document.getElementById("modalArt").className=`modal-art product-art ${selectedProduct.kind}`;
  document.getElementById("modalCategory").textContent=selectedProduct.category.toUpperCase()+" / "+selectedProduct.tone;
  document.getElementById("modalName").textContent=selectedProduct.name;
  document.getElementById("modalPrice").textContent=money(selectedProduct.price);
  document.getElementById("modalDescription").textContent=selectedProduct.desc;
  document.getElementById("sizeSelect").value="";
  modal.classList.add("show"); modalBackdrop.classList.add("show");
}
function closeProduct(){modal.classList.remove("show");modalBackdrop.classList.remove("show")}
document.getElementById("closeModal").onclick=closeProduct;
modalBackdrop.onclick=closeProduct;
document.getElementById("addToCart").onclick=()=>{
  const size=document.getElementById("sizeSelect").value;
  if(!size){toast("Please select a size first.");return}
  addItem(selectedProduct.id,size);closeProduct();openCart();toast("Added to your bag.");
};
function addItem(id,size){
  const existing=cart.find(x=>x.id===id&&x.size===size);
  if(existing)existing.qty++;else cart.push({id,size,qty:1});
  saveCart();
}
function saveCart(){localStorage.setItem("whiteTigerCart",JSON.stringify(cart));renderCart()}
function renderCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  const total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("subtotal").textContent=money(total);
  const target=document.getElementById("cartItems");
  if(!cart.length){target.innerHTML='<div class="empty-cart">Your bag is currently empty.<br><a href="#shop" id="continueShopping">Explore the collection ↗</a></div>';return}
  target.innerHTML=cart.map((x,i)=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div class="cart-thumb">WT</div><div><div class="cart-product-name">${p.name}</div><div class="cart-product-detail">SIZE: ${x.size} · ${money(p.price)}</div><div class="quantity"><button data-action="minus" data-index="${i}">−</button><span>${x.qty}</span><button data-action="plus" data-index="${i}">+</button></div><button class="remove-item" data-action="remove" data-index="${i}">REMOVE</button></div><div class="cart-row-price">${money(p.price*x.qty)}</div></div>`}).join("");
}
document.getElementById("cartItems").addEventListener("click",e=>{
  const b=e.target.closest("[data-action]");if(!b)return;
  const i=+b.dataset.index, action=b.dataset.action;
  if(action==="plus")cart[i].qty++;
  if(action==="minus"){cart[i].qty--;if(cart[i].qty<=0)cart.splice(i,1)}
  if(action==="remove")cart.splice(i,1);
  saveCart();
});
function openCart(){cartDrawer.classList.add("open");backdrop.classList.add("show");cartDrawer.setAttribute("aria-hidden","false")}
function closeCart(){cartDrawer.classList.remove("open");backdrop.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true")}
document.getElementById("openCart").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
backdrop.onclick=closeCart;
document.getElementById("continueShopping").addEventListener?.("click",closeCart);
document.getElementById("checkoutButton").onclick=()=>{
  if(!cart.length){toast("Your bag is empty.");return}
  const summary=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `${p.name} / ${x.size} × ${x.qty} — ${money(p.price*x.qty)}`}).join("\n");
  const total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);
  alert("WHITE TIGER — ORDER SUMMARY\n\n"+summary+"\n\nSubtotal: "+money(total)+"\n\nThis is a demo storefront. To accept real orders, connect a payment provider and configure shipping, taxes, and order fulfillment.");
};
let toastTimer;
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
renderProducts();renderCart();
