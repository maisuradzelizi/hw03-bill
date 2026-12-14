//Split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

//Converting billText to a number 
const bill = Number(billText);

//Finding reminder and calculating each friend's whole share
const leftover = bill%friends;
const eachSare = (bill-leftover)/friends;

console.log(`Total bill: ${bill}`);
console.log(`Each share: ${eachSare}`);
console.log(`Leftover: ${leftover}`);

//checking if number of friends are even or odd
const isEven = friends%2===0;
console.log(`Number of friends is even: ${isEven}`);

//checking two conditions combined with &&
const canPay = wallet >= eachSare && bill > 0;
console.log(`Enough money in wallet and bill is grater than 0: ${canPay}`);

//printing number ten and explaining the output
console.log(Number("ten"));
//it outputs NaN because "ten" is a word stringand can not be converted in to a numerical value. 




