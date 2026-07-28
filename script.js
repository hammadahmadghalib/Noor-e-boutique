let productName = "";
let productPrice = "";

// OPEN FORM
function openForm(name, price) {
document.getElementById("orderPopup").style.display = "flex";
productName = name;
productPrice = price;
}

// CLOSE FORM
function closeForm() {
document.getElementById("orderPopup").style.display = "none";
}

// SEND TO WHATSAPP
function sendToWhatsApp() {

let name = document.getElementById("name").value;
let phone = document.getElementById("phone").value;
let address = document.getElementById("address").value;

let message = `🛍️ New Order
Product: ${productName}
Price: Rs. ${productPrice}

Customer Details:
Name: ${name}
Phone: ${phone}
Address: ${address}`;

let whatsappNumber = "923199608782"; // YOUR NUMBER HERE

let url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

window.open(url, "_blank");
}
