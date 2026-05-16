let items = [];

function getItems(name, price){
    let exists = items.find(item => item.name === name)

    if(!exists){
        items.push({name, price});
        renderItem();
    }
}

function removeItem(name) {
    items = items.filter(item => item.name !== name);
}

function renderItem(){
    let itemlist = document.getElementById("item-list");
    let totalprice = document.getElementById("total")

    itemlist.innerHTML = "";
    let total = 0;

    items.forEach((item, index)=>{
        total = total+item.price;
        let row = document.createElement('div');
        row.className = "item-row"

        row.innerHTML = `
            <div class="serial-no">${index + 1}</div>
            <div class="item-name">${item.name}</div>
            <div class="item-price">₹${item.price}</div>
        `;
        itemlist.append(row)
    })
    totalprice.innerText ="₹"+total
}



document.querySelectorAll(".add-btn").forEach(btn=>{
    btn.addEventListener("click", () =>{
        let parent = btn.closest(".item-list");

        let name = parent.querySelector(".item-name").innerText;
        let priceText = parent.querySelector(".price").innerText;

        let price = parseFloat(priceText.replace("₹", ""));

            if (btn.classList.contains("added")) {
            // REMOVE
                removeItem(name);
                btn.classList.remove("added");
                btn.innerHTML = 'Add Item <i class="fa-solid fa-plus"></i>';
            } else {
                // ADD
                getItems(name, price);
                btn.classList.add("added");
                btn.innerHTML = 'Remove <i class="fa-solid fa-minus"></i>';
            }

        renderItem();
    });
});

document.getElementById("book-form").addEventListener("submit", function(e){
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mo-no").value;

    let services = items.map(item => item.name).join(", ");
    let total = document.getElementById("total").innerText;

    let param = {
        name: name,
        email: email,
        phone: mobile, 
        message: services + "| total" + total
    };

    emailjs.send("service_sfjbili", "template_wi94x3n", param)
    .then(function(response) {
        document.getElementById("succ-message").innerText = 
        "Thank you for booking the service. We will get back to you soon!";

        document.getElementById("book-form").reset();     
    },function(error){
        alert("Failed to send message", error)
    });

})