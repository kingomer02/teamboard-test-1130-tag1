interface Person { name: string; age: number; email?: string; }
const alex: Person = { name: "Alex", age: 29 };
const sam: Person = { name: "Sam", age: 31, email: "sam@example.com" };
const invalid: Person = { name: "Jo" };
function greet(person: Person): string { return person.email ? `Hallo ${person.name} (${person.email})` : `Hallo ${person.name}`; }
console.log(greet(alex)); console.log(greet(sam));
