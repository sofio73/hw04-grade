//grade.js - grade for a score from 0 to 100
const score = 87;
let grade;
if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if(score >= 61) {
    grade = "D";
}else if (score >= 51) {
    grade = "E";
}else {grade = "F";
    }
const statusText = score >=51 ? "passed" : "not passed";
let note;
switch (grade) {
    case "A":
      note = "Shesanishnavi shedegi!";
      break;
    case "B":
      note = "Dzalian kargi shedegi!";
      break;
    case "C":
      note = "Kargi shedegi!";
      break;
    case "D":
      note = "Damakmakofilebeli shedegi!";
      break;
    case "E":
      note = "Minimaluri gamsvleli shedegi!";
      break;
    default:
      note = "Sachiroa gamocdis xelaxla chabareba!";    
} 

console.log(`Score: ${score}`);
console.log(`Grade: ${grade}`);
console.log(`Status: ${statusText}`);
console.log(`Message: ${note}`);