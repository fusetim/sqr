import { expect, test } from 'vitest'
import { bchEncode } from './src/qrcode/ecc/bch'

test('bchEncode should encode 5-bit data correctly', () => {
    const testCases = [
        { input: 0b00000, expected: 0b000000000000000 },
        { input: 0b00001, expected: 0b000010100110111 },
        { input: 0b11111, expected: 0b111111111111111 },
        { input: 0b10101, expected: 0b101011001000111 },
        { input: 0b01010, expected: 0b010100110111000 },
    ];

    for (const { input, expected } of testCases) {
        const encoded = bchEncode(input);
        expect(encoded, "Input: 0b" + input.toString(2).padStart(5, '0') + ", Expected: 0b" + expected.toString(2).padStart(15, '0') + ", Got: 0b" + encoded.toString(2).padStart(15, '0')).toBe(expected);
    }
});