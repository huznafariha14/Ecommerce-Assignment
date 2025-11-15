import { validateRegisterForm, validateLoginForm, isValidEmail } from './validation.js';

document.addEventListener('DOMContentLoaded', ()=>{
  // simple SPA navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(a => a.addEventListener('click', (e)=>{
    e.preventDefault();
    const target = a.dataset.target;
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    const el = document.getElementById(target);
    if(el) el.classList.add('active');
    navLinks.forEach(n=>n.classList.remove('active'));
    a.classList.add('active');
  }));

  // Sample data
  const sampleProducts = [
  {id:1, name:'Phone Model A', price:299},
  {id:2, name:'Laptop B', price:999},
  {id:3, name:'Headphones C', price:59}
];
const sampleOrders = [
  {id:'ORD1001', items:2, total:358, status:'Shipped'},
  {id:'ORD1002', items:1, total:999, status:'Processing'}
];
const sampleWishlist = [
  {id:2, name:'Laptop B', price:999}
];
let reviews = [
  {name:'Alice', text:'Great product!'}
];

function renderProducts(){
  const container = document.getElementById('productList');
  container.innerHTML = '';
  sampleProducts.forEach(p=>{
    const el = document.createElement('div'); el.className='product';
    el.innerHTML = `<h3>${p.name}</h3><p class='small'>$${p.price}</p><a href='#' class='button-inline' data-id='${p.id}'>Add to Wishlist</a>`;
    container.appendChild(el);
  });
}

function renderOrders(){
  const c = document.getElementById('ordersList'); c.innerHTML='';
  sampleOrders.forEach(o=>{
    const d = document.createElement('div'); d.className='list-item';
    d.innerHTML=`<strong>${o.id}</strong> - ${o.items} items - $${o.total} - <em>${o.status}</em>`;
    c.appendChild(d);
  });
}

function renderWishlist(){
  const c = document.getElementById('wishlistItems'); c.innerHTML='';
  sampleWishlist.forEach(w=>{
    const d = document.createElement('div'); d.className='list-item';
    d.innerHTML=`<strong>${w.name}</strong> - $${w.price}`;
    c.appendChild(d);
  });
}

function renderReviews(){
  const c = document.getElementById('reviewsList'); c.innerHTML='';
  reviews.forEach(r=>{
    const d = document.createElement('div'); d.className='list-item';
    d.innerHTML=`<strong>${r.name}</strong><p>${r.text}</p>`;
    c.appendChild(d);
  });
}

renderProducts(); renderOrders(); renderWishlist(); renderReviews();

// Form handlers
const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = {
    name: document.getElementById('regName').value,
    email: document.getElementById('regEmail').value,
    password: document.getElementById('regPassword').value,
    confirm: document.getElementById('regConfirm').value
  };
  const errs = validateRegisterForm(data);
  if(errs.length){
    alert('Registration errors:\n' + errs.join('\n'));
    return;
  }
  alert('Registered successfully (demo)');
  registerForm.reset();
});

const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = { email: document.getElementById('loginEmail').value, password: document.getElementById('loginPassword').value };
  const errs = validateLoginForm(data);
  if(errs.length){ alert('Login errors:\n'+errs.join('\n')); return; }
  alert('Login successful (demo)');
  loginForm.reset();
});

const reviewForm = document.getElementById('reviewForm');
reviewForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('reviewName').value || 'Anonymous';
  const text = document.getElementById('reviewText').value;
  reviews.unshift({name,text});
  renderReviews();
  reviewForm.reset();
  document.querySelectorAll('.nav-link').forEach(n=>n.classList.remove('active'));
  document.querySelector('[data-target="reviews"]').classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('reviews').classList.add('active');
});

// Report form
const reportForm = document.getElementById('reportForm');
reportForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Report sent. Thank you (demo)');
  reportForm.reset();
});

// Wishlist click handler (event delegation)
document.getElementById('productList').addEventListener('click', (e)=>{
  if(e.target.matches('[data-id]')){
    const id = Number(e.target.dataset.id);
    const prod = sampleProducts.find(p=>p.id===id);
    if(prod){ sampleWishlist.push({id:prod.id,name:prod.name,price:prod.price}); renderWishlist(); alert('Added to wishlist'); }
  }
});

// Simple accessibility: enable keyboard nav for links
document.querySelectorAll('a.button-inline').forEach(a=>a.setAttribute('tabindex','0'));

});
