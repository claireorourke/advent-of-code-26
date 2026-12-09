import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

export const RES_DIR = resolve(
    dirname(fileURLToPath(import.meta.url)),
    "..",
    "res",
);
export const OUT_DIR = resolve(
    dirname(fileURLToPath(import.meta.url)),
    "..",
    "out",
);
