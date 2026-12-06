import { dataModulesPerVersion, ErrorCorrectionLevel } from "./base";
import { EC_CODEWORDS } from "./ecc/codewords";

export enum ModeIndicator {
    Terminal = 0b0000,
    Numeric = 0b0001,
    Alphanumeric = 0b0010,
    StructuredAppend = 0b0011,
    Byte = 0b0100,
    ECI = 0b0111,
    Kanji = 0b1000
};

/**
 * UTF-8 ECI mode indicator value
 * 
 * See https://en.wikipedia.org/wiki/Extended_Channel_Interpretation for other codes
 */
const ECI_UTF8 = 26;

/**
 * Encode a string into a QRCode data stream using UTF-8 encoding.
 * 
 * Note: The terminator is not included in the returned data stream. The caller is responsible for adding the terminator and padding as necessary.
 * 
 * @param data a string to encode
 * @param version (optional) the QR code version to use for encoding. If not provided, the function will determine the 
 * appropriate version based on the length of the data.
 * @param ecl (optional) the error correction level to use for encoding. If not provided, the default is "L".
 * @returns A Uint8Array containing the encoded data stream.
 */
export function encodeUTF8(data: string, version?: number, ecl: ErrorCorrectionLevel = "L"): Uint8Array<ArrayBuffer> {
    if (version !== undefined && (version < 1 || version > 40)) {
        throw new Error(`Invalid QR code version: ${version}. Must be between 1 and 40.`);
    }

    const utf8 = new TextEncoder().encode(data);
    const length = utf8.length;
    let lengthIndicatorSize = 1;
    
    const v9_data_capacity = {'L': 230, 'M': 180, 'Q': 130, 'H': 98};
    if (version !== undefined && version >= 10) {
        lengthIndicatorSize = 2;
    } else if (version === undefined && length > v9_data_capacity[ecl]) {
        // If the version is not specified and the data length exceeds the capacity of version 9 for the given error correction level, 
        // we need to use a 2-byte length indicator.
        lengthIndicatorSize = 2;
    }

    const streamHeader = new Uint8Array(2 + lengthIndicatorSize);
    // Mode indicator for ECI (4 bits) + first 4 bits of the ECI assignment number (26 for UTF-8)
    streamHeader[0] = (ModeIndicator.ECI << 4) | (ECI_UTF8 >> 4);
    // Last 4 bits of the ECI assignment number + 4 bits of the mode indicator for Byte mode
    streamHeader[1] = (ECI_UTF8 & 0x0F) << 4 | (ModeIndicator.Byte & 0x0F);
    // Character count indicator (length of the UTF-8 data)
    if (lengthIndicatorSize === 1) {
        streamHeader[2] = length;
    } else {
        streamHeader[2] = (length >> 8) & 0xFF; // High byte
        streamHeader[3] = length & 0xFF; // Low byte
    }
    
    return new Uint8Array([...streamHeader, ...utf8]);
}

export function getDataCodewords(version: number, ecl: ErrorCorrectionLevel): number {
    const symbolCodewords = Math.floor(dataModulesPerVersion[version] / 8);
    const ecCodewords = EC_CODEWORDS[version][ecl];
    console.log(`Version: ${version}, ECL: ${ecl}, Symbol Codewords: ${symbolCodewords}, EC Codewords: ${ecCodewords}`);
    return symbolCodewords - ecCodewords;
}

export function findMinimumVersion(data_codewords: number, ecl: ErrorCorrectionLevel): number {
    for (let version = 1; version <= 40; version++) {
        const maxDataCodewords = getDataCodewords(version, ecl);
        if (data_codewords <= maxDataCodewords) {
            return version;
        }
    }
    throw new Error(`Data too long for any QR code version with error correction level ${ecl}.`);
}

export function encodeData(data: string, version?: number, ecl: ErrorCorrectionLevel = "L"): {
    version: number;
    datastream: Uint8Array<ArrayBuffer>;
} {
    const datastream = encodeUTF8(data, version)
    let padWords = 0;

    console.log(`Data length: ${datastream.length} bytes, ECL: ${ecl}`);
    const minimumVersion = findMinimumVersion(datastream.length, ecl);
    if (version !== undefined && version < minimumVersion) {
        throw new Error(`Data too long for QR code version ${version} with error correction level ${ecl}. Minimum required version is ${minimumVersion}.`);
    }
    console.log(`Minimum required version for data length ${datastream.length} and ECL ${ecl} is ${minimumVersion}.`);
    version = version ?? minimumVersion;
    
    const maxDataCodewords = getDataCodewords(version, ecl);
    if (datastream.length > maxDataCodewords) {
        throw new Error(`Data too long for QR code version ${version} with error correction level ${ecl}. Maximum length is ${maxDataCodewords} bytes.`);
    }
    padWords = maxDataCodewords - datastream.length;

    let paddedDatastream = datastream;
    if (padWords > 0) {
        const padBytes = new Uint8Array(padWords);
        // First pad byte is actually the terminator (0x00), 
        // After that, the pad bytes alternate between 0xEC and 0x11
        padBytes[0] = 0x00; // Terminator
        for (let i = 0; i < padWords; i++) {
            padBytes[i+1] = (i % 2 === 0) ? 0xEC : 0x11;
        }
        paddedDatastream = new Uint8Array([...datastream, ...padBytes]);
    }

    return {
        version,
        datastream: paddedDatastream
    };
}