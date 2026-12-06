import { calcAlignmentPatternLocations } from "./pattern";

/** 
 * QR Code, representation of the QR Code as a 2D matrix of on/off pixels.
 * The size of the matrix is determined by the version of the QR Code.
 */
export interface QRCode {
    /** The size of the QR Code, meaning the width/height in pixels of the QR Code matrix. */
    size: number;
    /** The matrix of the QR Code, represented as a 1D array of booleans.
     * The matrix is stored in row-major order, where each boolean represents a pixel.
     * The value `true` represents a dark pixel, and `false` represents a light pixel.
     */
    matrix: boolean[] | PixelData[];
}

/** Pixel data helper
 * Enable us to differentiate between data pixels and pattern pixels in the QR Code matrix. 
 */
export enum PixelData {
    DataZero = 0,
    DataOne = 1,
    PatternZero = 2,
    PatternOne = 3,
    FormatZero = 4,
    FormatOne = 5,
    VersionZero = 6,
    VersionOne = 7,
    Unset = 8
}

/** The error correction level of the QR Code, which determines the amount of error correction that can be applied to the QR Code.
 * The error correction level can be one of the following values:
 * - 'L': Low (7% of codewords can be restored)
 * - 'M': Medium (15% of codewords can be restored)
 * - 'Q': Quartile (25% of codewords can be restored)
 * - 'H': High (30% of codewords can be restored)
 */
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

/**
 * The format information of the QR Code, which includes the error correction level and the mask pattern.
 */
export interface FormatInfo {
    /** The error correction level of the QR Code, which determines the amount of error correction that can be applied to the QR Code. */
    ecl: ErrorCorrectionLevel;
    /** The mask pattern of the QR Code, which determines how the data is masked in the QR Code matrix. */
    maskPattern: number;
}

/**
 * The version and format information of the QR Code, which includes the version number and the format information.
 * The version number determines the size of the QR Code matrix, and the format information includes the error correction level and the mask pattern.
 * This interface is used to represent the version and format information of a QR Code.
 */
export interface VersionAndFormatInfo {
    /** The version of the QR Code, which determines the size of the QR Code matrix. */
    version: number;
    /** The format information of the QR Code, which includes the error correction level and the mask pattern. */
    formatInfo: FormatInfo;
}

/** The data encoding mode of the QR Code, which determines how the data is encoded in the QR Code.
 * The data encoding mode can be one of the following values:
 * - 'numeric': Numeric mode, which encodes numeric data (0-9) only.
 * - 'alphanumeric': Alphanumeric mode, which encodes alphanumeric data (0-9, A-Z, space, $, %, *, +, -, ., /, :) only.
 * - 'byte': Byte mode, which encodes data in bytes (8 bits) and can encode any data.
 * - 'kanji': Kanji mode, which encodes Kanji characters using the Shift JIS character set.
 */
export type DataEncoding = 'numeric' | 'alphanumeric' | 'byte' | 'kanji';


/** Converts a QR Code version number to the corresponding size of the QR Code matrix.
 * @param version - The QR Code version number.
 * @returns The size of the QR Code matrix.
 */
export function versionToSize(version: number): number {
    return (version * 4) + 17;
}

/** Calculates the number of function pattern modules in a QR Code of the specified version.
 * @param version - The QR Code version number.
 * @returns The number of function pattern modules.
 */
export function calcFunctionPatternModules(version: number): number {
    const size = versionToSize(version);
    const finders = 3 * (7 * 7); // 3 finder patterns, each 7x7
    const finderSeparators = 3 * (7 + 7 + 1); // 3 white borders around the finders, each 7+7+1 modules
    const timingPatterns = (size - 16) * 2; // 2 timing patterns, each (size - 16) modules

    // Alignment patterns are placed at the calculated locations, excluding the finder patterns.
    // The number of alignment patterns is (number of locations)^2 - 3 (for the 3 finder patterns).
    const ap_by_row = calcAlignmentPatternLocations(version).length;
    const ap_count = version === 1 ? 0 : ap_by_row ** 2 - 3;
    let alignmentPatterns = ap_count * (5 * 5);

    // Remove the overlap of alignment patterns with finder patterns (if any).
    if (ap_by_row > 2) {
        alignmentPatterns -= 2 * 5 * (ap_by_row - 2)
    }

    return finders + finderSeparators + timingPatterns + alignmentPatterns;
}

/**
 * Calculates the number of version modules in a QR Code of the specified version.
 * @param version - The QR Code version number.
 * @returns The number of version modules.
 */
export function calcVersionModules(version: number): number {
    if (version < 1 || version > 40) {
        throw new Error(`Invalid QR Code version: ${version}. Version must be between 1 and 40.`);
    }
    return version < 7 ? 31 : 67;
}

/**
 * Calculates the number of data modules in a QR Code of the specified version.
 * @param version - The QR Code version number.
 * @returns The number of data modules.
 */
export function calcDataModules(version: number): number {
    const size = versionToSize(version);
    const totalModules = size * size;
    const functionPatternModules = calcFunctionPatternModules(version);
    const versionModules = calcVersionModules(version);
    return totalModules - functionPatternModules - versionModules;
}

export const dataModulesPerVersion: { [version: number]: number } = {};
for (let version = 1; version <= 40; version++) {
    dataModulesPerVersion[version] = calcDataModules(version);
}

/**
 * Find the minimum version that can accommodate the given number of data codewords.
 * @param codewords - The number of data codewords to accommodate.
 * @returns The minimum QR Code version that can accommodate the given number of data codewords.
 */
export function findMinimumVersion(codewords: number): number {
    const dataModules = codewords * 8; // Each codeword is 8 bits
    if (dataModules <= dataModulesPerVersion[1]) return 1;
    if (dataModules > dataModulesPerVersion[40]) throw new Error(`Data codewords exceed maximum capacity for QR Code version 40.`);

    // Binary search for the minimum version that can accommodate the given number of data codewords.
    let low = 2;
    let high = 39;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (dataModules <= dataModulesPerVersion[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return low;
}