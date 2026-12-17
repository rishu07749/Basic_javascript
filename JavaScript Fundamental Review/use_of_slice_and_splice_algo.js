function frankenSplice(arr,arr1,index){

  let merge=[...arr1]
  merge.splice(index,0,...arr);
  console.log(merge)
  return merge;
}
console.log(frankenSplice([1, 2, 3], [4, 5], 1))