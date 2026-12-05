import { PixelData, versionToSize } from "./base";
import { coordinateToIndex } from "./utils";

export function putPositionPatterns(matrix: PixelData[], size: number): void {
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
        for (let y = 0; y < finderSize + 2; y++) {
            for (let x = 0; x < finderSize + 2; x++) {
                const mx = pos.x + x - 1;
                const my = pos.y + y - 1;
                if (mx < 0 || mx >= size || my < 0 || my >= size) {
                    continue; // Skip out-of-bounds positions
                }
                const pixelValue = pattern[y * (finderSize + 2 + 1) + x]; // +1 for the newline character
                matrix[coordinateToIndex(mx, my, size)] = pixelValue === '1' ? PixelData.PatternOne : PixelData.PatternZero;
            }
        }
    }
}

export function putAlignmentPattern(matrix: PixelData[], version: number): void {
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
                    matrix[coordinateToIndex(mx, my, size)] = pixelValue === '1' ? PixelData.PatternOne : PixelData.PatternZero;
                }
            }
        }
    }
}

export function putTimingPatterns(matrix: PixelData[], size: number): void {
    // Timing patterns are placed in the 6th row and 6th column of the QR Code matrix, 
    // starting from the 8th pixel to the (size - 8)th pixel.
    // First and last pixels of the timing patterns are always dark (1), 
    // and the rest alternate between dark and light (1, 0, 1, 0, ...).
    for (let i = 8; i < size - 8; i++) {
        const value = (i % 2 === 0) ? PixelData.PatternOne : PixelData.PatternZero;
        matrix[coordinateToIndex(6, i, size)] = value; // Horizontal timing pattern
        matrix[coordinateToIndex(i, 6, size)] = value; // Vertical timing pattern
    }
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
