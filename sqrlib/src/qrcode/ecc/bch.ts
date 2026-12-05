/// ECC - Bose-Chaudhuri-Hocquenghem (15,5)
/// Only used for Format Inforation encoding, which is a (15,5) BCH code with generator polynomial x^10 + x^8 + x^5 + x^4 + x^2 + x + 1

import { polynomialDivide, type Polynomial } from '../../math/polynomial'
import { bitsToNumber, toBits } from '../utils'

/** Generator polynomial for (15,5) BCH code: x^10 + x^8 + x^5 + x^4 + x^2 + x + 1 */
const generator15_5: Polynomial = [1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1];

/**
 * Encodes the given data using the (15,5) BCH code with the generator polynomial x^10 + x^8 + x^5 + x^4 + x^2 + x + 1.
 * 
 * @param data - The input data to be encoded, represented as a number (5 bits).
 * @returns The encoded data as a number (15 bits), which includes the original data and the error correction bits.
 * @throws Error if the input data length is not 5 bits.
 */
export function bchEncode(data: number): number {
    if (data < 0 || data > 0b11111) {
        throw new Error(`Input data must be a 5-bit number (0-31). Received: ${data}`);
    }

    // Convert the input data to a boolean array
    const dataBits: boolean[] = toBits(data).slice(-5).reverse(); // Get the last 5 bits

    // Multiply the padded data by x^10 (which is equivalent to shifting left by 10 bits)
    const paddedData: Polynomial = [...new Array(10).fill(0), ...dataBits];

    // Perform polynomial division to get the remainder (error correction bits)
    const { remainder } = polynomialDivide(paddedData, generator15_5);

    const reverseRemainder = bitsToNumber([...remainder].reverse());

    // Combine the original data and the error correction bits
    const encodedData = (data << 10) | reverseRemainder;

    return encodedData;
}


