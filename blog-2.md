# How do `Generics` allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

In large projects, we often write functions or components that should work with different types of data. Generics allow us to write reusable functions, classes, interfaces, and components that can work with many data types while still preserving the exact type information. Instead of using `any`, generics let TypeScript remember what type was passed in and return the correct type back.

Let’s start with an example:

```tsx
function getFirstNumber(arr: number[]): number {
  return arr[0];
}

function getFirstString(arr: string[]): string {
  return arr[0];
}
```

Here, the logic is the same, but the data types are different. If we are making functions for API responses, different users may need different types of responses returned to the frontend. This depends on what the user needs. It can be product information, or it can be user information.

If we keep writing different functions for all the responses, this creates unnecessary repetition. In a large project, repeating the same logic for different types makes the code harder to maintain. Generic functions solve this issue for us.

We can use the following:

```tsx
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
```

Instead of creating separate response interfaces for every API, generics let us create one reusable response structure. The `data` type changes depending on what the API returns, but TypeScript still knows the exact type.

Here, `T` works like a placeholder where we can determine the type of data the function will work with and return. It is like reusable blanks in the type system. Instead of hardcoding one type, we allow TypeScript to fill in the correct type based on the data passed in.

## Why Not Use `any`?

Now there is another question: why can’t we simply use `any` and have the repetition problem solved?

Using `any` for this task makes the function vulnerable for the codebase. The following code will work:

```tsx
function getFirstItem(arr: any[]): any {
  return arr[0];
}
```

But this is unprotected code with no TypeScript safety. `any` removes TypeScript’s safety, while generics preserve it. Generics let the code stay flexible without becoming careless.

## Generics in Utility Functions and Interfaces

When we work on large projects, we get to use a lot of utility functions, which makes the codebase easier to read and maintain. This is another great contribution of generics.

Moreover, it is not only about functions. Interfaces can be generic too.

```tsx
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}
```

Now this interface is reusable with different data:

```tsx
type UserResponse = ApiResponse<User>;
type ProductResponse = ApiResponse<Product>;
```

## Generic Constraints

There is still another loophole: what if a generic starts accepting everything, while we only want certain types of data? This is where constraints come in. We can use constraints to limit the type of data accepted and returned.

```tsx
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}
```

This is important because generics are not just “anything allowed.” They can still be controlled.

## Generics with `keyof`

We can also use `keyof` to prevent unexpected keys.

```tsx
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

This shows the real power of generics. The function is reusable for any object, but TypeScript still prevents invalid keys.

## Conclusion

In conclusion, generics help TypeScript developers write reusable code without losing type safety. They reduce repetition, make functions and interfaces more flexible, and allow TypeScript to keep track of the exact data type being used. Instead of choosing between flexibility and safety, generics allow us to have both.
