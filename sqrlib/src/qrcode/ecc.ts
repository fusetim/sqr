import { Polynomial, polynomialDivide, polynomialRemoveLeadingZeros, polynomialShiftLeft } from "../math/polynomial";
import { toBits } from "./utils";

export function eccGenericEncode(data: number, bitLength: number, generator: Polynomial): number {
    if (data < 0 || data >= 1 << bitLength) {
        throw new Error(`Input data must be a ${bitLength}-bit number (0-${(1 << bitLength) - 1}). Received: ${data}`);
    }

    // Convert the input data to a boolean array
    const dataBits: boolean[] = toBits(data).slice(-bitLength).reverse(); // Get the last bitLength bits
    const dataPoly: Polynomial = polynomialRemoveLeadingZeros(dataBits.map(bit => bit ? 1 : 0));

    // Multiply the padded data by x^10 (which is equivalent to shifting left by 10 bits)
    const generatorDegree = generator.length - 1;
    const paddedPoly = polynomialShiftLeft(dataPoly, generatorDegree);

    // Perform polynomial division to get the remainder (error correction bits)
    const { remainder } = polynomialDivide(paddedPoly, generator);

    const reverseRemainder = remainder.toReversed().reduce((acc, coeff) => (acc << 1) | (coeff & 1), 0);

    // Combine the original data and the error correction bits
    const encodedData = (data << generatorDegree) | reverseRemainder;

    return encodedData;
}
