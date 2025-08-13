let playerName = prompt("Welcome, apprentice! What's your name?");
let playerAge = parseInt(prompt("How old are you?"), 10);
let favElement = prompt("What's your favorite element? (fire, water, earth, air)").toLowerCase();

alert(`Welcome ${playerName}! At ${playerAge}, you're just the right age to master the powers of ${favElement}!`);

let potions = ["Healing Potion", "Mana Elixir", "Invisibility Draft", "Fire Resistance"];
let potionStock = {
  "healing potion": { quantity: 5, price: 10 },
  "mana elixir": { quantity: 3, price: 15 },
  "invisibility draft": { quantity: 2, price: 25 },
  "fire resistance": { quantity: 4, price: 20 }
};

let gold = 0;

let spellBook = {
  "fireball": function () { alert("🔥 You cast a mighty Fireball!"); },
  "water shield": function () { alert("💧 A shimmering Water Shield surrounds you!"); },
  "earth quake": function () { alert("🌍 The ground trembles with your Earth Quake!"); },
  "air dash": function () { alert("💨 You dash forward with the speed of the wind!"); }
};

function showPotionMenu() {
  let menuList = potions.map(function (potion, index) {
    let stockInfo = potionStock[potion.toLowerCase()];
    return (index + 1) + ". " + potion + " - " + stockInfo.quantity + " in stock - " + stockInfo.price + " gold";
  });
  return menuList.join("\n");
}

for (let i = 0; i < 3; i++) {
  let hasCustomer = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();

  if (hasCustomer === "yes") {
    let menu = showPotionMenu();
    let chosenPotion = prompt("Here is our menu:\n" + menu + "\nWhich potion do they want?").toLowerCase();

    if (potionStock[chosenPotion]) {
      if (potionStock[chosenPotion].quantity > 0) {
        potionStock[chosenPotion].quantity--;
        gold += potionStock[chosenPotion].price;
        alert("You sold a " + chosenPotion + "! 💰 Gold: " + gold);
      } else {
        alert("Sorry, " + chosenPotion + " is out of stock!");
      }
    } else {
      alert("That potion does not exist in our menu.");
    }
  } else {
    alert("No customer served this time.");
  }
}

function brewPotion(potionName, amount) {
  potionName = potionName.toLowerCase();
  if (potionStock[potionName]) {
    potionStock[potionName].quantity += amount;
    alert("You brewed " + amount + " " + potionName + "(s).");
  } else {
    alert(potionName + " is not a known potion.");
  }
}

for (let i = 0; i < 2; i++) {
  let brewName = prompt("Which potion would you like to brew?\n" + potions.join(", "));
  let brewAmount = parseInt(prompt("How many do you want to brew?"), 10);
  brewPotion(brewName, brewAmount);
}

let totalPotionsLeft = 0;
for (let key in potionStock) {
  totalPotionsLeft += potionStock[key].quantity;
}

alert("Great job, " + playerName + "! You have " + totalPotionsLeft + " potions left and earned " + gold + " gold today!");

let dayResult = (gold > 50) ? "You made a fortune today! 🏆" : "Not bad, but you can do better!";
alert(dayResult);

let trySpell = prompt("Would you like to try a spell? (yes/no)").toLowerCase();
if (trySpell === "yes") {
  let spellChoice = prompt("Choose a spell:\n" + Object.keys(spellBook).join(", ")).toLowerCase();
  if (spellBook[spellChoice]) {
    spellBook[spellChoice]();
  } else {
    alert("That spell is not in the book.");
  }
}

alert("Closing the shop for today... ⏳");
setTimeout(function () {
  alert("The shop is now closed. See you tomorrow!");
}, 2000);