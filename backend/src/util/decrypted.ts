import CryptoJS from "crypto-js";

const decrypted = (context: string) => {
  try {
    const bytes = CryptoJS.TripleDES.decrypt(context, "secret key 123");
    const originalAmxId = bytes.toString(CryptoJS.enc.Utf8);
    return originalAmxId;
  } catch (error) {
    console.warn(error);
    return undefined;
  }
};

export default decrypted;

