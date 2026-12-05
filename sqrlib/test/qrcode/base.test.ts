import { expect, test } from 'vitest'
import { versionToSize } from './src/qrcode/base'
import { calcFunctionPatternModules } from './src/qrcode/base'
import { calcVersionModules } from '../../src/qrcode/base';

const modulesPartition: { [version: number]: { functions: number, version: number, data: number } } = {
    1: { functions: 202, version: 31, data: 208 },
    2: { functions: 235, version: 31, data: 359 },
    3: { functions: 243, version: 31, data: 567 },
    4: { functions: 251, version: 31, data: 807 },
    5: { functions: 259, version: 31, data: 1079 },
    6: { functions: 267, version: 31, data: 1383 },
    7: { functions: 390, version: 67, data: 1568 },
    8: { functions: 398, version: 67, data: 1936 },
    9: { functions: 406, version: 67, data: 2336 },
    10: { functions: 414, version: 67, data: 2768 },
    11: { functions: 422, version: 67, data: 3232 },
    12: { functions: 430, version: 67, data: 3728 },
    13: { functions: 438, version: 67, data: 4256 },
    14: { functions: 611, version: 67, data: 4651 },
    15: { functions: 619, version: 67, data: 5243 },
    16: { functions: 627, version: 67, data: 5867 },
    17: { functions: 635, version: 67, data: 6523 },
    18: { functions: 643, version: 67, data: 7211 },
    19: { functions: 651, version: 67, data: 7931 },
    20: { functions: 659, version: 67, data: 8683 },
    21: { functions: 882, version: 67, data: 9252 },
    22: { functions: 890, version: 67, data: 10068 },
    23: { functions: 898, version: 67, data: 10916 },
    24: { functions: 906, version: 67, data: 11796 },
    25: { functions: 914, version: 67, data: 12708 },
    26: { functions: 922, version: 67, data: 13652 },
    27: { functions: 930, version: 67, data: 14628 },
    28: { functions: 1203, version: 67, data: 15371 },
    29: { functions: 1211, version: 67, data: 16411 },
    30: { functions: 1219, version: 67, data: 17483 },
    31: { functions: 1227, version: 67, data: 18587 },
    32: { functions: 1235, version: 67, data: 19723 },
    33: { functions: 1243, version: 67, data: 20891 },
    34: { functions: 1251, version: 67, data: 22091 },
    35: { functions: 1574, version: 67, data: 23008 },
    36: { functions: 1582, version: 67, data: 24272 },
    37: { functions: 1590, version: 67, data: 25568 },
    38: { functions: 1598, version: 67, data: 26896 },
    39: { functions: 1606, version: 67, data: 28256 },
    40: { functions: 1614, version: 67, data: 29648 },
};

test('ensure calcFunctionPatternModules is conformed to the spec', () => {
    for (const [version, expected] of Object.entries(modulesPartition)) {
        const actual = calcFunctionPatternModules(parseInt(version));
        expect(actual, `for version ${version}`).toEqual(expected.functions);
    }
});

test('ensure calcVersionModules is correct', () => {
    for (const [version, expected] of Object.entries(modulesPartition)) {
        const actual = calcVersionModules(parseInt(version));
        expect(actual, `for version ${version}`).toEqual(expected.version);
    }
});

test('ensure calcDataModules is correct', () => {
    for (const [version, expected] of Object.entries(modulesPartition)) {
        const size = versionToSize(parseInt(version));
        const totalModules = size * size;
        const actual = totalModules - calcFunctionPatternModules(parseInt(version)) - calcVersionModules(parseInt(version));
        expect(actual, `for version ${version}`).toEqual(expected.data);
    }
});