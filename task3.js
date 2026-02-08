 
function finalScore(omr) {
  const { right, wrong, skip } = omr;
  if (
    typeof right !== "number" ||
    typeof wrong !== "number" ||
    typeof skip !== "number" ||
    right < 0 ||
    wrong < 0 ||
    skip < 0
  ) {
    return "Invalid";
  }
  if (right + wrong + skip !== 100) {
    return "Invalid";
  } 

  const score = right - wrong * 0.5;
  return Math.round(score);
}
// const result = finalScore("!@#");
const result = finalScore({ right: 30, wrong: 30, skip: 40 });
console.log(result); // Output: 15
