import { expect, test } from 'vitest'
import { encodeVersionInfo } from './src/qrcode/version_info'

const encoded_version_info = [
    0x07C94, // Version 7
    0x085BC, // Version 8
    0x09A99, // Version 9
    0x0A4D3, // Version 10
    0x0BBF6, // Version 11
    0x0C762, // Version 12
    0x0D847, // Version 13
    0x0E60D, // Version 14
    0x0F928, // Version 15
    0x10B78, // Version 16
    0x1145D, // Version 17
    0x12A17, // Version 18
    0x13532, // Version 19
    0x149A6, // Version 20
    0x15683, // Version 21
    0x168C9, // Version 22
    0x177EC, // Version 23
    0x18EC4, // Version 24
    0x191E1, // Version 25
    0x1AFAB, // Version 26
    0x1B08E, // Version 27
    0x1CC1A, // Version 28
    0x1D33F, // Version 29
    0x1ED75, // Version 30
    0x1F250, // Version 31
    0x209D5, // Version 32
    0x216F0, // Version 33
    0x228BA, // Version 34
    0x2379F, // Version 35
    0x24B0B, // Version 36
    0x2542E, // Version 37
    0x26A64, // Version 38
    0x27541, // Version 39
    0x28C69, // Version 40
];

test('encodeVersionInfo should encode version information correctly', () => {
    for (let version = 7; version <= 40; version++) {
        const encoded = encodeVersionInfo(version);
        expect(encoded, "Version: " + version + ", output(hex): 0x" + encoded.toString(16)).toBe(encoded_version_info[version - 7]);
    }
});