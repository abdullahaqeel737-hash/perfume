if(!localStorage.getItem('currentUser')){
    window.location.href='signup.html';
}

function loadOrder(){
    const product=JSON.parse(localStorage.getItem('order')||'{}');
    if(product.id){
        document.getElementById('orderItem').innerHTML=`
            <div class="order-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h4>${product.name}</h4>
                    <p style="color:#d4af37;font-weight:bold">$${product.price}</p>
                </div>
            </div>
        `;
        document.getElementById('total').textContent=product.price;
    }
}

function placeOrder(){
    const name=document.getElementById('custName').value;
    const phone=document.getElementById('phone').value;
    const addr=document.getElementById('addr').value;
    const product=JSON.parse(localStorage.getItem('order')||'{}');
    
    if(!name||!phone||!addr){alert('Fill all fields!');return}
    
    const msg=`🛍️ NEW ORDER - LUXE FRAGRANCES

👤 Customer: ${name}
📱 Phone: ${phone}
🏠 Address: ${addr}

🎁 Product: ${product.name}
💰 Price: $${product.price}
💳 Payment: Cash on Delivery

Please confirm!`;

    window.open(`https://wa.me/923315535280?text=${encodeURIComponent(msg)}`,'_blank');
    localStorage.removeItem('order');
    alert('Order placed!');
    window.location.href='shop.html';
}

loadOrder();