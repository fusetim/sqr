import { ErrorCorrectionLevel, PixelData, QRCode, versionToSize } from "./qrcode/base";
import { putPositionPatterns, putAlignmentPattern, putTimingPatterns } from "./qrcode/pattern";

export { type QRCode } from "./qrcode/base";

/**
 * Generates a QR Code from the given data and options.
 * @param data The data to encode in the QR Code.
 * @param options The options for generating the QR Code.
 * @returns The generated QR Code.
 */
export function generateQRCode(data: string, options?: {
    errorCorrectionLevel?: ErrorCorrectionLevel;
}): QRCode {
    // For the purpose of this example, we will return a dummy QR Code with a fixed size and matrix.
    const version = Math.max(1, Math.min(40, data.length)); // Dummy version calculation based on data length
    const size = versionToSize(version);
    let matrix: PixelData[] = new Array(size * size).fill(PixelData.Unset);
    putPositionPatterns(matrix, size);
    putAlignmentPattern(matrix, version);
    putTimingPatterns(matrix, size);

    const finalMatrix = matrix.map(pixel => pixel % 2 === 1 ? true : false);
    return {
        size: size,
        matrix: finalMatrix
    };
}
