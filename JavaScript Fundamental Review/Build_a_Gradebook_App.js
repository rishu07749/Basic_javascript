function getAverage(tscore){
  let totalScore=0;
  let avg=0
  for(let i=0;i<tscore.length;i++){
    totalScore+=tscore[i]
    

  }
  return avg=totalScore/tscore.length
  
}
function getGrade(studentScore){
  if(studentScore===100){
  return "A+" }else if(studentScore >= 90 &&studentScore <= 99){
    return "A"

  }else if(studentScore >= 80 && studentScore <= 89){
    return "B"
  }else if(studentScore >= 70 && studentScore <= 79){
    return "C"
  }else if(studentScore >= 60 && studentScore <= 69){
    return "D"
  }else if(studentScore >= 0 && studentScore <= 59){
    return "F"
  }
}
function hasPassingGrade(score){
let grade=getGrade(score)
console.log(grade)
  if(["A+","A","B","C","D"].includes(grade)){
    return true
  }else{

    return false
  }
  
  
}
function studentMsg(arrScore,stScore){
 let average=getAverage(arrScore);
 
 let grade=getGrade(stScore)
 let hasPass=hasPassingGrade(stScore)
 
 if(hasPass){
  return `Class average: ${average}. Your grade: ${grade}. You passed the course.`
 }else{
  return `Class average: ${average}. Your grade: ${grade}. You failed the course.`
 }
 
}
// console.log(studentMsg([15, 25, 35, 45, 55, 60, 70, 60], 75))
console.log(studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100))