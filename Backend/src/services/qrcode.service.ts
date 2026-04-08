import QRCode from 'qrcode';

/**
 * Generate a QR code for a student
 * Encodes the student ID as: stu:{studentId}
 * Returns as a data URL (PNG image as base64)
 */
export const generateStudentQRCode = async (studentId: string): Promise<string> => {
  try {
    // Format: stu:550e8400-e29b-41d4-a716-446655440000
    const data = `stu:${studentId}`;
    
    // Generate QR code as data URL (PNG)
    const qrCodeDataUrl = await QRCode.toDataURL(data, {
      errorCorrectionLevel: 'M' as any,
      type: 'image/png',
      width: 300,
      margin: 1,
    });
    
    return qrCodeDataUrl;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw new Error('Failed to generate QR code');
  }
};

/**
 * Decode QR code data to extract student ID
 * Input: "stu:550e8400-e29b-41d4-a716-446655440000"
 * Returns: "550e8400-e29b-41d4-a716-446655440000"
 */
export const extractStudentIdFromQRCode = (qrData: string): string => {
  if (qrData.startsWith('stu:')) {
    return qrData.substring(4);
  }
  return qrData;
};
