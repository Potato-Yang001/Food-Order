class Order {
  constructor(food, quantity) {
    this.food = food;
    this.quantity = quantity;
  }
}

const foodOrders = [];

function validInput(food, quantity) {
  return food && quantity >= 1 && quantity <= 10;
}

function addOrder() {
  const foodInput = document.getElementById('food');
  const food = foodInput.value;
  const quantityInput = document.getElementById('quantity');
  const quantity = parseInt(quantityInput.value);

  if (!validInput(food, quantity)) {
    // finds HTML element id is "result"  property of an element  represent text
    document.getElementById('result').textContent =
      'Please enter food name and quantity between 1 and 10';
    // another way document.getElementById("result").textContent = message;
    return;
  }

  const newOrders = new Order(food, quantity);
  // ⬇️array
  foodOrders.push(newOrders); // add / push into arry creaded

  const table = document.getElementById('foodList');
  const row = table.insertRow();
  const foodCell = row.insertCell(0);
  const quantityCell = row.insertCell(1);
  foodCell.textContent = food;
  quantityCell.textContent = quantity;

  document.getElementById('result').textContent = `Added ${quantity} order${
    quantity > 1 ? 's' : ''
  } of ${food} to the list.`;

  foodInput.value = '';
  quantityInput.value = '';
}
