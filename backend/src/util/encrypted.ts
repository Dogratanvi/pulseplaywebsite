import CryptoJS from "crypto-js";

const encrypted = (context: string) => {
  try {
    return CryptoJS.TripleDES.encrypt(context, "secret key 123").toString();
  } catch (error) {
    console.warn(error);
    return undefined;
  }
};

export default encrypted;

