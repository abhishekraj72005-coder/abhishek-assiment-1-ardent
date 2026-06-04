const user1 = { name: "abhishek" };
const user2 = { city: "Kolkata" };

const profile = { ...user1, ...user2 };

console.log(profile);