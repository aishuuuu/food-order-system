const foodGrid = document.getElementById('foodGrid');

fetch('/api/foods')
.then(res => res.json())
.then(data => {

    let html = '';

    data.forEach(food => {

        html += `
        <div class="food-card">

            <img src="${food.image}" alt="${food.name}">

            <div class="food-content">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <p class="price">₹${food.price}</p>

                <button
                    class="add-btn"
                    onclick="addToCart(${food.id})">
                    Add To Cart
                </button>

            </div>

        </div>
        `;
    });

    foodGrid.innerHTML = html;
});

async function addToCart(foodId){

    const userId = 1;

    const response = await fetch(
        '/api/cart/add',
        {
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({
                user_id:userId,
                food_id:foodId,
                quantity:1
            })
        }
    );

    const data = await response.json();

    alert(data.message);
}
