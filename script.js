document.getElementById("bookingform").addEventListener("submit", function(e) {
    e.preventDefault();

    
    let name = document.getElementById("name").value;
    let nume = document.getElementById("nume").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    let order = document.getElementById("order").value;
    let dessert = document.getElementById("Desserts").value;
    let coldDrink = document.getElementById("Cold").value;
    let hotDrink = document.getElementById("Hot").value;

    
    if (!name || !phone || !nume || !order || !dessert || !coldDrink || !hotDrink || !date || !time) {
        alert("من فضلك، تأكد من ملء جميع الحقول.");
        return;
    }

    let message = 
    `Hi, I'd like to order

    Name: ${name}
    Number: ${phone}
    Order Name: ${nume}
    Food: ${order}
    Dessert: ${dessert}
    Cold Drink: ${coldDrink}
    Hot Drink: ${hotDrink}
    Date: ${date}
    Time: ${time}`;

    
    let url = "https://wa.me/9647848493004?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});