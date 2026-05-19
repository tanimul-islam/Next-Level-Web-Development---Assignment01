# HHow do the four pillars of **OOP—Inheritance, Polymorphism, Abstraction, and Encapsulation**—help manage logic and reduce complexity in large-scale TypeScript projects?

Large TypeScript projects become hard to manage when logic is scattered, repeated, and tightly connected. OOP helps by organizing code into predictable structures, hiding unnecessary details, reusing shared behavior, and allowing different parts of the system to work through common contracts.

Like many new programming students, I have always wondered how these concepts actually work in real-world projects. I have tried to explore this from my point of view. Let’s relish the view.

## Why Large Projects Become Complex

Firstly, in a very large project, there is not a single developer working behind the scenes. Instead, multiple roles lead one project with a complicated file structure.

These types of projects are full of business logic, so repetition of logic is very common. The more repetition we create, the harder it becomes to find a bug. Also, because of all the interconnections, changing one feature can become a nightmare and break the whole codebase.

This is where OOP steps in.

## Inheritance

With the first magic, inheritance, developers are allowed to reuse one class's behavior in another class.

Such as:

```tsx
class Person
class Employee extends Person
class Student extends Person
class Admin extends Person
```

On the other hand, it is not always necessary to use inheritance. Inheritance is the best choice when there is a very clear relationship between classes. Overusing inheritance can also make the code harder to maintain.

## Polymorphism

Then we have polymorphism, which means different classes can be treated through the same interface or parent type while behaving differently.

Let’s say we have a system to send notifications to users. Now we can have a main class called `SendNotification`, and based on the medium, there could be different methods such as:`sendEmailNotification`, `sendMessageNotification`,`sendInAppNotification`.

Polymorphism makes code easier to extend. If we add a new notification type later, we do not need to rewrite the main logic. We just create a new class that follows the same structure.

## Abstraction

It is always an easier process to have a blueprint before building something. Therefore, we have abstraction, which means showing only the necessary details and hiding complex implementation.

It is more like sketching a blueprint without any color or details. All of those happen later in the implementation phase.

Abstraction helps developers focus on what something does, not how it does it. This is very useful in large projects because developers do not need to understand the full internal logic of every class to use it.

Such as:

```tsx
interface PaymentProcessor {
  pay(amount: number): void;
}
```

Now this can be used by different classes for different payment methods.

## Encapsulation

Lastly, we have encapsulation, which means keeping data and methods together inside a class and controlling access to internal details.

Encapsulation protects the internal state of an object and prevents the rest of the application from changing important data directly. This reduces complexity because other parts of the code do not need to know how something works internally. They only need to know what methods are available.

It also prevents unnecessary data manipulation.

Such as:

```tsx
user.password = "newpassword";
```

If the password parameter is public, it can be changed without any validation or hashing. Whereas, by using encapsulation, we can make it protected and change it with a method that includes validation and hashing.

## Conclusion

In short, without OOP, logic is spread around multiple functions, with many repeated conditions and the requirement of changing the codebase for a new feature.

With OOP enabled, we get access to multiple functionalities where complex logic is hidden behind methods. Related data and logic stay together.
