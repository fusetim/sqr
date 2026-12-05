/// Polynomial algebra functions.

/**
 * A polynomial represented as an array of coefficients, where the index represents the power of x 
 * and the value at that index represents the coefficient for that power.
 * 
 * For example, the polynomial 2x^3 + 3x^2 + 5 can be represented as [5, 0, 3, 2].
 */
export type Polynomial = number[];

/**
 *  Multiplies two polynomials represented as arrays of coefficients.
 * @param a The first polynomial.
 * @param b The second polynomial.
 * @returns The product of the two polynomials.
 */
export function polynomialMultiply(a: Polynomial, b: Polynomial): Polynomial {
    const result: Polynomial = new Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b.length; j++) {
            result[i + j] += a[i] * b[j];
        }
    }
    return polynomialRemoveLeadingZeros(result);
}

export function polynomialDivide(dividend: Polynomial, divisor: Polynomial): { quotient: Polynomial, remainder: Polynomial } {
    if (divisor.length === 0 || (divisor.length === 1 && divisor[0] === 0)) {
        throw new Error("Cannot divide by zero polynomial.");
    }

    let dividendCopy = [...dividend];
    const divisorDegree = divisor.length - 1;
    const divisorLeadingCoeff = divisor[divisorDegree];

    const quotient: Polynomial = new Array(Math.max(0, dividendCopy.length - divisor.length + 1)).fill(0);

    let degDiff = dividendCopy.length - divisor.length;
    while (degDiff >= 0 && dividendCopy.some(coeff => coeff !== 0)) {
        const leadingCoeff = dividendCopy[dividendCopy.length - 1];
        const scale = leadingCoeff / divisorLeadingCoeff;
        quotient[degDiff] = scale;

        // Subtract the scaled divisor from the dividend
        for (let i = 0; i < divisor.length; i++) {
            dividendCopy[degDiff + i] -= scale * divisor[i];
        }

        // Remove leading zeros from the dividend copy
        while (dividendCopy.length > 0 && dividendCopy[dividendCopy.length - 1] === 0) {
            dividendCopy.pop();
        }

        degDiff = dividendCopy.length - divisor.length;
    }
    const remainder = polynomialRemoveLeadingZeros(dividendCopy.slice(0, divisorDegree));
    return { quotient: polynomialRemoveLeadingZeros(quotient), remainder };
}

export function polynomialAdd(a: Polynomial, b: Polynomial): Polynomial {
    const maxLength = Math.max(a.length, b.length);
    const result: Polynomial = new Array(maxLength).fill(0);
    for (let i = 0; i < maxLength; i++) {
        const coeffA = i < a.length ? a[i] : 0;
        const coeffB = i < b.length ? b[i] : 0;
        result[i] = coeffA + coeffB;
    }
    return polynomialRemoveLeadingZeros(result);
}

export function polynomialShiftLeft(poly: Polynomial, positions: number): Polynomial {
    if (positions <= 0) {
        return [...poly];
    }
    if (poly.length === 0 || (poly.length === 1 && poly[0] === 0)) {
        return [0];
    }
    return [...new Array(positions).fill(0), ...poly];
}

export function polynomialRemoveLeadingZeros(poly: Polynomial): Polynomial {
    let lastNonZeroIndex = poly.length - 1;
    while (lastNonZeroIndex >= 0 && poly[lastNonZeroIndex] === 0) {
        lastNonZeroIndex--;
    }
    if (lastNonZeroIndex < 0) {
        return [0];
    }
    return poly.slice(0, lastNonZeroIndex + 1);
}

export function polynomialToString(poly: Polynomial): string {
    if (poly.length === 0 || (poly.length === 1 && poly[0] === 0)) {
        return "0";
    }
    const terms: string[] = [];
    for (let i = poly.length - 1; i >= 0; i--) {
        const coeff = poly[i];
        if (coeff !== 0) {
            let term = "";
            if (i === 0) {
                term = `${coeff}`;
            } else if (i === 1) {
                term = coeff === 1 ? "x" : `${coeff}x`;
            } else {
                term = coeff === 1 ? `x^${i}` : `${coeff}x^${i}`;
            }
            terms.push(term);
        }
    }
    return terms.join(" + ");
}