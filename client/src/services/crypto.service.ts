import * as bip39 from 'bip39';
import { Buffer } from 'buffer';

export const generateSeedPhrase = (): string => {
    return bip39.generateMnemonic();
};

export const validateSeedPhrase = (mnemonic: string): boolean => {
    return bip39.validateMnemonic(mnemonic);
};

export const getRecoveryKeyFromSeed = async (mnemonic: string): Promise<string> => {
    const seed = await bip39.mnemonicToSeed(mnemonic);
    // Using a simple derivation for now: first 32 bytes as a hex key
    return seed.slice(0, 32).toString('hex');
};
