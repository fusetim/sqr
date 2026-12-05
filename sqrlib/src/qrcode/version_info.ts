import { golayEncode } from "./ecc/golay";
import { coordinateToIndex } from "./utils";
import {PixelData, versionToSize} from "./base";

export function encodeVersionInfo(version: number): number {
    if (version < 7 || version > 40) {
        throw new Error(`Version information is only applicable for versions 7 to 40. Received: ${version}`);
    }

    // Convert the version number to a 6-bit binary representation
    const versionBits = version & 0b111111; // Get the last 6 bits

    // Encode the version information using the (18,6) Golay code
    const encodedVersionInfo = golayEncode(versionBits);

    return encodedVersionInfo;
}

export function putVersionInfo(matrix: PixelData[], version: number): void {
    const encodedVersionInfo = encodeVersionInfo(version);
    const size = versionToSize(version);

    // Convert the encoded version information to a 18-bit binary representation
    const versionBits = [];
    for (let i = 17; i >= 0; i--) {
        versionBits.push((encodedVersionInfo & (1 << i)) !== 0);
    }

    // Place the version information in the matrix
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
            const pix = versionBits[i * 3 + j] ? PixelData.VersionOne : PixelData.VersionZero;
            // Top-right position
            matrix[coordinateToIndex(i, size - 11 + j, size)] = pix;
            // Bottom-left position
            matrix[coordinateToIndex(size - 11 + j, i, size)] = pix;
        }
    }
}