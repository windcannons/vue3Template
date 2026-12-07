import CryptoJS from 'crypto-js'

// 前端加密只用于传输混淆，不能作为安全边界；
// 密钥与 IV 通过 .env 注入（VITE_AES_KEY / VITE_AES_IV），禁止写死在源码里
const AES_KEY = import.meta.env.VITE_AES_KEY
const AES_IV = import.meta.env.VITE_AES_IV

/**
 * @param {string} [key]
 * @param {string} [iv]
 */
function parseKeyAndIv(key, iv) {
  const finalKey = key || AES_KEY
  const finalIv = iv || AES_IV
  if (!finalKey || !finalIv) {
    throw new Error('缺少 AES 密钥：请在 .env 中配置 VITE_AES_KEY / VITE_AES_IV')
  }
  if (finalKey.length !== 16 || finalIv.length !== 16) {
    throw new Error('AES_KEY / AES_IV 必须为 16 位字符串')
  }
  return {
    key: CryptoJS.enc.Utf8.parse(finalKey),
    iv: CryptoJS.enc.Utf8.parse(finalIv)
  }
}

// AES 对称加密
/**
 * @param {unknown} value
 * @param {string} [key]
 * @param {string} [iv]
 */
export function encryptionValue(value, key, iv) {
  const parsed = parseKeyAndIv(key, iv)
  const encrypted = CryptoJS.AES.encrypt(String(value), parsed.key, {
    iv: parsed.iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  })
  return encrypted.toString()
}

// AES 对称解密
/**
 * @param {string} value
 * @param {string} [key]
 * @param {string} [iv]
 */
export function decryptionValue(value, key, iv) {
  const parsed = parseKeyAndIv(key, iv)
  const decrypted = CryptoJS.AES.decrypt(value, parsed.key, {
    iv: parsed.iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  })
  return decrypted.toString(CryptoJS.enc.Utf8)
}
