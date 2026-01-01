import 'dotenv/config';
import { decrypt } from "./lib/encryption.js";

const encrypted =
"7a29b363048bf62536384c60:6854cb7529001b1cb14f4027caf015a5:f95eab251429426f5a1ea7e1371dcb4e10c4f259ceedf5f4fce035849a680627bf112d74";

const original = decrypt(encrypted);
console.log("Decrypted data:", original);
