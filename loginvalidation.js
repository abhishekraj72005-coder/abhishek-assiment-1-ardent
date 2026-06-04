function login(username, password) {
  if (username === "admin" && password === "12345") {
    return "Login Successful";
  }
  return "Invalid Credentials";
}

console.log(login("admin", "12345"));