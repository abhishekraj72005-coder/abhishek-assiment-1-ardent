const products = [
  { id: 1, name: "Mobile" },
  { id: 2, name: "Laptop" }
];

const product = products.find(p => p.id === 2);

console.log(product);