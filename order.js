function checkout() {
    const orderData = {
        user_id: localStorage.getItem("user_id"),
        total: 120.00,
        payment_method: "Card",
        items: [
            { name: "Hair Cream", price: 40 },
            { name: "Wig", price: 80 }
        ]
    };

    fetch("create_order.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "order_saved") {
            alert("Order placed successfully");
        }
    });
}

function loadOrders() {
    const userId = localStorage.getItem("user_id");

    fetch(`order_history.php?user_id=${userId}`)
        .then(res => res.json())
        .then(data => {
            let html = "";
            data.forEach(order => {
                html += `
                    <p>
                        ${order.product_name} - $${order.price}
                        <br>Order Date: ${order.created_at}
                    </p><hr>
                `;
            });
            document.getElementById("orders").innerHTML = html;
        });
}
