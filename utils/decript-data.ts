import CryptoJS from 'crypto-js';

export const decryptData = (data: string): any => {
    const bytes = CryptoJS.AES.decrypt(data, '+*prestamoDigital+*');
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  }