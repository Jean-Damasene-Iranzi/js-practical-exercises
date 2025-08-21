function oddSquares(arr){
   let oddNums = arr.filter(num => num % 2 !== 0);
   let squares = oddNums.map(elem => elem * elem);
   return squares;
}

console.log(oddSquares([1, 2, 3, 4, 5, 6]));