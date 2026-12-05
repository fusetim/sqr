import { expect, test } from 'vitest'
import { encodeFormatInfo } from './src/qrcode/format_info'

test('encodeFormatInfo should encode format information correctly for error correction level M and mask pattern 0', () => {
    const errorCorrectionLevel = 'M';
    const maskPattern = 0;

    const expectedFormatInfo = 0b101010000010010; // This is the expected format information for ECL M and mask pattern 0
    const actualFormatInfo = encodeFormatInfo(errorCorrectionLevel, maskPattern);

    expect(actualFormatInfo).toBe(expectedFormatInfo);
});