import CryptoJS from 'crypto-js';
import { ec as EC } from 'elliptic';

const ec = new EC('secp256k1');

export const generateKeyPairFromSeed = (seedHex: string) => {
    const key = ec.keyFromPrivate(seedHex);
    return {
        privateKey: key.getPrivate('hex'),
        publicKey: key.getPublic('hex'),
    };
};

export const encryptMessage = (message: string, secretKey: string) => {
    return CryptoJS.AES.encrypt(message, secretKey).toString();
};

export const decryptMessage = (encryptedMessage: string, secretKey: string) => {
    const bytes = CryptoJS.AES.decrypt(encryptedMessage, secretKey);
    return bytes.toString(CryptoJS.enc.Utf8);
};

// Simple DH key exchange simulation
export const deriveSharedSecret = (privateKey: string, otherPublicKey: string) => {
    const key = ec.keyFromPrivate(privateKey);
    const otherKey = ec.keyFromPublic(otherPublicKey, 'hex');
    const shared = key.derive(otherKey.getPublic());
    return shared.toString(16);
};
