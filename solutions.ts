//Problem 1:

function filterEvenNumbers(nums: number[]): number[] {
  return nums.filter((num) => num % 2 == 0);
}

filterEvenNumbers([1, 2, 3, 4, 5, 6]);

//Problem 2

function reverseString(str: String): String {
  return str.split("").reverse().join("");
}

reverseString("typescript");

//Problem 3

type StringOrNumber = String | Number;

function checkType(input: StringOrNumber): String {
  const output = typeof input;
  return output[0].toUpperCase() + output.slice(1);
}

checkType("Hello");
checkType(42);

//Problem  4

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");

//Problem 5

interface Book {
  title: String;
  author: String;
  publishedYear: Number;
}

function toggleReadStatus(book: Book): Book & { isRead: Boolean } {
  return {
    ...book,
    isRead: true,
  };
}
const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
toggleReadStatus(myBook);

//Problem 6

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: String;

  constructor(name: string, age: number, grade: String) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

//Problem 7
function getIntersection(arr1: Number[], arr2: Number[]): Number[] {
  return arr1.filter((num) => arr2.includes(num));
}

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
