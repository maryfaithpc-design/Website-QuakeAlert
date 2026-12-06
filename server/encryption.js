const crypto = require("crypto");

const algorithm = "aes-256-cbc";

const encryptionKey = crypto              //produce 32bytes(256 buits) of ooutput. AES-256 needs exactly 256 bits.
  .createHash("sha256")
  .update(process.env.ENCRYPTION_KEY)
  .digest();

function encrypt(text) {
  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv(
    algorithm,
    encryptionKey,
    iv
  );

  let encrypted =
    cipher.update(
      text,
      "utf8",
      "hex"
    );

  encrypted += cipher.final(
    "hex"
  );

  return `${iv.toString("hex")}:${encrypted}`;
}

function decrypt(encryptedText) {
  const parts =
    encryptedText.split(":");

  const iv = Buffer.from(
    parts[0],
    "hex"
  );

  const encrypted =
    parts[1];

  const decipher =
    crypto.createDecipheriv(
      algorithm,
      encryptionKey,
      iv
    );

  let decrypted =
    decipher.update(
      encrypted,
      "hex",
      "utf8"
    );

  decrypted += decipher.final(
    "utf8"
  );

  return decrypted;
}

module.exports = {
  encrypt,
  decrypt
};