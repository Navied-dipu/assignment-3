

function newPrice(currentPrice, discount) {
  if (
    typeof currentPrice !== "number" ||
    typeof discount !== "number" ||
    discount < 0 ||
    discount > 100
  ) {
    return "Invalid";
  }
  const discountAmount = (currentPrice * discount) / 100;
  const finalPrice = currentPrice - discountAmount;
  return finalPrice.toFixed(3)
}

const currentPrice = 100;
const discount = 20;
const result = newPrice(currentPrice, discount);
console.log(result); // Output: 80.000
