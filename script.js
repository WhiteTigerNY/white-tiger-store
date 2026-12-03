const products = [
  {id:1,name:"Essential Pullover Hoodie",category:"Hoodies",price:88,kind:"hoodie",tone:"CORE BLACK",desc:"A clean everyday layer with a relaxed shape and considered details."},
  {id:2,name:"Studio Zip Hoodie",category:"Hoodies",price:98,kind:"hoodie",tone:"STONE",desc:"An easy zip-through layer designed for everyday rotation."},
  {id:3,name:"Heavyweight Logo Tee",category:"T-shirts",price:42,kind:"tee",tone:"WASHED BLACK",desc:"A substantial cotton tee with a minimal White Tiger mark."},
  {id:4,name:"Everyday Box Tee",category:"T-shirts",price:38,kind:"tee",tone:"BONE",desc:"A versatile relaxed-fit tee for a clean daily uniform."},
  {id:5,name:"Relaxed Sweatpant",category:"Sweatpants",price:78,kind:"pants",tone:"CORE BLACK",desc:"Comfort-led sweatpants with a relaxed straight-leg silhouette."},
  {id:6,name:"Uniform Denim",category:"Jeans",price:96,kind:"jeans",tone:"INDIGO",desc:"A timeless denim shape built to work with the rest of your wardrobe."},
  {id:7,name:"Everyday Short",category:"Shorts",price:54,kind:"shorts",tone:"GRAPHITE",desc:"An easy short with a clean finish and comfortable fit."},
  {id:8,name:"Minimal Coach Jacket",category:"Jackets",price:118,kind:"jacket",tone:"CORE BLACK",desc:"A lightweight outer layer with understated, versatile styling."},
  {id:9,name:"WT Logo Cap",category:"Accessories",price:32,kind:"accessory",tone:"BLACK",desc:"A simple finishing piece with an understated embroidered mark."},
  {id:10,name:"Everyday Tote",category:"Accessories",price:28,kind:"accessory",tone:"NATURAL",desc:"A practical carryall for everyday essentials."},
  {id:11,name:"Track Jacket",category:"Jackets",price:110,kind:"jacket",tone:"STONE",desc:"A modern track layer with a streamlined silhouette."},
  {id:12,name:"Utility Short",category:"Shorts",price:58,kind:"shorts",tone:"STONE",desc:"A versatile warm-weather staple with a clean utility feel."}
];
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
