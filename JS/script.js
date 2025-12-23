function hello(name, age) {
  console.log(typeof name);
  console.log(typeof age);

  return (`Привет, ${name}! Твой возраст: ${age}`);
}

console.log(hello("dima", 52));
console.log(hello("sanya", 67));
console.log(hello("alex", 42));