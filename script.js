document.addEventListener("DOMContentLoaded", function() {
    
    // HTML ਵਿੱਚੋਂ ਇਨਪੁਟ ਬਾਕਸ ਅਤੇ ਪੈਸੇ ਵਾਲੀਆਂ ਥਾਵਾਂ ਲੱਭ ਰਹੇ ਹਾਂ
    const phulkariQty = document.getElementById("phulkari-qty");
    const juttiQty = document.getElementById("jutti-qty");
    
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartTax = document.getElementById("cart-tax");
    const cartTotal = document.getElementById("cart-total");

    // ਪ੍ਰੋਡਕਟਸ ਦੇ ਅਸਲੀ ਰੇਟ (Prices)
    const pricePhulkari = 2499;
    const priceJutti = 1299;

    // ਇਹ ਫੰਕਸ਼ਨ ਕੁੱਲ ਪੈਸੇ (Total) ਕੈਲਕੁਲੇਟ ਕਰੇਗਾ
    function updateCartTotals() {
        if (!phulkariQty || !juttiQty) return; // ਜੇ ਪੇਜ ਤੇ ਡੱਬੇ ਨਹੀਂ ਹਨ ਤਾਂ ਕੁਝ ਨਾ ਕਰੋ

        // quantity ਲਵੋ (ਜੇ ਕੁਝ ਨਹੀਂ ਲਿਖਿਆ ਤਾਂ 1 ਮੰਨੋ)
        let qtyP = parseInt(phulkariQty.value) || 1;
        let qtyJ = parseInt(juttiQty.value) || 1;

        // ਪੈਸਿਆਂ ਦਾ ਹਿਸਾਬ
        let subtotal = (qtyP * pricePhulkari) + (qtyJ * priceJutti);
        let tax = subtotal * 0.05; // 5% ਟੈਕਸ
        let total = subtotal + tax;

        // ਪੇਜ ਉੱਤੇ ਨਵੇਂ ਪੈਸੇ ਅਪਡੇਟ ਕਰੋ (ਕੌਮੇ ਲਗਾ ਕੇ)
        if (cartSubtotal) cartSubtotal.innerText = "₹" + subtotal.toLocaleString('en-IN');
        if (cartTax) cartTax.innerText = "₹" + Math.round(tax).toLocaleString('en-IN');
        if (cartTotal) cartTotal.innerText = "₹" + Math.round(total).toLocaleString('en-IN');
    }

    // --- ਫੁਲਕਾਰੀ ਦੀ ਸੈਟਿੰਗ ---
    if (phulkariQty) {
        // ਪਹਿਲਾਂ ਸੇਵ ਕੀਤੀ quantity ਲਿਆਓ, ਨਹੀਂ ਤਾਂ 1 ਰੱਖੋ
        phulkariQty.value = localStorage.getItem("phulkariQty") || 1;
        
        // ਜਦੋਂ ਵੀ ਨੰਬਰ ਬਦਲੇਗਾ, ਸੇਵ ਕਰੋ ਅਤੇ ਪੈਸੇ ਅਪਡੇਟ ਕਰੋ
        phulkariQty.addEventListener("input", function() {
            if (this.value < 1) this.value = 1; // 1 ਤੋਂ ਘੱਟ ਨਾ ਹੋਵੇ
            localStorage.setItem("phulkariQty", this.value);
            updateCartTotals();
        });
    }

    // --- ਜੁੱਤੀ ਦੀ ਸੈਟਿੰਗ ---
    if (juttiQty) {
        // ਪਹਿਲਾਂ ਸੇਵ ਕੀਤੀ quantity ਲਿਆਓ, ਨਹੀਂ ਤਾਂ 1 ਰੱਖੋ
        juttiQty.value = localStorage.getItem("juttiQty") || 1;
        
        // ਜਦੋਂ ਵੀ ਨੰਬਰ ਬਦਲੇਗਾ, ਸੇਵ ਕਰੋ ਅਤੇ ਪੈਸੇ ਅਪਡੇਟ ਕਰੋ
        juttiQty.addEventListener("input", function() {
            if (this.value < 1) this.value = 1; // 1 ਤੋਂ ਘੱਟ ਨਾ ਹੋਵੇ
            localStorage.setItem("juttiQty", this.value);
            updateCartTotals();
        });
    }

    // ਪੇਜ ਲੋਡ ਹੋਣ 'ਤੇ ਇੱਕ ਵਾਰ ਪੈਸਿਆਂ ਦਾ ਹਿਸਾਬ ਲਗਾਓ
    updateCartTotals();
});