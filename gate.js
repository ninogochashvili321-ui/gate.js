
const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

// 1. Check if the apprentice is an adult
// Prediction: false, because the age is 17.
const isAdult = age >= 18;
console.log("isAdult:", isAdult);
// Note: Correct! 17 is less than 18.

// 2. Check if the apprentice can get a discount
// Prediction: false, because the apprentice is not an adult.
const canDiscount = (age >= 18) && (isMember === true);
console.log("canDiscount:", canDiscount);
// Note: Correct! Both conditions must be true.

// 3. Check if entry is free
// Prediction: true, because the apprentice is a member.
const freeEntry = (age < 18) || (isMember === true);
console.log("freeEntry:", freeEntry);
// Note: Correct! Only one condition needs to be true.

// 4. Calculate the fee for items
// Prediction: 21, because 7 multiplied by 3 equals 21.
const itemsFee = itemCount * baseFee;
console.log("itemsFee:", itemsFee);
// Note: Correct! 7 * 3 = 21.

// 5. Calculate leftover items
// Prediction: 3, because 7 divided by 4 leaves a remainder of 3.
const leftover = itemCount % bundleSize;
console.log("leftover:", leftover);
// Note: Correct! Three items are left over.

// 6. Calculate the number of full bundles
// Prediction: 1, because only one full bundle can be made.
const fullBundles = (itemCount - leftover) / bundleSize;
console.log("fullBundles:", fullBundles);
// Note: Correct! Four items make one full bundle.

// 7. Calculate the total fee
// Prediction: 31, because 10 + 21 = 31.
const totalFee = (entryFee + itemsFee);
console.log("totalFee:", totalFee);
// Note: Correct! The entry fee and item fee add up to 31.

// 8. Check if the item count is even
// Prediction: false, because 7 is an odd number.
const isEvenCount = (itemCount % 2) === 0;
console.log("isEvenCount:", isEvenCount);
// Note: Correct! 7 is not divisible by 2.

// 9. Data type conversions
// A string and a number are joined with +, not added mathematically.
console.log('coinsText + 5:', coinsText + 5);
console.log('Number(coinsText) + 5:', Number(coinsText) + 5);

// Convert a number to a string
console.log("String(itemCount):", String(itemCount));

// Convert a decimal string to an integer
console.log('parseInt("12.9"):', parseInt("12.9"));
