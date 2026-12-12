const products = [
  {id:"p1",name:"The Sunday Bestie Box",category:"fabric",price:1499,collection:"friend1",tag:"Bestseller",desc:"A thoughtful mix of little fabric favourites for slow mornings and shared plans.",items:["Printed cotton pouch","Soft scrunchie set","Mini fabric journal cover","Personal note card"],image:"https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=1000&q=85"},
  {id:"p2",name:"Little Comforts Box",category:"fabric",price:1299,collection:"friend2",tag:"Thoughtful pick",desc:"Comforting everyday pieces, selected to make someone feel remembered.",items:["Soft scarf","Handmade eye mask","Cotton tote","Personal note card"],image:"https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1000&q=85"},
  {id:"p3",name:"The Cozy Afternoon Box",category:"food",price:1199,collection:"friend1",tag:"Bestseller",desc:"A little assortment for long conversations, movie nights and afternoon treats.",items:["Chocolate bites","Butter cookies","Tea sachets","Personal note card"],image:"https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85"},
  {id:"p4",name:"Sweet Little Celebration",category:"food",price:1599,collection:"friend3",tag:"New",desc:"A cheerful box of sweet treats for celebrating the little and big things.",items:["Assorted chocolates","Gourmet cookies","Caramel popcorn","Gift message card"],image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85"},
  {id:"p5",name:"Everyday Lovely Box",category:"fabric",price:999,collection:"friend3",tag:"Everyday favourite",desc:"Useful, pretty fabric essentials that bring a little joy to an ordinary day.",items:["Printed pouch","Scrunchie","Reusable fabric wrap","Personal note card"],image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=85"},
  {id:"p6",name:"A Little Treat Box",category:"food",price:899,collection:"friend2",tag:"Under ₹1,000",desc:"A small but lovely selection of treats to send just because.",items:["Chocolate bar","Mini cookie pack","Trail mix","Personal note card"],image:"https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=1000&q=85"},
  {id:"p7",name:"The Best Friend Bundle",category:"fabric",price:1899,collection:"friend1",tag:"Gift set",desc:"A coordinated collection of fabric accessories made for your favourite person.",items:["Printed scarf","Matching scrunchies","Zip pouch","Gift message card"],image:"https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=85"},
  {id:"p8",name:"Movie Night for Two",category:"food",price:1399,collection:"friend3",tag:"Share together",desc:"A box made for a cosy night in and one more episode.",items:["Caramel popcorn","Chocolate truffles","Cookies","Two drink sachets"],image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85"}
];

const friends = [
  {id:"friend1",name:"The Ananya Edit",short:"For the friend who turns ordinary days into little adventures.",story:"Inspired by spontaneous plans, long conversations and the kind of friendship that always makes room for one more memory.",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"},
  {id:"friend2",name:"The Meera Edit",short:"For the friend who makes everything feel a little calmer.",story:"Inspired by thoughtful gestures, cosy afternoons and a friendship that feels like coming home.",image:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85"},
  {id:"friend3",name:"The Riya Edit",short:"For the friend who brings the fun wherever she goes.",story:"Inspired by laughter, celebrations and all the little reasons to make an ordinary day special.",image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85"}
];
// Correct the intentionally editable demo image URL for collection two.
friends[1].image = "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85";

let cart = JSON.parse(localStorage.getItem("giftCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("giftWishlist") || "[]");
let activeQty = 1;
let activeFilter = "all";
let activeSort = "featured";

const app = document.getElementById("app");
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const save = () => {
  localStorage.setItem("giftCart", JSON.stringify(cart));
  localStorage.setItem("giftWishlist", JSON.stringify(wishlist));
  updateCounts();
};
function updateCounts(){
  document.getElementById("cartCount").textContent = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("wishlistCount").textContent = wishlist.length;
}
function toast(message){
  const el=document.getElementById("toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2200);
}
function productCard(p){
  return `<article class="product-card">
    <div class="product-image"><a href="#product/${p.id}"><img src="${p.image}" alt="${p.name}"></a>
      <button class="wish-button ${wishlist.includes(p.id)?"active":""}" onclick="toggleWish('${p.id}')" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button>
    </div>
    <div class="product-meta"><span class="category-label">${p.category==="fabric"?"The Fabric Edit":"The Food Edit"} ${p.tag?` · ${p.tag}`:""}</span>
      <h3><a href="#product/${p.id}">${p.name}</a></h3><span class="price">${money(p.price)}</span>
      <div class="product-actions"><button class="button button-outline" onclick="location.hash='#product/${p.id}'">View details</button><button class="button button-dark" onclick="addToCart('${p.id}',1)">Add to bag</button></div>
    </div>
  </article>`;
}
function renderHome(){
  app.innerHTML=`
  <section class="home-intro">
    <div class="intro-copy">
      <span class="hand-note">A little corner for your favourite people</span>
      <h1>Because she<br>deserves a <em>little</em><br>something.</h1>
      <p>Not just another gift box. A collection of things we'd pick for our own friends — useful, lovely, and chosen with a reason.</p>
      <a class="underlined-link" href="#category/all">Find her something <span>↗</span></a>
      <div class="intro-footnote">Made for the “this reminded me of you” moments.</div>
    </div>
    <div class="intro-picture-wrap">
      <div class="intro-picture"><img src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1400&q=85" alt="A thoughtfully wrapped gift"></div>
      <span class="photo-caption">wrapped with a little extra care</span>
      <span class="scribble-heart">♡</span>
    </div>
    <div class="intro-number">NO. 01 <span>—</span> THE GIFTING CLUB</div>
  </section>
  <section class="quick-edits container">
    <div class="quick-intro"><span class="eyebrow">Two little worlds</span><h2>What are we<br>in the mood for?</h2><p>Something to keep, or something to eat. Both say “I thought of you”.</p></div>
    <a class="edit-tile fabric-tile" href="#category/fabric"><img src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1200&q=85" alt="Fabric accessories"><span class="tile-index">01 / FABRIC</span><span class="tile-title">Things to keep <b>↗</b></span></a>
    <a class="edit-tile food-tile" href="#category/food"><img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85" alt="A sweet gift"><span class="tile-index">02 / FOOD</span><span class="tile-title">Things to eat <b>↗</b></span></a>
  </section>
  <section class="friendship-section personal-section" id="friendships"><div class="container">
    <div class="personal-heading"><div><span class="eyebrow">The people behind the parcels</span><h2>Three friends.<br>Three very different love languages.</h2></div><p>These are our people. Each collection starts with a friend in mind — her little habits, her favourite things, and all the reasons we love her.</p></div>
    <div class="friend-grid">${friends.map((f,i)=>`<a class="friend-card" href="#collection/${f.id}"><div class="friend-image"><img src="${f.image}" alt="${f.name} friendship collection"><span class="friend-index">0${i+1}</span></div><div class="friend-info"><span class="eyebrow">A collection for a friend</span><h3>${f.name}</h3><p>${f.short}</p><span class="text-link">Get to know this edit ↗</span></div></a>`).join("")}</div>
  </div></section>
  <section class="section favourites-section"><div class="container"><div class="favourites-heading"><div><span class="eyebrow">A few good ideas</span><h2>Currently in our good books.</h2></div><a class="underlined-link" href="#category/all">See everything ↗</a></div><div class="product-grid">${products.slice(0,4).map(productCard).join("")}</div></div></section>
  <section class="note-to-you" id="story"><div class="note-photo"><img src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85" alt="Friends sharing a moment"></div><div class="note-copy"><span class="hand-note">A note from the two of us</span><h2>We started with<br>our own people<br>in mind.</h2><p>We are two friends who believe gifting shouldn't feel like a task on a to-do list. It should feel personal. So we started putting together boxes we'd genuinely be excited to give — with a little story tucked into every one.</p><a class="underlined-link" href="#friendships">Meet the friendships ↗</a><span class="note-signoff">With love, always. <b>♡</b></span></div></section>`;
}

function renderCategory(type){
  const title=type==="fabric"?"The Fabric Edit":type==="food"?"The Food Edit":"All Gift Boxes";
  const intro=type==="fabric"?"Thoughtful fabric finds, little everyday favourites and soft details.":type==="food"?"Delicious little treats, cosy favourites and gifts made to be shared.":"Explore thoughtfully curated boxes for your favourite people.";
  let list=products.filter(p=>type==="all"||p.category===type);
  if(activeFilter!=="all") list=list.filter(p=>p.collection===activeFilter);
  if(activeSort==="low") list.sort((a,b)=>a.price-b.price);
  if(activeSort==="high") list.sort((a,b)=>b.price-a.price);
  app.innerHTML=`<section class="page-intro"><div class="container"><div class="breadcrumb"><a href="#home">Home</a> / ${title}</div><span class="eyebrow">Curated with love</span><h1>${title}</h1><p>${intro}</p></div></section>
  <section class="section"><div class="container"><div class="toolbar"><div class="filters"><button class="filter-btn ${activeFilter==="all"?"active":""}" onclick="setFilter('all','${type}')">All gifts</button>${friends.map(f=>`<button class="filter-btn ${activeFilter===f.id?"active":""}" onclick="setFilter('${f.id}','${type}')">${f.name.replace("The ","").replace(" Edit","")}</button>`).join("")}</div><select aria-label="Sort products" onchange="setSort(this.value,'${type}')"><option value="featured" ${activeSort==="featured"?"selected":""}>Featured</option><option value="low" ${activeSort==="low"?"selected":""}>Price: low to high</option><option value="high" ${activeSort==="high"?"selected":""}>Price: high to low</option></select></div>
  <p>${list.length} thoughtfully curated gift${list.length===1?"":"s"}</p><div class="product-grid">${list.length?list.map(productCard).join(""):"<p>No products in this collection yet.</p>"}</div></div></section>`;
}
function setFilter(value,type){activeFilter=value;renderCategory(type);}
function setSort(value,type){activeSort=value;renderCategory(type);}
function renderCollection(id){
  const f=friends.find(x=>x.id===id); if(!f){renderHome();return;}
  const list=products.filter(p=>p.collection===id);
  app.innerHTML=`<section class="container"><div class="breadcrumb" style="padding-top:25px"><a href="#home">Home</a> / <a href="#friendships">Friendship Collections</a> / ${f.name}</div>
    <div class="collection-hero"><img src="${f.image}" alt="${f.name}"><div class="collection-story"><span class="eyebrow">A friendship collection</span><h1>${f.name}</h1><p>${f.story}</p><p>${f.short}</p><a href="#category/all" class="button button-outline">Explore all gifts</a></div></div>
    </section><section class="section friendship-section"><div class="container"><div class="section-heading"><span class="eyebrow">Made from our little world</span><h2>Things we'd pick for each other.</h2><p>Explore the products in this friendship edit.</p></div><div class="filters" style="justify-content:center;margin-bottom:28px"><button class="filter-btn active" onclick="filterCollection('all','${id}',this)">All</button><button class="filter-btn" onclick="filterCollection('fabric','${id}',this)">Fabric</button><button class="filter-btn" onclick="filterCollection('food','${id}',this)">Food</button></div><div class="product-grid" id="collectionProducts">${list.map(productCard).join("")}</div></div></section>`;
}
function filterCollection(category,id,btn){
  document.querySelectorAll(".filters .filter-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const list=products.filter(p=>p.collection===id&&(category==="all"||p.category===category));
  document.getElementById("collectionProducts").innerHTML=list.map(productCard).join("")||"<p>No products in this edit yet.</p>";
}
function renderProduct(id){
  const p=products.find(x=>x.id===id);if(!p){renderHome();return;}activeQty=1;
  app.innerHTML=`<section class="container"><div class="breadcrumb" style="padding-top:25px"><a href="#home">Home</a> / <a href="#category/${p.category}">${p.category==="fabric"?"Fabric Gifts":"Food Gifts"}</a> / ${p.name}</div>
  <div class="detail-layout"><div><img class="detail-main-image" src="${p.image}" alt="${p.name}"></div><div class="detail-info"><span class="eyebrow">${p.category==="fabric"?"The Fabric Edit":"The Food Edit"}</span><h1>${p.name}</h1><div class="price">${money(p.price)}</div><p>${p.desc}</p><label>What's inside</label><ul>${p.items.map(i=>`<li style="font-size:13px;color:#82766b;margin:8px 0">${i}</li>`).join("")}</ul>
  <label for="giftMessage">Add a personal message</label><textarea id="giftMessage" class="field" placeholder="Write a little note for your favourite person..."></textarea>
  <label for="wrapOption">Gift wrapping</label><select id="wrapOption" class="field"><option value="Standard">Standard gift wrap — included</option><option value="Premium">Premium ribbon wrap — +₹99</option></select>
  <div class="quantity-row"><strong style="font-size:11px">Quantity</strong><div class="qty-control"><button onclick="changeQty(-1)">−</button><span id="detailQty">1</span><button onclick="changeQty(1)">+</button></div></div>
  <button class="button button-dark" onclick="addDetailToCart('${p.id}')">Add to bag — ${money(p.price)}</button><p style="font-size:11px">Thoughtfully packed and ready to make someone's day.</p></div></div></section>
  <section class="section" style="background:var(--ivory)"><div class="container"><div class="section-heading"><span class="eyebrow">You might also like</span><h2>More thoughtful finds</h2></div><div class="product-grid">${products.filter(x=>x.id!==p.id).slice(0,4).map(productCard).join("")}</div></div></section>`;
}
function changeQty(n){activeQty=Math.max(1,activeQty+n);document.getElementById("detailQty").textContent=activeQty;}
function addToCart(id,qty=1,options={}) {
  const existing=cart.find(x=>x.id===id&&x.message===(options.message||"")&&x.wrap===(options.wrap||"Standard"));
  if(existing)existing.qty+=qty;else cart.push({id,qty,message:options.message||"",wrap:options.wrap||"Standard"});
  save();toast("Added to your bag ♡");
}
function addDetailToCart(id){
  const message=document.getElementById("giftMessage").value;
  const wrap=document.getElementById("wrapOption").value;
  addToCart(id,activeQty,{message,wrap});
}
function toggleWish(id){
  wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();
  toast(wishlist.includes(id)?"Added to wishlist ♡":"Removed from wishlist");
  const hash=location.hash;if(hash==="#wishlist")renderWishlist();
  else if(hash.startsWith("#category/"))renderCategory(hash.split("/")[1]);
  else if(hash==="#home")renderHome();
}
function renderCart(){
  if(!cart.length){app.innerHTML=`<section class="container section"><div class="empty-state"><div class="success-mark">♡</div><h2>Your bag is waiting for something lovely.</h2><p>You haven't added any gifts yet.</p><a class="button button-dark" href="#category/all">Explore gift boxes</a></div></section>`;return;}
  const subtotal=cart.reduce((s,i)=>{const p=products.find(x=>x.id===i.id);return s+(p?p.price*i.qty:0)+(i.wrap==="Premium"?99*i.qty:0);},0);
  app.innerHTML=`<section class="container"><div class="page-intro" style="background:transparent"><span class="eyebrow">Almost there</span><h1>Your gift bag</h1><p>A little thoughtfulness is on its way.</p></div><div class="cart-layout"><div>${cart.map((item,index)=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.category==="fabric"?"Fabric gift":"Food gift"} · ${item.wrap==="Premium"?"Premium wrap":"Standard wrap"}</p>${item.message?`<p>Message: ${item.message}</p>`:""}<div class="qty-control"><button onclick="updateCartQty(${index},-1)">−</button><span>${item.qty}</span><button onclick="updateCartQty(${index},1)">+</button></div><button class="remove-link" onclick="removeCartItem(${index})">Remove</button></div><strong>${money(p.price*item.qty+(item.wrap==="Premium"?99*item.qty:0))}</strong></div>`;}).join("")}</div><aside class="summary"><h3>Order summary</h3><div class="summary-line"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="summary-line"><span>Delivery</span><span>Calculated later</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(subtotal)}</span></div><a class="button button-dark" href="#checkout">Continue to checkout</a><a class="button button-outline" href="#category/all" style="width:100%;margin-top:10px">Continue shopping</a></aside></div></section>`;
}
function updateCartQty(index,n){cart[index].qty=Math.max(1,cart[index].qty+n);save();renderCart();}
function removeCartItem(index){cart.splice(index,1);save();renderCart();}
function renderWishlist(){
  const list=products.filter(p=>wishlist.includes(p.id));
  app.innerHTML=`<section class="container section"><div class="section-heading"><span class="eyebrow">Saved with love</span><h1>Your wishlist</h1><p>Gifts you've had your eye on.</p></div>${list.length?`<div class="product-grid">${list.map(productCard).join("")}</div>`:`<div class="empty-state"><h2>No saved gifts just yet.</h2><p>Tap the heart on a product to keep it here.</p><a class="button button-dark" href="#category/all">Find a gift</a></div>`}</section>`;
}
function renderCheckout(){
  if(!cart.length){renderCart();return;}
  const subtotal=cart.reduce((s,i)=>{const p=products.find(x=>x.id===i.id);return s+p.price*i.qty+(i.wrap==="Premium"?99*i.qty:0);},0);
  app.innerHTML=`<section class="container"><div class="page-intro" style="background:transparent"><span class="eyebrow">The thoughtful part</span><h1>Delivery details</h1><p>Tell us where this little surprise should go.</p></div><form id="checkoutForm" class="cart-layout"><div><h3>Recipient & delivery details</h3><div class="form-grid"><div class="form-field"><label>Your name</label><input class="field" required placeholder="Your name"></div><div class="form-field"><label>Your email</label><input class="field" type="email" required placeholder="you@example.com"></div><div class="form-field"><label>Recipient name</label><input class="field" required placeholder="Who is this gift for?"></div><div class="form-field"><label>Recipient phone</label><input class="field" required type="tel" placeholder="Phone number"></div><div class="form-field full"><label>Delivery address</label><textarea class="field" required placeholder="House number, street, area, city, PIN code"></textarea></div><div class="form-field"><label>Preferred delivery date</label><input class="field" type="date"></div><div class="form-field"><label>Gift message (optional)</label><input class="field" placeholder="A little note for them"></div></div></div><aside class="summary"><h3>Your order</h3>${cart.map(i=>{const p=products.find(x=>x.id===i.id);return `<div class="summary-line"><span>${p.name} × ${i.qty}</span><span>${money(p.price*i.qty)}</span></div>`;}).join("")}<div class="summary-line summary-total"><span>Total</span><span>${money(subtotal)}</span></div><button class="button button-dark" type="submit">Place demo order</button><p style="font-size:10px">This is a prototype. No payment will be collected.</p></aside></form></section>`;
  document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();cart=[];save();location.hash="#success";});
}
function renderSuccess(){app.innerHTML=`<section class="container section"><div class="empty-state"><div class="success-mark">✓</div><span class="eyebrow">A little happiness is on its way</span><h1>Thank you!</h1><p>Your demo order has been placed successfully. Imagine the smile when your gift arrives.</p><a class="button button-dark" href="#home">Back to home</a></div></section>`;}
function renderSearch(query){
  const list=products.filter(p=>(p.name+" "+p.desc+" "+p.category).toLowerCase().includes(query.toLowerCase()));
  app.innerHTML=`<section class="container section"><div class="section-heading"><span class="eyebrow">Find something thoughtful</span><h1>Search results</h1><p>Showing results for “${escapeHtml(query)}”</p></div><div class="product-grid">${list.length?list.map(productCard).join(""):"<p>No gifts found. Try another search.</p>"}</div></section>`;
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function route(){
  const hash=decodeURIComponent(location.hash||"#home");
  document.getElementById("mainNav").classList.remove("open");
  if(hash==="#home"||hash==="#")renderHome();
  else if(hash.startsWith("#category/")){activeFilter="all";activeSort="featured";renderCategory(hash.split("/")[1]);}
  else if(hash.startsWith("#collection/"))renderCollection(hash.split("/")[1]);
  else if(hash.startsWith("#product/"))renderProduct(hash.split("/")[1]);
  else if(hash==="#cart")renderCart();
  else if(hash==="#wishlist")renderWishlist();
  else if(hash==="#checkout")renderCheckout();
  else if(hash==="#success")renderSuccess();
  else if(hash==="#friendships"){renderHome();setTimeout(()=>document.getElementById("friendships")?.scrollIntoView(),50);}
  else if(hash==="#story"){renderHome();setTimeout(()=>document.getElementById("story")?.scrollIntoView(),50);}
  else if(hash==="#contact"||hash==="#faq"||hash==="#instagram"){renderHome();toast("This section can be connected when the brand details are ready.");}
  updateCounts();
}
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.getElementById("searchToggle").addEventListener("click",()=>document.getElementById("searchPanel").classList.toggle("hidden"));
document.getElementById("searchButton").addEventListener("click",()=>{const q=document.getElementById("searchInput").value.trim();if(q){location.hash="#search";renderSearch(q);}});
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchButton").click();});
window.addEventListener("hashchange",route);
updateCounts();route();
