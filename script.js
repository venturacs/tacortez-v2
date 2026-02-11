function setupWhatsAppButton(buttonId) {
    const button = document.getElementById(buttonId);

    if (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();

            const phoneNumber = "526672179247"; // your number
            const message = "Hola, quiero hacer un pedido de TACORTEZ.";

            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, "_blank");
        });
    }
}

setupWhatsAppButton("order-btn");
setupWhatsAppButton("floating-order");
