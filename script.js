
const dietForm = document.getElementById('dietForm');
const resultSection = document.getElementById('resultSection');
const weeklyPlanContainer = document.getElementById('weeklyPlan');
const regenerateBtn = document.getElementById('regenerateBtn');
const modal = document.getElementById('recipeModal');
const closeModal = document.querySelector('.close-modal');

// Close modal event
closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Close click outside
window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.classList.add('hidden');
    }
});

// Kerala Food Database with Recipes
const foodDatabase = {
    breakfast: {
        veg: [
            {
                name: 'Appam with Vegetable Stew',
                calories: 350,
                ingredients: ['Rice Flour', 'Coconut Milk', 'Yeast', 'Carrots', 'Potatoes', 'Green Peas', 'Ginger', 'Green Chilies'],
                recipe: '1. Mix rice flour, yeast, coconut milk, salt to make batter. Ferment overnight.\n2. Cook batter in appam chatty.\n3. For Stew: Boil veggies. Sauté spices, ginger, chilies. Add veggies and thin coconut milk. Finish with thick coconut milk.'
            },
            {
                name: 'Puttu with Kadala Curry',
                calories: 400,
                ingredients: ['Rice Flour', 'Coconut (Grated)', 'Black Chickpeas', 'Onion', 'Spices', 'Coconut Milk'],
                recipe: '1. Mix rice flour with water and salt until crumbly. Layer with coconut in puttu kutti and steam.\n2. Cook soaked chickpeas. Sauté onions, spices. Add chickpeas and cook. Finish with roasted coconut paste.'
            },
            {
                name: 'Idiyappam with Vegetable Kurma',
                calories: 350,
                ingredients: ['Rice Flour', 'Hot Water', 'Mixed Vegetables', 'Coconut', 'Cashews', 'Spices'],
                recipe: '1. Make dough with rice flour and hot water. Press through idiyappam maker and steam.\n2. Kurma: Grind coconut, cashews, spices. Cook veggies. Add paste and simmer.'
            },
            {
                name: 'Dosa with Sambar & Chutney',
                calories: 300,
                ingredients: ['Dosa Batter', 'Toor Dal', 'Vegetables (Drumstick, Carrot)', 'Tamarind', 'Coconut', 'Chilies'],
                recipe: '1. Spread batter on hot tawa to make crispy dosas.\n2. Sambar: Boil dal and veggies. Add tamarind & sambar powder. Temper with mustard seeds.\n3. Chutney: Grind coconut, chilies, ginger, salt.'
            },
            {
                name: 'Idli (3 pcs) with Sambar',
                calories: 250,
                ingredients: ['Idli Batter', 'Sambar Ingredients'],
                recipe: '1. Steam batter in idli molds for 10-12 mins.\n2. Serve hot with Sambar and Chutney.'
            },
            {
                name: 'Upma with Banana',
                calories: 300,
                ingredients: ['Semolina (Rava)', 'Onion', 'Mustard Seeds', 'Green Chilies', 'Ginger', 'Banana'],
                recipe: '1. Roast rava. Sauté mustard, dal, onions, chilies.\n2. Add water and salt. Boil. Add rava and stir until cooked.\n3. Serve with a ripe banana.'
            },
            {
                name: 'Vellayappam with Roasted Chickpeas',
                calories: 350,
                ingredients: ['Rice Batter', 'Chickpeas', 'Onion', 'Tomato', 'Roasted Coconut'],
                recipe: '1. Make soft pancakes (Vellayappam) with fermented batter.\n2. Curry: Sauté onions, tomatoes. Add cooked chickpeas and roasted coconut paste.'
            }
        ],
        nonVeg: [
            {
                name: 'Appam with Chicken Stew',
                calories: 450,
                ingredients: ['Appam Batter', 'Chicken', 'Potato', 'Carrot', 'Coconut Milk', 'Whole Spices'],
                recipe: '1. Make Appams.\n2. Stew: Sauté spices, onions, ginger. Add chicken and veggies. Cook. Add thin coconut milk. Finish with thick coconut milk and curry leaves.'
            },
            {
                name: 'Puttu with Fish Curry',
                calories: 450,
                ingredients: ['Puttu Flour', 'Fish (Seer/King)', 'Kudampuli (Pot Tamarind)', 'Chili Powder', 'Ginger', 'Garlic'],
                recipe: '1. Steam Puttu.\n2. Fish Curry: Cook fish in clay pot with water, kudampuli, chili powder, turmeric, ginger, garlic until gravy thickens.'
            },
            {
                name: 'Idiyappam with Egg Roast',
                calories: 400,
                ingredients: ['Rice Flour', 'Eggs', 'Onion', 'Tomato', 'Spices'],
                recipe: '1. Make Idiyappam.\n2. Egg Roast: Boil eggs. Sauté plenty of onions until brown. Add tomatoes and spices. Mix in eggs.'
            },
            {
                name: 'Dosa with Egg Curry',
                calories: 400,
                ingredients: ['Dosa Batter', 'Eggs', 'Coconut Milk', 'Onion', 'Spices'],
                recipe: '1. Make Dosas.\n2. Egg Curry: Boil eggs. Sauté onions. Add spices and coconut milk. Simmer eggs in gravy.'
            },
            {
                name: 'Bread with Chicken Stew',
                calories: 400,
                ingredients: ['Bread Slices', 'Chicken', 'Stew Vegetables', 'Coconut Milk'],
                recipe: '1. Toast bread lightly.\n2. Serve with creamy Kerala-style Chicken Stew.'
            }
        ]
    },
    lunch: {
        veg: [
            {
                name: 'Kerala Rice (Matta) with Thoran & Moru Curry',
                calories: 500,
                ingredients: ['Matta Rice', 'Cabbage/Beans', 'Coconut', 'Yogurt', 'Green Chilies', 'Curry Leaves'],
                recipe: '1. Cook Matta rice.\n2. Thoran: Sauté veggies with coconut, cumin, garlic, chili mix.\n3. Moru: Whisk yogurt with water, turmeric, salt. Temper with mustard and chilies.'
            },
            {
                name: 'Rice with Avial & Sambar',
                calories: 550,
                ingredients: ['Rice', 'Mixed Veggies', 'Coconut', 'Curd', 'Toor Dal', 'Tamarind'],
                recipe: '1. Avial: Cook mixed veggies. Add coconut-cumin-chili paste and curd. Drizzle coconut oil.\n2. Sambar: Lentil based vegetable stew.'
            },
            {
                name: 'Rice with Pulissery & Mezhukkupuratti',
                calories: 500,
                ingredients: ['Rice', 'Ripe Mango/Pineapple', 'Yogurt', 'Coconut', 'Beans/Raw Banana', 'Spices'],
                recipe: '1. Pulissery: Cook fruit with turmeric/chili. Add coconut paste and yogurt. Temper.\n2. Mezhukkupuratti: Stir fry veggies with spices and garlic.'
            },
            {
                name: 'Rice with Theiyyal & Papad',
                calories: 520,
                ingredients: ['Rice', 'Pearl Onions', 'Roasted Coconut', 'Tamarind', 'Papad'],
                recipe: '1. Theiyyal: Roast coconut and spices until dark brown. Grind to paste. Cook with sautéed onions and tamarind water.'
            },
            {
                name: 'Vegetable Biryani (Kerala Style)',
                calories: 550,
                ingredients: ['Basmati/Kaima Rice', 'Mixed Veggies', 'Ghee', 'Biryani Masala', 'Mint/Coriander', 'Cashews/Raisins'],
                recipe: '1. Cook rice with whole spices.\n2. Sauté veggies with masala and herbs.\n3. Layer rice and veggie masala. Steam (Dum) for 15 mins.'
            }
        ],
        nonVeg: [
            {
                name: 'Kerala Rice with Fish Curry (Kottayam Style)',
                calories: 550,
                ingredients: ['Matta Rice', 'Fish', 'Kudampuli', 'Kashmir Chili Powder', 'Fenugreek'],
                recipe: '1. Serve Rice.\n2. Fish Curry: Make a spicy red curry with kudampuli and fresh fish.'
            },
            {
                name: 'Rice with Chicken Curry & Thoran',
                calories: 600,
                ingredients: ['Rice', 'Chicken', 'Coconut Milk/Roasted Coconut', 'Vegetable for Thoran'],
                recipe: '1. Chicken Curry: Cook chicken with onions, ginger garlic, spices and coconut milk/paste.\n2. Serve with Rice and Veggie stir-fry.'
            },
            {
                name: 'Rice with Beef Roast (Small Portion) & Moru',
                calories: 650,
                ingredients: ['Rice', 'Beef', 'Onion', 'Garlic', 'Pepper', 'Coconut Pieces', 'Yogurt'],
                recipe: '1. Beef Roast: Pressure cook beef with spices. Sauté with onions and coconut slices until dry and dark.\n2. Serve with Rice and Moru curry.'
            },
            {
                name: 'Fish Biryani',
                calories: 600,
                ingredients: ['Biryani Rice', 'Fish Fillets', 'Onions', 'Ghee', 'Spices'],
                recipe: '1. Marinate and shallow fry fish.\n2. Prepare masala with onions and tomatoes.\n3. Layer rice, fish masala, fried onions. Dum cook.'
            },
            {
                name: 'Rice with Prawns Roast',
                calories: 550,
                ingredients: ['Rice', 'Prawns', 'Kudampuli', 'Shallots', 'Ginger', 'Chili Powder'],
                recipe: '1. Clean prawns.\n2. Roast: Cook prawns in a spicy shallot and ginger based masala with a piece of kudampuli.'
            }
        ]
    },
    dinner: {
        veg: [
            {
                name: 'Wheat Dosa (2) with Chutney',
                calories: 300,
                ingredients: ['Wheat Flour', 'Water', 'Salt', 'Coconut', 'Small Onions', 'Red Chilies'],
                recipe: '1. Mix wheat flour, water, salt to make batter. Make dosas.\n2. Chutney: Grind coconut, shallots, red chilies.'
            },
            {
                name: 'Chapati (2) with Vegetable Curry',
                calories: 350,
                ingredients: ['Wheat Flour', 'Mixed Veggies', 'Coconut Milk'],
                recipe: '1. Make soft Chapatis.\n2. Vegetable Curry: Cook veggies in thin coconut milk and spices.'
            },
            {
                name: 'Oats Upma with Vegetables',
                calories: 300,
                ingredients: ['Rolled Oats', 'Carrot', 'Peas', 'Onion', 'Green Chili'],
                recipe: '1. Roast oats slightly. Sprinkle water to wet them.\n2. Sauté veggies and spices. Add oats and steam cook for 5 mins.'
            },
            {
                name: 'Kanji (Rice Porridge) with Payar',
                calories: 350,
                ingredients: ['Rice', 'Green Gram (Payar)', 'Coconut', 'Garlic'],
                recipe: '1. Kanji: Boil rice with plenty of water until soft.\n2. Payar: Boil green gram. Stir fry with crushed coconut, garlic, chili.'
            },
            {
                name: 'Ragi Dosa with Sambar',
                calories: 300,
                ingredients: ['Ragi Flour', 'Rice Flour', 'Curd', 'Sambar Veggies'],
                recipe: '1. Mix flours, curd, water. Make instant dosas.\n2. Serve with Sambar.'
            }
        ],
        nonVeg: [
            {
                name: 'Chapati (2) with Grilled Chicken',
                calories: 400,
                ingredients: ['Wheat Flour', 'Chicken breast', 'Yogurt', 'Pepper', 'Lemon'],
                recipe: '1. Marinate chicken with yogurt, pepper, salt, lemon.\n2. Grill on pan.\n3. Serve with Chapatis.'
            },
            {
                name: 'Wheat Dosa with Egg Bhurji',
                calories: 350,
                ingredients: ['Wheat Flour', 'Eggs', 'Onion', 'Green Chili'],
                recipe: '1. Make Wheat Dosa.\n2. Bhurji: Scramble eggs with sautéed onions and chilies.'
            },
            {
                name: 'Grilled Fish with Salad',
                calories: 350,
                ingredients: ['Fish Fillet', 'Pepper', 'Turmeric', 'Cucumber', 'Tomato', 'Carrot'],
                recipe: '1. Marinate fish and grill/pan-fry with minimal oil.\n2. Serve with a fresh veggie salad.'
            },
            {
                name: 'Chicken Soup with Bread',
                calories: 350,
                ingredients: ['Chicken (Bone-in)', 'Carrot', 'Celery', 'Onion', 'Peppercorns', 'Bread'],
                recipe: '1. Boil chicken with veggies and whole spices to make clear soup.\n2. Shred chicken into soup.\n3. Serve with toasted bread.'
            },
            {
                name: 'Chapati with Fish Molee',
                calories: 400,
                ingredients: ['Wheat Flour', 'Fish', 'Coconut Milk', 'Tomato', 'Ginger', 'Green Chili'],
                recipe: '1. Fish Molee: A mild stew with fish cooked in coconut milk, tomatoes and green chilies.\n2. Serve with Chapati.'
            }
        ]
    },
    snacks: {
        veg: [
            {
                name: 'Banana (Nendran) Steamed',
                calories: 100,
                ingredients: ['Ripe Nendran Banana'],
                recipe: '1. Steam the ripe banana in a steamer for 10 mins until skin splits.'
            },
            {
                name: 'Parippu Vada (1)',
                calories: 150,
                ingredients: ['Chana Dal', 'Onion', 'Ginger', 'Dry Red Chili', 'Curry Leaves'],
                recipe: '1. Soak dal. Coarse grind.\n2. Mix chopped ingredients. Shape into discs.\n3. Deep/Air fry until golden.'
            },
            {
                name: 'Tea with Rusk (2)',
                calories: 100,
                ingredients: ['Tea powder', 'Milk', 'Sugar', 'Wheat Rusk'],
                recipe: '1. Brew tea with milk and sugar.\n2. Serve with 2 Rusks.'
            },
            {
                name: 'Fruit Salad',
                calories: 120,
                ingredients: ['Watermelon', 'Papaya', 'Apple', 'Honey'],
                recipe: '1. Chop fruits.\n2. Drizzle with a tsp of honey.'
            },
            {
                name: 'Sundal (Chickpea Salad)',
                calories: 150,
                ingredients: ['Chickpeas (Boiled)', 'Mustard Seeds', 'Coconut', 'Mango (Raw)'],
                recipe: '1. Temper mustard seeds.\n2. Toss boiled chickpeas with salt, grated coconut and raw mango pieces.'
            }
        ],
        nonVeg: [
            {
                name: 'Boiled Egg (2)',
                calories: 140,
                ingredients: ['Eggs', 'Salt', 'Pepper'],
                recipe: '1. Hard boil eggs (10-12 mins).\n2. Peel and sprinkle salt/pepper.'
            },
            {
                name: 'Chicken Cutlet (Air Fried)',
                calories: 180,
                ingredients: ['Minced Chicken', 'Potato', 'Onion', 'Spices', 'Breadcrumbs'],
                recipe: '1. Cook chicken and mash with boiled potato and spices.\n2. Shape, dip in egg white, coat in breadcrumbs.\n3. Air fry or shallow fry.'
            },
            {
                name: 'Fish Cutlet',
                calories: 160,
                ingredients: ['Canned Tuna or Cooked Fish', 'Potato', 'Onion', 'Green Chili', 'Breadcrumbs'],
                recipe: '1. Flake fish. Mix with mashed potato and spices.\n2. Crumb coat and fry.'
            },
            {
                name: 'Omelette with Veggies',
                calories: 150,
                ingredients: ['Eggs', 'Onion', 'Tomato', 'Spinach', 'Mushrooms'],
                recipe: '1. Whisk eggs with veggies and salt.\n2. Cook on pan.'
            }
        ]
    }
};

dietForm.addEventListener('submit', (e) => {
    e.preventDefault();
    generatePlan();
});

regenerateBtn.addEventListener('click', generatePlan);

function generatePlan() {
    // 1. Get Values
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activity = parseFloat(document.getElementById('activity').value);
    const preference = document.getElementById('preference').value;
    const goalSpeed = document.getElementById('goal').value;

    if (!age || !weight || !height) return;

    // 2. Calculate BMR (Mifflin-St Jeor)
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // 3. Calculate TDEE
    const tdee = Math.round(bmr * activity);

    // 4. Calculate Goal Calories (SURPLUS for Weight Gain)
    let surplus = 0;
    if (goalSpeed === 'slow') surplus = 250;
    else if (goalSpeed === 'moderate') surplus = 500;
    else if (goalSpeed === 'fast') surplus = 750;

    const targetCalories = tdee + surplus;

    // 5. Calculate BMI & Ideal Weight
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    let bmiCategory = '';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal Weight';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    // Ideal weight range (BMI 18.5 - 24.9)
    const minIdeal = (18.5 * heightInMeters * heightInMeters).toFixed(1);
    const maxIdeal = (24.9 * heightInMeters * heightInMeters).toFixed(1);

    // 6. Update UI Stats
    document.getElementById('targetCalories').innerText = targetCalories;

    const bmiEl = document.getElementById('bmiValue');
    bmiEl.innerText = bmi;
    document.getElementById('bmiCategory').innerText = bmiCategory;

    // Color code BMI
    if (bmi < 18.5 || bmi >= 25) bmiEl.style.color = '#d97706'; // Warning
    else bmiEl.style.color = 'var(--primary-color)'; // Good

    // Update BMI Marker Position
    // Mapping BMI 15 (0%) to 35 (100%)
    let bmiPct = ((bmi - 15) / 20) * 100;
    if (bmiPct < 0) bmiPct = 0;
    if (bmiPct > 100) bmiPct = 100;
    document.getElementById('bmiMarker').style.left = `${bmiPct}%`;

    // Ideal Weight Slider Logic
    const slider = document.getElementById('idealWeightSlider');
    const displayWeight = document.getElementById('selectedIdealWeight');
    const minLabel = document.getElementById('minWeightLabel');
    const maxLabel = document.getElementById('maxWeightLabel');

    slider.min = minIdeal;
    slider.max = maxIdeal;
    slider.value = ((parseFloat(minIdeal) + parseFloat(maxIdeal)) / 2).toFixed(1); // Default to middle

    // Update Labels
    minLabel.innerText = minIdeal;
    maxLabel.innerText = maxIdeal;
    displayWeight.innerText = `${slider.value} kg`;

    // Slider Event Listener
    slider.oninput = function () {
        displayWeight.innerText = `${this.value} kg`;
    };

    // 7. Generate Weekly Plan
    renderWeeklyPlan(preference, targetCalories);

    // Show Output
    resultSection.classList.remove('hidden');
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

function renderWeeklyPlan(preference, targetCal) {
    weeklyPlanContainer.innerHTML = '';
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    days.forEach(day => {
        const dayPlan = generateDailyPlan(preference, targetCal);

        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        dayCard.innerHTML = `
            <div class="day-header">
                <span>${day}</span>
                <span class="day-calories">~${dayPlan.totalCalories} kcal</span>
            </div>
            <div class="meals-list">
                <!-- Breakfast -->
                <div class="meal-item" onclick='openRecipe(${JSON.stringify(dayPlan.breakfast).replace(/'/g, "&#39;")})'>
                    <h4>Breakfast</h4>
                    <p>${dayPlan.breakfast.name}</p>
                    <span>${dayPlan.breakfast.calories} kcal</span>
                </div>
                <!-- Lunch -->
                <div class="meal-item" onclick='openRecipe(${JSON.stringify(dayPlan.lunch).replace(/'/g, "&#39;")})'>
                    <h4>Lunch</h4>
                    <p>${dayPlan.lunch.name}</p>
                    <span>${dayPlan.lunch.calories} kcal</span>
                </div>
                <!-- Snack -->
                <div class="meal-item" onclick='openRecipe(${JSON.stringify(dayPlan.snack).replace(/'/g, "&#39;")})'>
                    <h4>Snack</h4>
                    <p>${dayPlan.snack.name}</p>
                    <span>${dayPlan.snack.calories} kcal</span>
                </div>
                <!-- Dinner -->
                <div class="meal-item" onclick='openRecipe(${JSON.stringify(dayPlan.dinner).replace(/'/g, "&#39;")})'>
                    <h4>Dinner</h4>
                    <p>${dayPlan.dinner.name}</p>
                    <span>${dayPlan.dinner.calories} kcal</span>
                </div>
            </div>
        `;
        weeklyPlanContainer.appendChild(dayCard);
    });
}

function generateDailyPlan(preference, target) {
    // Separate pools based on preference

    // Helper to get random item
    const get = (type, meal) => {
        let pool = foodDatabase[meal].veg;
        if (preference === 'non-veg') {
            if (meal !== 'snacks' && Math.random() > 0.3) {
                pool = foodDatabase[meal].nonVeg;
            } else if (meal === 'snacks' && Math.random() > 0.5) {
                pool = foodDatabase[meal].nonVeg;
            } else {
                pool = [...foodDatabase[meal].veg, ...foodDatabase[meal].nonVeg];
            }
        }
        return pool[Math.floor(Math.random() * pool.length)];
    };

    const bf = get(preference, 'breakfast');
    const ln = get(preference, 'lunch');
    const dn = get(preference, 'dinner');
    const sn = get(preference, 'snacks');

    const total = bf.calories + ln.calories + dn.calories + sn.calories;

    return {
        breakfast: bf,
        lunch: ln,
        dinner: dn,
        snack: sn,
        totalCalories: total
    };
}

function openRecipe(mealData) {
    document.getElementById('modalTitle').innerText = mealData.name;

    // Populate Ingredients
    const ingredientList = document.getElementById('modalIngredients');
    ingredientList.innerHTML = '';
    mealData.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerText = ing;
        ingredientList.appendChild(li);
    });

    // Populate Recipe
    document.getElementById('modalRecipe').innerText = mealData.recipe;

    // Show Modal
    modal.classList.remove('hidden');
}
