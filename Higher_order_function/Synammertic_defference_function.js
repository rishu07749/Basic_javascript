function diffArray(arr1, arr2) {
  let firstDiff = arr1.filter((item) => !arr2.includes(item));

  let secondDiff = arr2.filter((item) => !arr1.includes(item));

  return [...firstDiff, ...secondDiff];
}

console.log(
  diffArray(
    ["diamond", "stick", "apple"],
    ["stick", "emerald", "bread"]
  )
);

