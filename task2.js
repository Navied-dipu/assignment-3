

function validOtp(otp) {

  if (typeof otp !== "string" ) {
    return "Invalid";
  }
  if(otp.length === 8 && otp.startsWith("ph-")) {
    return true
  }
  else{
    return false
  }
}
const otp = validOtp("ph-12348");
console.log(otp); // Output: true
