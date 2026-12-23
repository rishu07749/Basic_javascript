function bouncer(arr){
// console.log(arr)
let arr1=[];
for(const char of arr){
  // console.log(char)
  if(char){
    arr1.push(char)
  }
}
return arr1
console.log(arr1)
}
console.log(bouncer([7, "ate", "", false, 9]))