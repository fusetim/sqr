import { expect, test } from 'vitest'
import { fn } from 'sqrlib'

test('fn should produccce hello world', () => {
  expect(fn()).toBe("Hello, tsdown!")
})