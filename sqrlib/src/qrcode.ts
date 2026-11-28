/// QR Code, representation of the QR Code as a 2D matrix of on/off pixels.
/// The size of the matrix is determined by the version of the QR Code.
export interface QRCode {
  /// The size of the QR Code, meaning the width/height in pixels of the QR Code matrix.
  size: number;
  /// The matrix of the QR Code, represented as a 1D array of booleans.
  /// The matrix is stored in row-major order, where each boolean represents a pixel.
  /// The value `true` represents a dark pixel, and `false` represents a light pixel.
  matrix: boolean[];
}

export interface Options {
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
}

enum PixelData {
    DataZero = 0,
    DataOne = 1,
    PatternZero = 2,
    PatternOne = 3,
    Unset = 4
}

export function generate(data: string, options?: Options): QRCode {
    // Implementation of QR Code generation logic goes here.

    // TODO: Implement the generation for QRCode of other size than 25x25
    const size = 25;
    let matrix : PixelData[] = new Array(size * size).fill(PixelData.Unset);
    putPositionPatterns(matrix, size);
    putAlignmentPattern(matrix, size);
    putTimingPatterns(matrix, size);

    const finalMatrix = matrix.map(pixel => pixel % 2 === 1 ? true : false);
    return {
        size: size,
        matrix: finalMatrix
    };
}

function putPositionPatterns(matrix: PixelData[], size: number): void {
    const eyeSize = 7;
    const positions = [
        { x: 0, y: 0 },
        { x: size - eyeSize, y: 0 },
        { x: 0, y: size - eyeSize }
    ];

    const pattern: string = "1111111\n1000001\n1011101\n1011101\n1011101\n1000001\n1111111";
    for (const pos of positions) {
        for (let y = 0; y < eyeSize; y++) {
            for (let x = 0; x < eyeSize; x++) {
                const pixelValue = pattern[y * (eyeSize + 1) + x]; // +1 for the newline character
                matrix[(pos.y + y) * size + (pos.x + x)] = pixelValue === '1' ? PixelData.PatternOne : PixelData.PatternZero;
            }
        }
    }
}

function putAlignmentPattern(matrix: PixelData[], size: number): void {
    const pattern: string = "11111\n10001\n10101\n10001\n11111";
    const patternSize = 5;
    const posX = size - 7 - 2; // 2 pixels away from the bottom-right position pattern
    const posY = size - 7 - 2;

    for (let y = 0; y < patternSize; y++) {
        for (let x = 0; x < patternSize; x++) {
            const pixelValue = pattern[y * (patternSize + 1) + x]; // +1 for the newline character
            matrix[(posY + y) * size + (posX + x)] = pixelValue === '1' ? PixelData.PatternOne : PixelData.PatternZero;
        }
    }
}

function putTimingPatterns(matrix: PixelData[], size: number): void {
    for (let i = 8; i < size - 8; i++) {
        const value = (i % 2 === 0) ? PixelData.PatternOne : PixelData.PatternZero;
        matrix[6 * size + i] = value; // Horizontal timing pattern
        matrix[i * size + 6] = value; // Vertical timing pattern
    }
}