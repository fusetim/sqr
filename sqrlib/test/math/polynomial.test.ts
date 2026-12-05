import { expect, test } from 'vitest'
import { polynomialMultiply, polynomialAdd, polynomialDivide, type Polynomial } from './src/math/polynomial'
import { polynomialShiftLeft } from '../../src/math/polynomial';

test('polynomialMultiply should multiply two polynomials correctly -- x² + 1 and x', () => {
    const a: Polynomial = [1, 0, 1]; // Represents 1 + 0x + 1x^2
    const b: Polynomial = [0, 1];    // Represents 0 + 1x

    const expected: Polynomial = [0, 1, 0, 1]; // Represents 0 + 1x + 0x^2 + 1x^3
    const actual = polynomialMultiply(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialMultiply should multiply two polynomials correctly -- 2x² + 3x + 5 and x + 1', () => {
    const a: Polynomial = [5, 3, 2]; // Represents 5 + 3x + 2x^2
    const b: Polynomial = [1, 1];    // Represents 1 + 1x

    const expected: Polynomial = [5, 8, 5, 2]; // Represents 5 + 8x + 5x^2 + 2x^3
    const actual = polynomialMultiply(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialMultiply should multiply two polynomials correctly -- 0 and any polynomial', () => {
    const a: Polynomial = [0]; // Represents 0
    const b: Polynomial = [1, 2, 3]; // Represents 1 + 2x + 3x^2

    const expected: Polynomial = [0]; // Represents 0
    const actual = polynomialMultiply(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialMultiply should multiply two polynomials correctly -- 1 and any polynomial', () => {
    const a: Polynomial = [1]; // Represents 1
    const b: Polynomial = [4, 5, 6]; // Represents 4 + 5x + 6x^2

    const expected: Polynomial = [4, 5, 6]; // Represents 4 + 5x + 6x^2
    const actual = polynomialMultiply(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialMultiply should multiply two polynomials correctly -- x² + 2x + 3 and 4x² + 5x + 6', () => {
    const a: Polynomial = [3, 2, 1]; // Represents 3 + 2x + 1x^2
    const b: Polynomial = [6, 5, 4]; // Represents 6 + 5x + 4x^2

    const expected: Polynomial = [18, 27, 28, 13, 4]; // Represents 18 + 27x + 28x^2 + 13x^3 + 4x^4
    const actual = polynomialMultiply(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialAdd should add two polynomials correctly -- x² + 1 and x', () => {
    const a: Polynomial = [1, 0, 1]; // Represents 1 + 0x + 1x^2
    const b: Polynomial = [0, 1];    // Represents 0 + 1x

    const expected: Polynomial = [1, 1, 1]; // Represents 1 + 1x + 1x^2
    const actual = polynomialAdd(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialAdd should add two polynomials correctly -- x² + 1 and -x²', () => {
    const a: Polynomial = [1, 0, 1]; // Represents 1 + 0x + 1x^2
    const b: Polynomial = [0, 0, -1]; // Represents 0 + 0x - 1x^2

    const expected: Polynomial = [1]; // Represents 1 
    const actual = polynomialAdd(a, b);

    expect(actual).toEqual(expected);
});

test('polynomialDivide should divide two polynomials correctly -- x² + 1 by x', () => {
    const dividend: Polynomial = [1, 0, 1]; // Represents 1 + 0x + 1x^2
    const divisor: Polynomial = [0, 1];     // Represents 0 + 1x

    const expectedQuotient: Polynomial = [0, 1]; // Represents 0 + 1x
    const expectedRemainder: Polynomial = [1];   // Represents 1

    const { quotient, remainder } = polynomialDivide(dividend, divisor);

    expect(quotient).toEqual(expectedQuotient);
    expect(remainder).toEqual(expectedRemainder);
});

test('polynomialDivide should divide two polynomials correctly -- 2x² + 3x + 5 by x + 1', () => {
    const dividend: Polynomial = [5, 3, 2]; // Represents 5 + 3x + 2x^2
    const divisor: Polynomial = [1, 1];     // Represents 1 + 1x

    const expectedQuotient: Polynomial = [1, 2]; // Represents 1 + 2x
    const expectedRemainder: Polynomial = [4];    // Represents 4

    const { quotient, remainder } = polynomialDivide(dividend, divisor);

    expect(quotient).toEqual(expectedQuotient);
    expect(remainder).toEqual(expectedRemainder);
});

test('polynomialDivide should throw an error when dividing by zero polynomial', () => {
    const dividend: Polynomial = [1, 2, 3]; // Represents 1 + 2x + 3x^2
    const divisor: Polynomial = [0];        // Represents 0

    expect(() => polynomialDivide(dividend, divisor)).toThrow("Cannot divide by zero polynomial.");
});

test('polynomialShiftLeft should shift polynomial correctly', () => {
    const poly: Polynomial = [1, 2, 3]; // Represents 1 + 2x + 3x^2
    const positions = 2;

    const expected: Polynomial = [0, 0, 1, 2, 3]; // Represents 0 + 0x + 1x^2 + 2x^3 + 3x^4
    const actual = polynomialShiftLeft(poly, positions);

    expect(actual).toEqual(expected);
});