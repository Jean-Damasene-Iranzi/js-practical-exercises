
function sortProducts(array){
  const result = array.sort((a,b) => a.cost - b.cost)
  return result;
}

const products = [
  { name: "Laptop", cost: 1200 },
  { name: "Headphones", cost: 150 },
  { name: "Keyboard", cost: 85 },
  { name: "Monitor", cost: 300 }
];

console.log(sortProducts(products))