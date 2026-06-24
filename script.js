const menuItems = [
    { name: "Espresso", price: 3.50, desc: "Rich, bold shot pulled fresh for every order.", img: "images/espresso.jpg" },
    { name: "Cappuccino", price: 4.50, desc: "Espresso, steamed milk, and a thick layer of foam.", img: "images/cappucino.jpg" },
    { name: "Latte", price: 4.75, desc: "Smooth and creamy, with latte art on top.", img: "images/latte.jpg" },
    { name: "Hazelnut Latte", price: 4.90, desc: "Creamy latte infused with rich hazelnut flavor.", img: "images/hazelnut.jpg" }
];

function displayMenu() {
    const container = document.getElementById("menu-container");
    menuItems.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("menu-card");
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="card-body">
                <div class="card-top">
                    <h3>${item.name}</h3>
                    <span class="price">$${item.price.toFixed(2)}</span>
                </div>
                <p>${item.desc}</p>
                <button class="add-btn">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
        const btn = card.querySelector(".add-btn");
        btn.addEventListener("click", function() {
            btn.textContent = "Added to Cart ✓";
            btn.style.backgroundColor = "#3b2417";
            btn.style.color = "#fff";

            setTimeout(() => {
                btn.textContent = "Add to Cart";
                btn.style.backgroundColor = "transparent";
                btn.style.color = "#c98a3e";
            }, 1500);
        });
    });
}
displayMenu();
function validateform(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    if(name=="" || email=="" ){
        alert('Name & email must required!!');
        return false;
    
    }
    if(!email.includes("@gmail.com")){
        alert('Email must return in the form of ****@gmail.com');
        return false;

    }
    alert(`Thank you, ${name}! Your message has been sent.We will get back to you soon ☕`);
    return false;
    
}
