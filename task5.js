

function analyzeText(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }

  let longwords = "";
  const words = str.split(" ");
  for (let word of words) {
    if (word.length > longwords.length) {
      longwords = word;
    }
  }
  const token = str.split(" ").join("").length;
  if (token === 0 || longwords.length === 0) {
    return "Invalid";
  }
  return { longwords, token };
}
const result = analyzeText("I am a little honest person");
// const result = analyzeText("");
console.log(result); // Output: { longwords: 'honest', token: 21 }
