const catalogue = [
  {sku:"48778",title:"Electron Microscopy for Beginners",price:699},
  {sku:"48775",title:"Electron Microscopy in Life Sciences",price:749},
  {sku:"EM-PHARMA-V3",title:"Electron Microscopy in Pharmaceuticals",price:735},
  {sku:"48790",title:"Turning Points",price:649},
  {sku:"48833",title:"Rules Before Profits",price:399},
  {sku:"48837",title:"The Decision Overload Economy",price:499},
  {sku:"48842",title:"The Forgotten Trunk",price:249},
  {sku:"48858",title:"Kaaneyaada Gurutugalu",price:299}
];
const cart = new Map();
const money = value => "₹" + value.toLocaleString("en-IN");
const list = document.getElementById("book-list");
const cartItems = document.getElementById("cart-items");
function renderBooks(filter="") {
  list.innerHTML="";
  catalogue.filter(b=>b.title.toLowerCase().includes(filter.toLowerCase())).forEach(book=>{
    const card=document.createElement("article"); card.className="book-card";
    const info=document.createElement("div"); const title=document.createElement("h4"); title.textContent=book.title;
    const price=document.createElement("p"); price.textContent=money(book.price);
    const add=document.createElement("button"); add.type="button"; add.textContent="Add +";
    add.addEventListener("click",()=>{cart.set(book.sku,(cart.get(book.sku)||0)+1);renderCart();});
    info.append(title,price);card.append(info,add);list.append(card);
  });
}
function renderCart(){
  cartItems.innerHTML="";
  let count=0,total=0;
  cart.forEach((qty,sku)=>{
    const b=catalogue.find(x=>x.sku===sku);count+=qty;total+=qty*b.price;
    const row=document.createElement("div");row.className="cart-line";
    const info=document.createElement("div");const title=document.createElement("strong");title.textContent=b.title;
    const amount=document.createElement("small");amount.textContent=money(b.price)+" each";
    info.append(title,amount);
    const controls=document.createElement("div");controls.className="qty-controls";
    const minus=document.createElement("button");minus.textContent="−";minus.setAttribute("aria-label","Decrease quantity");
    minus.onclick=()=>{if(qty===1)cart.delete(sku);else cart.set(sku,qty-1);renderCart();};
    const number=document.createElement("span");number.textContent=qty;
    const plus=document.createElement("button");plus.textContent="+";plus.setAttribute("aria-label","Increase quantity");
    plus.onclick=()=>{cart.set(sku,qty+1);renderCart();};
    controls.append(minus,number,plus);row.append(info,controls);cartItems.append(row);
  });
  if(!count)cartItems.innerHTML='<div class="empty-cart">Your selected books will appear here.</div>';
  document.getElementById("cart-count").textContent=count;
  document.getElementById("subtotal").textContent=money(total);
  document.getElementById("total").textContent=money(total);
}
document.getElementById("book-search").addEventListener("input",e=>renderBooks(e.target.value));
document.querySelectorAll(".channel").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".channel").forEach(x=>x.classList.toggle("active",x===button));
  document.getElementById("remote-fields").hidden=button.dataset.channel!=="REMOTE";
}));
renderBooks();renderCart();