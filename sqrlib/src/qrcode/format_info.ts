import { ErrorCorrectionLevel, FormatInfo, PixelData } from "./base";
import { bchEncode } from "./ecc/bch";
import { coordinateToIndex } from "./utils";

const FORMAT_INFO_MASK_PATTERN = 0x5412; // 101010000010010

const ENCODED_ECL: { [key in ErrorCorrectionLevel]: number } = {
    'L': 0b01,
    'M': 0b00,
    'Q': 0b11,
    'H': 0b10
};

export function encodeFormatInfo(info: FormatInfo): number {
    const formatBits = (ENCODED_ECL[info.ecl] << 3) | (info.maskPattern & 0b111);
    const encoded = bchEncode(formatBits);
    return encoded ^ FORMAT_INFO_MASK_PATTERN;
}

export function putFormatInfo(matrix: PixelData[], size: number, info: FormatInfo): void {
    const formatBits = encodeFormatInfo(info);

    // Place the format bits around the first finder pattern (top-left)
    for (let i = 0; i < 15; i++) {
        const pix = formatBits & (1 << (14 - i)) ? PixelData.FormatOne : PixelData.FormatZero;
        if (i < 6) {
            matrix[coordinateToIndex(8, i, size)] = pix; // Vertical part
        } else if (i === 6) {
            matrix[coordinateToIndex(8, i + 1, size)] = pix; // Vertical part after timing pattern
        } else if (i < 9) {
            matrix[coordinateToIndex(15 - i, 8, size)] = pix; // Horizontal part
        } else {
            matrix[coordinateToIndex(14 - i, 8, size)] = pix; // Horizontal part after timing pattern
        }
    }

    // Place the format bits around the second and third finder pattern (top-right and bottom-left)
    for (let i = 0; i < 15; i++) {
        const pix = formatBits & (1 << (14 - i)) ? PixelData.FormatOne : PixelData.FormatZero;
        if (i < 8) {
            matrix[coordinateToIndex(size - 1 - i, 8, size)] = pix; // Horizontal part (top-right)
        } else {
            matrix[coordinateToIndex(8, size - 15 + i, size)] = pix; // Vertical part (bottom-left)
        }
    }
    // Add the force dark module at (8, size - 8)
    matrix[coordinateToIndex(8, size - 8, size)] = PixelData.FormatOne;
}