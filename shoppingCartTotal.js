const cart = [100, 200, 300];

const total = cart.reduce((sum, item) => sum + item, 0);

console.log(total);