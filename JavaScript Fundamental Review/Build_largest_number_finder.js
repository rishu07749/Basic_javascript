function largestOfAll(arr){
  let largArr=[]
  for(let i=0;i<arr.length;i++){
    console.log(arr[i])
    let result=Math.max(...arr[i])
    largArr.push(result)
    console.log(result)
    
     
    
  }
  return largArr;

}
console.log(largestOfAll([[4, 5, 1, 3], [13, 27, 18, 26], [32, 35, 37, 39], [1000, 1001, 857, 1]]))