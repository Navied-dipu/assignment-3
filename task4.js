
function gonoVote(array) {
  console.log(array);
  if (!Array.isArray(array)) {
    return "Invalid";
  }
  let haCount = 0;
  let naCount = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] === "ha") {
      haCount++;
    } else if (array[i] === "na") {
      naCount++;
    }
  }
   if (haCount > naCount) {
      return true;
    } 
     if (haCount === naCount) {
      return "equal";
    } else {
      return false;
    }
}
// const result=gonoVote(["ha","ha","ha","na"])
const result = gonoVote(["ha", "na", "na","ha"]);
// const result = gonoVote(12345);
console.log(result); // Output: equal
