
const API_URL = "http://127.0.0.1:5000";

async function loadFoods() {
    const response = await fetch(`${API_URL}/api/foods`);
    const foods = await response.json();

    const menu = document.querySelector(".menu");
    menu.innerHTML = "";

    foods.forEach(food => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
        `;

        card.addEventListener("click", () => {
            document.querySelector("input[name='food']").value = food.name;
        });

        menu.appendChild(card);
    });
}

document.getElementById("orderForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector("input[name='name']").value;
    const food = document.querySelector("input[name='food']").value;

    const response = await fetch(`${API_URL}/api/order`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, food })
    });

    const result = await response.json();
    alert(result.message);
});

loadFoods();
