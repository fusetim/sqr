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
  matrix: boolean[];
}

/** QRCode options. */
export interface Options {
    errorCorrectionLevel?: ErrorCorrectionLevel;
}

/** Pixel data helper
 * Enable us to differentiate between data pixels and pattern pixels in the QR Code matrix. 
 */
enum PixelData {
    DataZero = 0,
    DataOne = 1,
    PatternZero = 2,
    PatternOne = 3,
    Unset = 4
}

/** The error correction level of the QR Code, which determines the amount of error correction that can be applied to the QR Code.
 * The error correction level can be one of the following values:
 * - 'L': Low (7% of codewords can be restored)
 * - 'M': Medium (15% of codewords can be restored)
 * - 'Q': Quartile (25% of codewords can be restored)
 * - 'H': High (30% of codewords can be restored)
 */
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

/** The version information of the QR Code, which includes the version number and the error correction level.
 * @param version - The actual QRCode version number, which can be used to determine the size of the QR Code matrix.
 * @param ecl - The error correction level of the QR Code, which determines the amount of error correction that
 *              can be applied to the QR Code.
 */
export interface VersionInfo {
    /** The actual QRCode version number, which can be used to determine the size of the QR Code matrix.
     * The size of the QR Code matrix can be calculated as (version * 4) + 17.
     * Accepted version numbers are from 1 to 40, inclusive.
     */
    version: number;
    /** The error correction level of the QR Code, which determines the amount of error correction 
     * that can be applied to the QR Code.
     */
    ecl: ErrorCorrectionLevel;
}

/** The data encoding mode of the QR Code, which determines how the data is encoded in the QR Code.
 * The data encoding mode can be one of the following values:
 * - 'numeric': Numeric mode, which encodes numeric data (0-9) only.
 * - 'alphanumeric': Alphanumeric mode, which encodes alphanumeric data (0-9, A-Z, space, $, %, *, +, -, ., /, :) only.
 * - 'byte': Byte mode, which encodes data in bytes (8 bits) and can encode any data.
 * - 'kanji': Kanji mode, which encodes Kanji characters using the Shift JIS character set.
 */
export type DataEncoding = 'numeric' | 'alphanumeric' | 'byte' | 'kanji';

/**
 * Generates a QR Code from the given data and options.
 * @param data The data to encode in the QR Code.
 * @param options The options for generating the QR Code.
 * @returns The generated QR Code.
 */
export function generate(data: string, options?: Options): QRCode {
    // For the purpose of this example, we will return a dummy QR Code with a fixed size and matrix.
    const version = Math.max(1, Math.min(40, data.length)); // Dummy version calculation based on data length
    const size = versionToSize(version);
    let matrix : PixelData[] = new Array(size * size).fill(PixelData.Unset);
    putPositionPatterns(matrix, size);
    putAlignmentPattern(matrix, version);
    putTimingPatterns(matrix, size);

    const finalMatrix = matrix.map(pixel => pixel % 2 === 1 ? true : false);
    return {
        size: size,
        matrix: finalMatrix
    };
}

function putPositionPatterns(matrix: PixelData[], size: number): void {
    const finderSize = 7;
    const positions = [
        { x: 0, y: 0 },
        { x: size - finderSize, y: 0 },
        { x: 0, y: size - finderSize }
    ];

    // Place the finder patterns (position detection patterns) in the QR Code matrix.
    // The finder patterns are 7x7 squares with a specific pattern of dark and light pixels.
    // We also need to account for the 1-pixel white border around the finder patterns, so we will place them in a 9x9 area.
    const pattern: string = "000000000\n011111110\n010000010\n010111010\n010111010\n010111010\n010000010\n011111110\n000000000";
    for (const pos of positions) {
        for (let y = 0; y < finderSize+2; y++) {
            for (let x = 0; x < finderSize+2; x++) {
                const mx = pos.x + x - 1;
                const my = pos.y + y - 1;
                if (mx < 0 || mx >= size || my < 0 || my >= size) {
                    continue; // Skip out-of-bounds positions
                }
                const pixelValue = pattern[y * (finderSize + 2 + 1) + x]; // +1 for the newline character
                matrix[my* size + mx] = pixelValue === '1' ? PixelData.PatternOne : PixelData.PatternZero;
            }
        }
    }
}

function putAlignmentPattern(matrix: PixelData[], version: number): void {
    const pattern: string = "11111\n10001\n10101\n10001\n11111";
    const patternSize = 5;
    
    const size = versionToSize(version);
    const locations = calcAlignmentPatternLocations(version);
    for (let i = 0; i < locations.length; i++) {
        for (let j = 0; j < locations.length; j++) {
            // Skip the alignment pattern if it overlaps with the position detection patterns (finder)
            if ((i === 0 && j === 0) || (i === 0 && j === locations.length - 1) || (i === locations.length - 1 && j === 0)) {
                continue;
            }

            // Place the alignment pattern at the specified location in the QR Code matrix.
            const x = locations[i];
            const y = locations[j];
            for (let k = 0; k < patternSize; k++) {
                for (let l = 0; l < patternSize; l++) {
                    const mx = x + l - 2;
                    const my = y + k - 2;
                    if (mx < 0 || mx >= size || my < 0 || my >= size) {
                        continue; // Skip out-of-bounds positions
                    }
                    const pixelValue = pattern[k * (patternSize + 1) + l]; // +1 for the newline character
                    matrix[my * size + mx] = pixelValue === '1' ? PixelData.PatternOne : PixelData.PatternZero;
                }
            }
        }
    }
}

function putTimingPatterns(matrix: PixelData[], size: number): void {
    // Timing patterns are placed in the 6th row and 6th column of the QR Code matrix, 
    // starting from the 8th pixel to the (size - 8)th pixel.
    // First and last pixels of the timing patterns are always dark (1), 
    // and the rest alternate between dark and light (1, 0, 1, 0, ...).
    for (let i = 8; i < size - 8; i++) {
        const value = (i % 2 === 0) ? PixelData.PatternOne : PixelData.PatternZero;
        matrix[6 * size + i] = value; // Horizontal timing pattern
        matrix[i * size + 6] = value; // Vertical timing pattern
    }
}

/** Converts a QR Code version number to the corresponding size of the QR Code matrix.
 * @param version - The QR Code version number.
 * @returns The size of the QR Code matrix.
 */
export function versionToSize(version: number): number {
    return (version * 4) + 17;
}

/** Returns the alignment pattern locations for a given QR Code version.
 * @param version - The QR Code version number.
 * @returns An array of the alignment pattern locations.
 */
export function calcAlignmentPatternLocations(version: number): number[] {
    if (version < 2) {
        return [];
    }
    const count = Math.floor(version / 7) + 2;
    const size = versionToSize(version);
    const step = (version === 32) ? 26 : Math.ceil((size - 13) / (2 * count - 2)) * 2;

    const locations: number[] = [size - 7];
    for (let i = 1; i < count - 1; i++) {
        locations[i] = locations[i - 1] - step;
    }
    locations.push(6);

    // Sort and remove duplicates, as the last location may be the same as the first location.
    const uniqueLocations = Array.from(new Set(locations)).sort((a, b) => a - b);
    return uniqueLocations;
}
