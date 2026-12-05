/**
 * Converts 2D coordinates (x, y) to a 1D index in a square matrix of given size.
 * @param x - The x-coordinate (column index).
 * @param y - The y-coordinate (row index).
 * @param size - The size of the square matrix (number of rows/columns).
 * @returns The corresponding 1D index in the matrix.
 */
export function coordinateToIndex(x: number, y: number, size: number): number {
    return y * size + x;
}

/** Write in big-endian format the 8-bit value as a boolean array.
 * @param data - The 8-bit value to convert.
 * @param one - The value to use for a bit set to 1 (default: true).
 * @param zero - The value to use for a bit set to 0 (default: false).
 * @returns An array of length 8 representing the bits of the input data.
 * @throws Error if the input data is not an 8-bit number.
 */
export function toBits(data: number, one: any = true, zero: any = false): any[] {
    const bits: any[] = [];
    for (let i = 7; i >= 0; i--) {
        bits.push((data & (1 << i)) ? one : zero);
    }
    return bits;
}
/** Converts an array to a number.
 * @param bits - The boolean array to convert, length is not limited to 8 bits.
 * @param one - The value to use for a bit set to 1 (default: true).
 * @param zero - The value to use for a bit set to 0 (default: false).
 * @returns The number represented by the boolean array.
 */
export function bitsToNumber(bits: any[], one: any = true, zero: any = false): number {
    return bits.reduce((acc, bit) => (acc << 1) | (bit === one ? 1 : 0), 0);
}