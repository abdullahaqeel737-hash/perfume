const products=[
    {id:1,name:"Chanel No. 5",price:150,image:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=400"},
    {id:2,name:"Dior Sauvage",price:120,image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400"},
    {id:3,name:"Tom Ford Black Orchid",price:180,image:"https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400"},
    {id:4,name:"Creed Aventus",price:300,image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400"},
    {id:5,name:"YSL Black Opium",price:140,image:"https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?w=400"},
    {id:6,name:"Victoria's Secret Mist",price:35,image:"https://www.catchnpack.pk/wp-content/uploads/2024/11/VICTORIA-SECRET-ROSE-TWILIGHT-W-BODY-MIST-250ML.png"}
];

if(!localStorage.getItem('currentUser')){
    window.location.href='signup.html';
}

function loadProducts(){
    document.getElementById('products').innerHTML=products.map(p=>`
        <div class="product">
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <div class="price">$${p.price}</div>
                <button class="btn" onclick="buyNow(${p.id})">Buy Now</button>
            </div>
        </div>
    `).join('');
}

function buyNow(id){
    const product=products.find(p=>p.id===id);
    localStorage.setItem('order',JSON.stringify(product));
    window.location.href='checkout.html';
}

function logout(){
    localStorage.removeItem('currentUser');
    window.location.href='signup.html';
}

function contactWhatsApp(){
    window.open('https://wa.me/923315535280?text=Hello! I am interested in your perfumes.','_blank');
}

loadProducts();