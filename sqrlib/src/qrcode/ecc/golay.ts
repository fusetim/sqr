/// ECC - Golay (18, 6)
/// Only used for Version Information encoding, which is a (18,6) Golay code.

import { type Polynomial } from '../../math/polynomial'
import { eccGenericEncode } from '../ecc'

/** Generator polynomial for (18,6) Golay code: x^12 + x^11 + x10 + x^9 + x^8 + x^5 + x^2 + 1 */
const generator18_6: Polynomial = [1, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1];

/**
 * Encodes the given data using the (18,6) Golay code with the generator polynomial x^12 + x^11 + x^10 + x^9 + x^8 + x^5 + x^2 + 1.
 * 
 * @param data - The input data to be encoded, represented as a number (6 bits).
 * @returns The encoded data as a number (18 bits), which includes the original data and the error correction bits.
 * @throws Error if the input data length is not 6 bits.
 */
export function golayEncode(data: number): number {
    return eccGenericEncode(data, 6, generator18_6);
}


