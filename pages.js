
"use strict";
document.addEventListener("DOMContentLoaded", () => {
 const products=[
  {id:"caramel-latte",name:"Caramel Cloud Latte",category:"coffee",description:"Espresso, silky steamed milk and a gentle swirl of caramel.",price:190,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"},
  {id:"iced-mocha",name:"Midnight Iced Mocha",category:"cold",description:"Double espresso, cocoa and chilled milk over ice.",price:210,image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85"},
  {id:"croissant",name:"Butter Me Up Croissant",category:"bakery",description:"A golden, flaky croissant made with rich butter.",price:130,image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85"},
  {id:"flat-white",name:"The Gentle Flat White",category:"coffee",description:"A double shot softened with beautifully textured milk.",price:170,image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85"},
  {id:"berry-cooler",name:"Berry Blush Cooler",category:"cold",description:"A bright, refreshing blend of berries and citrus.",price:180,image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=900&q=85"},
  {id:"cinnamon-roll",name:"Sunday Cinnamon Roll",category:"bakery",description:"Soft swirls of cinnamon with a delicate sweet glaze.",price:150,image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85"},
  {id:"matcha",name:"Soft Matcha Latte",category:"tea",description:"Earthy matcha whisked smooth with your choice of milk.",price:200,image:"https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85"},
  {id:"chai",name:"Slow Sunday Chai",category:"tea",description:"A comforting cup with warming spices and milk.",price:140,image:"https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85"}
 ];
 const readCart=()=>{try{return JSON.parse(localStorage.getItem("brewBloomCart")||"[]")}catch(e){return []}};
 const saveCart=cart=>{localStorage.setItem("brewBloomCart",JSON.stringify(cart));updateCount()};
 const updateCount=()=>{const el=document.querySelector("#cartCount");if(el)el.textContent=readCart().reduce((n,x)=>n+Number(x.quantity||0),0)};
 const add=(id)=>{const p=products.find(x=>x.id===id);if(!p)return;const cart=readCart();const found=cart.find(x=>x.id===id);if(found)found.quantity++;else cart.push({id:p.id,name:p.name,price:p.price,image:p.image,quantity:1});saveCart(cart)};
 updateCount();
 const grid=document.querySelector("#menuGrid"),search=document.querySelector("#menuSearch"),status=document.querySelector("#menuStatus");
 let filter="all",selected=null;
 function renderMenu(){if(!grid)return;const q=(search?.value||"").trim().toLowerCase();const shown=products.filter(p=>(filter==="all"||p.category===filter)&&(p.name+" "+p.description).toLowerCase().includes(q));
 grid.innerHTML=shown.map(p=>`<article class="menu-product"><img src="${p.image}" alt="${p.name}" loading="lazy"><h3>${p.name}</h3><p>${p.description}</p><div class="menu-product-foot"><strong>₹${p.price}</strong><button class="small-action" data-view="${p.id}">View details</button><button class="small-action" data-add="${p.id}">Add +</button></div></article>`).join("");
 if(status)status.textContent=shown.length?`${shown.length} lovely ${shown.length===1?"pick":"picks"} to explore.`:"No menu items match. Try another search.";
 }
 if(grid){renderMenu();search?.addEventListener("input",renderMenu);document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{filter=btn.dataset.filter;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));renderMenu()}));
 grid.addEventListener("click",e=>{const addBtn=e.target.closest("[data-add]"),viewBtn=e.target.closest("[data-view]");if(addBtn){add(addBtn.dataset.add);addBtn.textContent="Added ✓";setTimeout(()=>addBtn.textContent="Add +",900)}if(viewBtn){selected=products.find(p=>p.id===viewBtn.dataset.view);if(selected){document.querySelector("#modalImage").src=selected.image;document.querySelector("#modalImage").alt=selected.name;document.querySelector("#modalTitle").textContent=selected.name;document.querySelector("#modalDescription").textContent=selected.description;document.querySelector("#modalPrice").textContent=`₹${selected.price}`;document.querySelector("#productModal").hidden=false}}});
 }
 const modal=document.querySelector("#productModal");document.querySelector("#modalClose")?.addEventListener("click",()=>modal.hidden=true);modal?.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true});document.querySelector("#modalAdd")?.addEventListener("click",()=>{if(selected)add(selected.id);modal.hidden=true});
 const cartBox=document.querySelector("#cartContents");
 function renderCart(){if(!cartBox)return;const cart=readCart();if(!cart.length){cartBox.innerHTML='<div class="cart-empty"><h2>Your bag is taking a little breather.</h2><p>There are plenty of lovely things waiting on the menu.</p><a class="button button-dark" href="menu.html">Explore the menu ↗</a></div>';document.querySelector("#cartSummary").hidden=true;return}
 document.querySelector("#cartSummary").hidden=false;cartBox.innerHTML=cart.map(item=>`<article class="cart-item"><img src="${item.image}" alt="${item.name}"><div><h3>${item.name}</h3><p>₹${Number(item.price).toFixed(0)} each</p><div class="quantity-control"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><div><strong>₹${item.price*item.quantity}</strong><br><button class="remove-item" data-remove="${item.id}">Remove</button></div></article>`).join("");
 const total=cart.reduce((n,x)=>n+x.price*x.quantity,0);document.querySelector("#cartSubtotal").textContent=`₹${total}`;document.querySelector("#cartTotal").textContent=`₹${total}`;
 }
 cartBox?.addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");let cart=readCart();if(q){const item=cart.find(x=>x.id===q.dataset.qty);if(item)item.quantity+=Number(q.dataset.change);cart=cart.filter(x=>x.quantity>0)}if(r)cart=cart.filter(x=>x.id!==r.dataset.remove);saveCart(cart);renderCart()});renderCart();
 document.querySelector("#checkoutButton")?.addEventListener("click",()=>{const msg=document.querySelector("#checkoutMessage");if(msg)msg.textContent=readCart().length?"Thanks! This demo is ready for café pickup checkout, but payment is not enabled.":"Your bag is empty."});
 const date=document.querySelector("#reservationDate");if(date){const today=new Date();date.min=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`}
 function demoForm(id,msgId,text){const form=document.querySelector("#"+id),msg=document.querySelector("#"+msgId);form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;msg.textContent=text;form.reset();if(date)date.min=new Date().toISOString().slice(0,10)})}
 demoForm("reservationForm","reservationMessage","Thank you! Your reservation request is noted in this demo. The café would contact you to confirm.");demoForm("contactForm","contactMessage","Thanks for your note! This demo does not send messages, but your form is working.");
});
