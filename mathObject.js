// //Pri používaní JS rýchlo zistím že sa často používajú  matematické operácie.
// //Zatiaľ čo jednoduché aritmetické operátory zvládajú jednoduché kalkulácie, JS poskytuje vstavaný Math objekt na riešenie ťažších úloh

// //Math.random() generuje náhodné floating-point číslo od 0 (vrátane) a 1 (nevrátane)
// // možný výsledok teda môže byť 0 ale nikdy 1

// const randomNum = Math.random();
// console.log(randomNum);


// //Math.min() a Math.max() berú set čísel a vracajú minimálnu alebo maximálnu hodnotu.
// const smallest = Math.min(1, 5, 3, 9);
// console.log(smallest); // 1

// const largest = Math.max(1, 5, 3, 9);
// console.log(largest); // 9

// // Math.floor a Math.ceil === Ak by sme chceli zaokrúhliť hore/dole na celé číslo.

// console.log(Math.ceil(4.3)) //5
// console.log(Math.floor(4.7)) // 4

// //Hybrid týchto je Math.round a ten zaokrúhly na najbližie celé číslo

// Math.round(2.3) //2
// Math.round(4.5) //5
// Math.round(4.8) //5


// //ako generovať random čísla od do podľa špecky ?

// //Math.floor(Math.random() * (max - min)) + min;

// //Číslo medzi 20 a 1

console.log(Math.floor(Math.random() * 20) + 1);