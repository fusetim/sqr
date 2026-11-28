import fs from 'fs';
import { QRCode } from '../src/qrcode';

export function saveQRCode_pbm(qrCode: QRCode, filename: string): void {
    const pbmHeader = `P1\n${qrCode.size} ${qrCode.size}\n`;
    const pbmData = qrCode.matrix.map((pixel) => (pixel ? '1' : '0')).join('\n');
    const pbmContent = pbmHeader + pbmData;
    fs.writeFileSync(filename, pbmContent);
}