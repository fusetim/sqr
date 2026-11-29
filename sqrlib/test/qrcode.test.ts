import { expect, test } from 'vitest'
import { generateQRCode } from './src/qrcode'
import { saveQRCode_pbm } from './utils/visual'
import { getSavePath } from './utils/disk'

test('generateQRCode should generate a QR code', () => {
  const data = 'Hello, QR Code!';
  const options = { datatype: 'text', errorCorrectionLevel: 'M' };
  const qrCode = generateQRCode(data, options);

  expect(qrCode).toHaveProperty('size');
  expect(qrCode).toHaveProperty('matrix');
  expect(qrCode.matrix.length).toBeGreaterThan(0);

  const visualPath = getSavePath('test_qrcode.pbm');
  saveQRCode_pbm(qrCode, visualPath);
})