/// ECC - Bose-Chaudhuri-Hocquenghem (15,5)
/// Only used for Format Inforation encoding, which is a (15,5) BCH code with generator polynomial x^10 + x^8 + x^5 + x^4 + x^2 + x + 1

import { type Polynomial } from '../../math/polynomial'
import { eccGenericEncode } from '../ecc';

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
    return eccGenericEncode(data, 5, generator15_5);
}


