function getIndexToIns(arr, num) {
  arr.sort((a, b) => a - b);

  let index = arr.findIndex((element) => element >= num);

  if (index === -1) {
    return arr.length;
  }

  return index;
}

console.log(getIndexToIns([10, 20, 30, 40, 50], 35));

console.log(getIndexToIns([20, 3, 5], 19));

console.log(getIndexToIns([], 5));
