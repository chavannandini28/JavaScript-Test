function sortProducts(products) {
  return products.sort((a, b) => a.price - b.price);
}

const products = [
  { name: "Keyboard", price: 499 },
  { name: "Monitor", price: 8999 },
  { name: "Mouse", price: 299 }
];

console.log(sortProducts(products));