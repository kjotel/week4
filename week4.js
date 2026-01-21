// Task: Example (demonstrating how to complete a task)
// Create a function that returns the circumference of a circle given the radius
function calculateCircumference(radius) {
  return 2 * Math.PI * radius;
}

// Task 1
// Create a list (array) "people" and populate it with the names from https://github.com/MM-203/misc/blob/main/text/names.txt
const people = [
  "Benedict Thompson",
  "Lennon Kline",
  "Trinity Cox",
  "Angela Willis",
  "Oliwia Walter",
  "Halle Orozco",
  "Gregory Carrillo",
  "Leyla Dalton",
  "Roosevelt Harrington",
  "Antonia Aguilar",
];

// Task 2
// Output all the names in the list people
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// Task 3
// Output only the longest name in the list people
let longestName = people[0];

for (let i = 1; i < people.length; i++) {
  if (people[i].length > longestName.length) {
    longestName = people[i];
  }
}

console.log(longestName);

// Task 4
// Output all the names in alphabetical order.
const sortedPeople = [...people].sort();

sortedPeople.forEach((person) => {
  console.log(person);
});

// Task 5
// Output all the names in order from longest to shortest last name.
// NB! last name (not full name)
const sortedByLastNameLength = [...people].sort((a, b) => {
  const lastNameA = a.split(" ").slice(-1)[0];
  const lastNameB = b.split(" ").slice(-1)[0];

  return lastNameB.length - lastNameA.length;
});

sortedByLastNameLength.forEach((person) => {
  console.log(person);
});

// Task 6
// Fix the following code

function f(ps) {
  var o = [];
  for (var i = 0; i < 10; i++)
    o.push({ firstName: ps[i].split(" ")[0], lastName: ps[i].split(" ")[1] });
  return o;
}

people = f(people);
console.log(people);

// FIXED:

function f(ps) {
  const o = [];

  for (let i = 0; i < ps.length; i++) {
    const parts = ps[i].split(" ");
    const firstName = parts[0];
    const lastName = parts[parts.length - 1];

    o.push({ firstName: firstName, lastName: lastName });
  }

  return o;
}

const peopleObjects = f(people);
console.log(peopleObjects);
