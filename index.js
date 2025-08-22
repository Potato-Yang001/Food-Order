/*
// upside down if
if (!name || quantity < 1 || quantity > 10){
  return false // invalid
  // mean if got name and number is between 1 to 10 then false 
} else {
  return true // valid
  // mean if no name and number is less 1 and bigger 10 then true 
}
}

function addOrder() {
const nameInput = document.getElementById("name");
const name = nameInput.value;
const quantityInput = document.getElementById("quantity");
const quantity = parseInt(quantityInput.value);

const newOrders = new Order(name,quantity);
// ⬇️array
foodOrders.push(newOrders) // add / push into arry creaded

// if (validInput === true){ cannot ❌ because this is comparing function

/* when validInput = true , !validInput = false then show 'Please enter food name and quantity between 1 and 10
   when validInput = false, !validInput = true then no error show*/

/*if (!validInput(name, quantity)) {
  alert('Please enter food name and quantity between 1 and 10');
  return;
} 
}*/
