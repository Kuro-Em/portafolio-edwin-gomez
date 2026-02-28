const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const mealsContainer = document.getElementById('meals-container');

// Función para obtener los datos de la API
async function searchMeals() {
    const term = searchInput.value;

    if (term.trim()) {
        mealsContainer.innerHTML = '<p class="loading">Buscando recetas...</p>';

        try {
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
            const data = await response.json();

            displayMeals(data.meals);
        } catch (error) {
            mealsContainer.innerHTML = '<p>Ocurrió un error al conectar con el servidor.</p>';
        }
    }
}

// Función para pintar las tarjetas en el HTML
function displayMeals(meals) {
    mealsContainer.innerHTML = '';

    if (meals === null) {
        mealsContainer.innerHTML = '<p>No encontramos recetas. Prueba con "Chicken" o "Beef".</p>';
        return;
    }

    meals.forEach(meal => {
        const mealDiv = document.createElement('div');
        mealDiv.classList.add('meal-card');

        mealDiv.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="meal-info">
                <h3>${meal.strMeal}</h3>
                <p>Categoría: ${meal.strCategory}</p>
                <a href="${meal.strYoutube}" target="_blank">Ver Video Tutorial</a>
            </div>
        `;
        mealsContainer.appendChild(mealDiv);
    });
}

// Eventos
searchBtn.addEventListener('click', searchMeals);

// Permitir buscar al presionar "Enter"
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchMeals();
});