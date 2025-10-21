// We have Logical AND, logical OR and the nullish coalescing operator

const result = 1 && 2;

//console.log(result); //ak sú obe truthy vráti sa hodnota napravo

const result2 = 0 && 3; 

//console.log(result2); //ak je len hodnota napravo truthy vráti sa hodnota naľavo, a keď sú obe falsy vráti sa prvá ktorá je falsy

// príklad použitia

// if (2 < 3 && 3 < 4) {
//  console.log('The if block runs'); 
// } else {
//  console.log('The else block runs');
// } 


//OR operátor kontroluje či aspoň jeden z operandov je truthy

const result3 = 'this is truthy' || false;

console.log(result3) //a opačne ak by bola druhá hodnota truthy a prvá falsy tak druhá sa logne


//bežne sa takto používa OR operátor v if statementoch

let userInput;

if (userInput || 'Guest') {
 console.log('A user is present');
} else {
 console.log('No user detected');
}

//ešte sme nepriradili hodnotu pre userInput čiže if statement vyhodnotí ako falsy ale Guest nie je prázdny string čiže je truthy a logne sa prvá časť kódu


//Nullish coalescing operator ?? je v scenároch kedy chceme vrátiť hodnotu iba ak je prvá hodnota null/undefined

//tento operáto sa hodí v situáciach kde null alebo undefined sú jediné hodnoty ktoré spúštajú fallback alebo default hodnotu tu je príklad

const userSettings = {
 theme: null,
 volume: 0,
 notifications: false,
};

let theme = userSettings.theme ?? 'light';
console.log(theme); // light

//v príklade mám objekt userSetting, obsahuje theme, volume a notification properties. získavam prístup k theme pomocou . zápisu userSettings.theme kedže userova téma je nastavená na null tak string light bude lognutý do konzoli



//What Is the Math Object in JavaScript, and What Are Some Common Methods?
