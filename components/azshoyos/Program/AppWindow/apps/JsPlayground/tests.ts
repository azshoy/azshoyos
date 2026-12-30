export type PlaygroundTest = {call: string, expected: unknown}

export const tests: PlaygroundTest[] = [
  {call: "sum([1, 2, 3])", expected: 6},
  {call: "sum([5])", expected: 5},
  {call: "sum([-1, 1])", expected: 0},
  {call: "sum([])", expected: 0},
]
