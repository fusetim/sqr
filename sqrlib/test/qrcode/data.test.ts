import { expect, test } from 'vitest'
import { encodeUTF8, getDataCodewords } from './src/qrcode/data'
import { toHexString } from '../utils/hex';
import { ErrorCorrectionLevel } from '../../src/qrcode/base';
import { encodeData } from '../../src/qrcode/data';

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - simple letter: A', () => {
    const input = "A";
    const expected = new Uint8Array([0x71, 0xA4, 0x01, 0x41]); // ECI UTF-8 header + 'A'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - simple letter: Z', () => {
    const input = "Z";
    const expected = new Uint8Array([0x71, 0xA4, 0x01, 0x5A]); // ECI UTF-8 header + 'Z'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - simple letter: a', () => {
    const input = "a";
    const expected = new Uint8Array([0x71, 0xA4, 0x01, 0x61]); // ECI UTF-8 header + 'a'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - UTF-8 letter: à', () => {
    const input = "à";
    const expected = new Uint8Array([0x71, 0xA4, 0x02, 0xC3, 0xa0]); // ECI UTF-8 header + 'à'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - UTF-8 letter: é', () => {
    const input = "é";
    const expected = new Uint8Array([0x71, 0xA4, 0x02, 0xC3, 0xA9]); // ECI UTF-8 header + 'é'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - simple sentence: Hello, World!', () => {
    const input = "Hello, World!";
    const expected = new Uint8Array([0x71, 0xA4, 0x0D, 0x48, 0x65, 0x6C, 0x6C, 0x6F, 0x2C, 0x20, 0x57, 0x6F, 0x72, 0x6C, 0x64, 0x21]); // ECI UTF-8 header + 'Hello, World!'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - UTF-8 sentence: Bonne soirée !', () => {
    const input = "Bonne soirée !";
    const expected = new Uint8Array([0x71, 0xA4, 0x0F, 0x42, 0x6F, 0x6E, 0x6E, 0x65, 0x20, 0x73, 0x6F, 0x69, 0x72, 0xC3, 0xA9, 0x65, 0x20, 0x21]); // ECI UTF-8 header + 'Bonne soirée !'
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('encodeUTF8 should encode a string to ECI UTF-8 bytes - empty string', () => {
    const input = "";
    const expected = new Uint8Array([0x71, 0xA4, 0x00]); // ECI UTF-8 header + empty string
    const actual = encodeUTF8(input);

    const expectedHex = toHexString(expected);
    const actualHex = toHexString(actual);

    expect(actualHex).toEqual(expectedHex);
});

test('getDataCodewords should return the correct number of data codewords for version 1 and error correction level L', () => {
    const version = 1;
    const ecl: ErrorCorrectionLevel = 'L';
    const expectedDataCodewords = 19; // For version 1 and error correction level L, there are 19 data codewords
    const actualDataCodewords = getDataCodewords(version, ecl);

    expect(actualDataCodewords).toEqual(expectedDataCodewords);
});

const DataCodewords = [
    {"L": 19, "M": 16, "Q": 13, "H": 9}, // Version 1
    {"L": 34, "M": 28, "Q": 22, "H": 16}, // Version 2
    {"L": 55, "M": 44, "Q": 34, "H": 26}, // Version 3
    {"L": 80, "M": 64, "Q": 48, "H": 36}, // Version 4
    {"L": 108, "M": 86, "Q": 62, "H": 46}, // Version 5
    {"L": 136, "M": 108, "Q": 76, "H": 60}, // Version 6
    {"L": 156, "M": 124, "Q": 88, "H": 66}, // Version 7
    {"L": 194, "M": 154, "Q": 110, "H": 86}, // Version 8
    {"L": 232, "M": 182, "Q": 132, "H": 100}, // Version 9
    {"L": 274, "M": 216, "Q": 154, "H": 122}, // Version 10
    {"L": 324, "M": 254, "Q": 180, "H": 140}, // Version 11
    {"L": 370, "M": 290, "Q": 206, "H": 158}, // Version 12
    {"L": 428, "M": 334, "Q": 244, "H": 180}, // Version 13
    {"L": 461, "M": 365, "Q": 261, "H": 197}, // Version 14
    {"L": 523, "M": 415, "Q": 295, "H": 223}, // Version 15
    {"L": 589, "M": 453, "Q": 325, "H": 253}, // Version 16
    {"L": 647, "M": 507, "Q": 367, "H": 283}, // Version 17
    {"L": 721, "M": 563, "Q": 397, "H": 313}, // Version 18
    {"L": 795, "M": 627, "Q": 445, "H": 341}, // Version 19
    {"L": 861, "M": 669, "Q": 485, "H": 385}, // Version 20
    {"L": 932, "M": 714, "Q": 512, "H": 406}, // Version 21
    {"L": 1006, "M": 782, "Q": 568, "H": 442}, // Version 22
    {"L": 1094, "M": 860, "Q": 614, "H": 464}, // Version 23
    {"L": 1174, "M": 914, "Q": 664, "H": 514}, // Version 24
    {"L": 1276, "M": 1000, "Q": 718, "H": 538}, // Version 25
    {"L": 1370, "M": 1062, "Q": 754, "H": 596}, // Version 26
    {"L": 1468, "M": 1128, "Q": 808, "H": 628}, // Version 27
    {"L": 1531, "M": 1193, "Q": 871, "H": 661}, // Version 28
    {"L": 1631, "M": 1267, "Q": 911, "H": 701}, // Version 29
    {"L": 1735, "M": 1373, "Q": 985, "H": 745}, // Version 30
    {"L": 1843, "M": 1455, "Q": 1033, "H": 793}, // Version 31
    {"L": 1955, "M": 1541, "Q": 1115, "H": 845}, // Version 32
    {"L": 2071, "M": 1631, "Q": 1171, "H": 901}, // Version 33
    {"L": 2191, "M": 1725, "Q": 1231, "H": 961}, // Version 34
    {"L": 2306, "M": 1812, "Q": 1286, "H": 986}, // Version 35
    {"L": 2434, "M": 1914, "Q": 1354, "H": 1054}, // Version 36
    {"L": 2566, "M": 1992, "Q": 1426, "H": 1096}, // Version 37
    {"L": 2702, "M": 2102, "Q": 1502, "H": 1142}, // Version 38
    {"L": 2812, "M": 2216, "Q": 1582, "H": 1222}, // Version 39
    {"L": 2956, "M": 2334, "Q": 1666, "H": 1276} // Version 40
];

test('getDataCodewords should return the correct number of data codewords for all versions and error correction levels', () => {
    for (let version = 1; version <= 40; version++) {
        for (const ecl of ['L', 'M', 'Q', 'H'] as ErrorCorrectionLevel[]) {
            const expectedDataCodewords = DataCodewords[version - 1][ecl];
            const actualDataCodewords = getDataCodewords(version, ecl);
            expect(actualDataCodewords).toEqual(expectedDataCodewords);
        }
    }
});

test('encodeData should be able to build a datastream for 441 UTF-8 bytes in a version 19 QR code in Q mode', () => {
    const data = 'A'.repeat(441);
    const result = encodeData(data, 19, 'Q');
    expect(result.version).toBe(19);
    expect(result.datastream.length).toBeGreaterThan(0);
    expect(result.datastream.length).toBe(442 + 2 + 1); // 442 bytes of data + 2 bytes for ECI header + 1 byte for length indicator
});

test('encodeData should throw an error if the data is too long for the specified version and error correction level', () => {
    const data = 'A'.repeat(442); // 442 bytes of data
    expect(() => encodeData(data, 19, 'Q')).toThrow("Data too long for QR code version 19 with error correction level Q");
});

test('encodeData should have a terminator byte if the data length is less than the maximum for the specified version and error correction level', () => {
    const data = 'A'.repeat(440); // 440 bytes of data
    const result = encodeData(data, 19, 'Q');
    const terminatorByte = result.datastream[result.datastream.length - 1];
    expect(terminatorByte).toBe(0); // The last byte should be the terminator byte (0)
});

test('encodeData should have padding bytes if the data length is less than the maximum for the specified version and error correction level', () => {
    const data = 'A'.repeat(437); // 437 bytes of data
    const result = encodeData(data, 19, 'Q');
    const paddingBytes = result.datastream.slice(result.datastream.length - 4); // Get the last 4 bytes
    expect(paddingBytes[0]).toBe(0x00); // Expect the terminator byte to be 0x00
    expect(paddingBytes[1]).toBe(0xEC); // The first padding byte should be 0xEC
    expect(paddingBytes[2]).toBe(0x11); // The second padding byte should be 0x11
    expect(paddingBytes[3]).toBe(0xEC); // The third padding byte should be 0xEC
});
