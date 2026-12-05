import { ErrorCorrectionLevel, PixelData, QRCode, versionToSize } from "./qrcode/base";
import { putFormatInfo } from "./qrcode/format_info";
import { putPositionPatterns, putAlignmentPattern, putTimingPatterns } from "./qrcode/pattern";
import { putVersionInfo } from "./qrcode/version_info";

export { type QRCode, PixelData } from "./qrcode/base";

/**
 * Generates a QR Code from the given data and options.
 * @param data The data to encode in the QR Code.
 * @param options The options for generating the QR Code.
 * @returns The generated QR Code.
 */
export function generateQRCode(data: string, options?: {
    errorCorrectionLevel?: ErrorCorrectionLevel;
    // If true (or absent), the QR code will be generated in binary format (false and true) 
    // otherwise, it will be generated in PixelData format for debugging purposes.
    binary?: boolean; 
}): QRCode {
    // For the purpose of this example, we will return a dummy QR Code with a fixed size and matrix.
    const version = Math.max(1, Math.min(40, data.length)); // Dummy version calculation based on data length
    const size = versionToSize(version);
    let matrix: PixelData[] = new Array(size * size).fill(PixelData.Unset);
    putPositionPatterns(matrix, size);
    putAlignmentPattern(matrix, version);
    putTimingPatterns(matrix, size);
    const formatInfo = {
        ecl: options?.errorCorrectionLevel || 'M',
        maskPattern: 0 // Dummy mask pattern for this example
    };
    putFormatInfo(matrix, size, formatInfo);

    if (version >= 7) {
        // For versions 7 and above, we need to add version information
        putVersionInfo(matrix, version);
    }

    const finalMatrix = options?.binary === false ? matrix : matrix.map(pixel => pixel % 2 === 1 ? true : false);
    return {
        size: size,
        matrix: finalMatrix
    };
}