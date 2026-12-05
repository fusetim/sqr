import { expect, test } from 'vitest'
import { encodeFormatInfo } from './src/qrcode/format_info'

const encoded_format_info = [
    0x5412, // 0b00000
    0x5125, // 0b00001
    0x5E7C, // 0b00010
    0x5B4B, // 0b00011
    0x45F9, // 0b00100
    0x40CE, // 0b00101
    0x4F97, // 0b00110
    0x4AA0, // 0b00111
    0x77C4, // 0b01000
    0x72F3, // 0b01001
    0x7DAA, // 0b01010
    0x789D, // 0b01011
    0x662F, // 0b01100
    0x6318, // 0b01101
    0x6C41, // 0b01110
    0x6976, // 0b01111
    0x1689, // 0b10000
    0x13BE, // 0b10001
    0x1CE7, // 0b10010
    0x19D0, // 0b10011
    0x0762, // 0b10100
    0x0255, // 0b10101
    0x0D0C, // 0b10110
    0x083B, // 0b10111
    0x355F, // 0b11000
    0x3068, // 0b11001
    0x3F31, // 0b11010
    0x3A06, // 0b11011
    0x24B4, // 0b11100
    0x2183, // 0b11101
    0x2EDA, // 0b11110
    0x2BED, // 0b11111
]

test('encodeFormatInfo should encode format information correctly', () => {
    for (let i = 0; i < encoded_format_info.length; i++) {
        const ecl = (i >> 3) & 0b11; // Extract the error correction level (2 bits)
        const maskPattern = i & 0b111; // Extract the mask pattern (3 bits)
        const info = { ecl: ['M', 'L', 'H', 'Q'][ecl] as any, maskPattern } as any;
        const encoded = encodeFormatInfo(info);
        expect(encoded, "input: data: " + i + ", info:" + JSON.stringify(info) + "output(hex): 0x" + encoded.toString(16)).toBe(encoded_format_info[i]);
    }
});