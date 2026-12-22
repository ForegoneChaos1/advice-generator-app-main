const API = "https://api.adviceslip.com/advice";
const adviceNum = document.querySelector("#advice-num span");
const adviceDisplay = document.getElementById("advice");

// function generateAdvice() {
//   const data = fetch(API)
//     .then(function (result) {
//       return result.json();
//     })
//     .then(function (advice) {
//       adviceDisplay.textContent = advice.slip.advice;
//       adviceNum.textContent = advice.slip.id;
//       //   console.log(advice.slip.slip_id, adviceNum.textContent);
//     });
// }

async function generateAdvice() {
  const data = await fetch(API);
  const response = await data.json();
  adviceDisplay.textContent = response.slip.advice;
  adviceNum.textContent = response.slip.id;
}
