# `typescript/no-unsafe-call`

An `any` value is called as a function. Nothing checks that it is a function, or which arguments it takes.

## Fails

```ts fails
export function greet(text: string): unknown {
  const plugin = JSON.parse(text);

  return plugin.greet();
}
```

## Fix

Data can't carry functions. Decode the data into a name, then call a typed function you own.

```ts passes
const greetings = {
  casual: (): string => 'Hi',
  formal: (): string => 'Good day',
};

export function greet(text: string): string {
  const style: unknown = JSON.parse(text);

  if (style === 'casual' || style === 'formal') {
    return greetings[style]();
  }

  throw new TypeError('Unknown greeting style');
}
```

For an untyped library, install or write its types (`declare module`) instead of calling it as `any`.
