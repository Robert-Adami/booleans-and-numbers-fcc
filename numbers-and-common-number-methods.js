//Naučíme sa o číslach a bežných metódach. obsahujú isNaN(), parseInt(), parseFloat(), toFixed().

/*V JS je NaN not a number, hodnota predstavuje neprezentovateľný alebo nedefinovaný numerický výsledok. NaN je vlastnosť globálneho objektu.
tiež je považovaný ako number dátový typ.
*/

//Zvyčajne je výsledkom operácie ktorá by mala vrátiť number ale nemôže produkovať zmysluplné numerické hodnoty.
//príklad
let result = 0 / 0; //NaN

//Zaujímavosťou je že 
//NaN === NaN výsledok je false
//čo stažuje kontrolu toho či hodnota je NaN pomocou štandardných comparison operátorov.
// Aby to JS adresoval máme isNaN() funkciu  ktorou determinujeme či hodnota je NaN alebo nie
//Je potrebné ale pochopiť ako isNaN funguje

console.log(isNaN(NaN));       // true
console.log(isNaN(undefined)); // true
console.log(isNaN({}));        // true

console.log(isNaN(true));      // false
console.log(isNaN(null));      // false
console.log(isNaN(37));        // false

console.log(isNaN("37"));      // false: "37" is converted to 37
console.log(isNaN("37.37"));   // false: "37.37" is converted to 37.37
console.log(isNaN(""));        // false: empty string is converted to 0
console.log(isNaN(" "));       // false: string with a space is converted to 0

console.log(isNaN("blabla"));  // true: "blabla" is not a number
//isNaN konvertuje parameter na číslo, ak nemôže byť konvertovaná vracia true.
// Najprv konvertuje na číslo ak máme napr "Matt" string JS sa snaží konvertovať na číslo ale zistí že to je NaN teda not a number čiže isNaN("Matt") bude true
//Ale toto správanie môže viesť k nekonzistentostiam a prekvapivým výsledkom napr keď sa jedná o stringy ktoré sa menia na čísla.

//V dôsledku týchto nekonzistentností ES6 uviedol Number.isNaN() táto metóda nekonvertuje parameter na číslo pred tým ako ho otestuje. vracia iba true ak je hodnota exaktne NaN.

/*
príklad
function divide(a, b) {
  let result = a / b;
  if (Number.isNaN(result)) {
    return "Error: Division resulted in NaN";
  }
  return result;
}

console.log(divide(10, 2));  // 5
console.log(divide(10, 0));  // Infinity
console.log(divide(0, 0));   // "Error: Division resulted in NaN"

*/


//parseFloat() a parseInt() metódy fungujú ?

//Sú to dve esenciálne metódy v JS pre konvertovanie stringov na čísla
//tieto metódy sa používajú so spracovaním userovho inputu alebo procesovanie dát, ktoré prichádzajú v stringovom formáte ale musia sa spracovať numerické hodnoty


//parseFloat() funguje tak že parsuje string ako argument a vráti floating point number.
// je dizajnovaný na extrahovanie čísel od začiatku stringu aj keď string obsahuje nenumerické znaky neskôr
//príklad
console.log(parseFloat("3.14")); //output 3.14
console.log(parseFloat("3.14 abc")); // 3.14
console.log(parseFloat("3.14.5")); // 3.14
console.log(parseFloat("abc 3.14")); // Output NaN

//parsujeme od začiatku stringu a pokračujeme až kým sa stretneme so znakom, ktorý nemôže byť súčasťou floating-point number
//Ak nevie nájsť valídne číslo na začiatku string vracia NaN


//parseInt() na druhej strane parsuje string argument a vracia celé číslo teda to je jediný rozideľ int celé číslo float s desatinnou.

console.log(parseInt("43.5asdasd")) //43

//Pri oboch metódach je dobré povedať, že ignorujú whitespace. A tiež majú limitácie
//Napríklad nehandlujú všetky formáty čísel ako +/- 


//ČO JE TO toFixed() ? Ako Funguje ?

/* je to metóda ktorá formátuje číslo pomocou fixed-point notation. Je užitočný keď potrebujeme kontrolovať decimálne miesta v čísle, konkrétne na zobrazovanie mien */

//volá sa na číslo a berie jeden nepovinný parameter a ten predstavuje číslo ktoré hovorí o počte cifier za čiarkou.

let num = 3.14159 
console.log(num.toFixed(2)); //output "3.14"

//POZOR toFixed VRACIA STRING, PREČO PRE BOHA
//ževraj preto lebo je intention taký že formátovať čísla na displej ale nie na ďalšie kalkulácie.

//toFixed zaokrúhluje číslo na najbližšiu hodnotu, ktorá môže byť zobrazená so špecifikovaným počtom desatinných miest

/*
console.log((3.14159).toFixed(3));  // Output: "3.142"
console.log((3.14449).toFixed(3));  // Output: "3.144"
console.log((3.14550).toFixed(3));  // Output: "3.146"
*/
//toFixed zaokrúhluje keď nasledujúca cifra je 5 alebo viac podobne ako pri Math.round
//ak nemáme parameter tak automaticky dá na 0 desatinných miest

//príklad
let price = 19.99;
let taxRate = 0.08;
let total = price + (price * taxRate);

console.log("Total: $" + total.toFixed(2)); // Output: "Total: $21.59"
