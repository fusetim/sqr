import fs  from 'fs';
import path from 'path';

const testOutputDir = path.join(__dirname, '../../dist/test');

if (!fs.existsSync(testOutputDir)) {
    fs.mkdirSync(testOutputDir, { recursive: true });
}

/**
 * Get the full path for saving a file with the specified filename in the test output directory.
 * @param filename The name of the file to be saved.
 * @returns The full path of the file in the test output directory.
 */
export function getSavePath(filename: string): string {
    return path.join(testOutputDir, filename);
}

/**
 * Save the given data to disk with the specified filename.
 * @param filename The name of the file to save the data to.
 * @param data The data to be saved to the file.
 * @returns The full path of the saved file.
 */
export function saveToDisk(filename: string, data: string): string {
    const filePath = path.join(testOutputDir, filename);
    fs.writeFileSync(filePath, data);
    return filePath;
}

