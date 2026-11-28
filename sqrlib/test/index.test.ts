import { expect, test } from 'vitest'
import path from 'path'

import { fn, generateQRcode, type QRCode } from './src/index'
import { saveQRCode_pbm } from './utils/visual'


test('fn should produccce hello world', () => {
  expect(fn()).toBe("Hello, tsdown!")
})

test('generateQRcode should generate a QR code', () => {
  const data = 'Hello, QR Code!';
  const options = { datatype: 'text', errorCorrectionLevel: 'M' };
  const qrCode = generateQRcode(data, options);

  expect(qrCode).toHaveProperty('size');
  expect(qrCode).toHaveProperty('matrix');
  expect(qrCode.matrix.length).toBeGreaterThan(0);

  const visualPath = path.join(__dirname, 'qr_code.pbm');
  saveQRCode_pbm(qrCode, visualPath);
})