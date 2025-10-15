import { customAlphabet } from "nanoid";

const generateNumericCode = customAlphabet("0123456789", 6);

export { generateNumericCode };
