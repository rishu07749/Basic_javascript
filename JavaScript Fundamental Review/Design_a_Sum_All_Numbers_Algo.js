function sumAll(arr){
  let sum=0;
  
  let first=arr[0];
  let last=arr[1];
 
    if(first<last){
for(let i=first;i<=last;i++){
        sum+=first;
      first++
}
      
    }else if(first>last){
      for(let j=first;j>=last;j--){
        sum+=first;
      first--
      }
      
    }
    
  
  
  return sum;
}
console.log(sumAll([1, 4]))