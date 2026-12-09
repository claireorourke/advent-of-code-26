import { readFileSync } from "fs";
import { RES_DIR } from "../util.ts";
import { join } from "path";

function loadVals(): number[] {
    return readFileSync(join(RES_DIR, "day-1", "input.txt"), "utf-8")
        .split("\n")
        .map((line) => {
            return Number.parseInt(line.trim());
        });
}

function loadMap() {
    const map = new Map<number, number>();
    for (const val of loadVals()) {
        const existing = map.get(val);
        if (existing !== undefined) {
            map.set(val, existing + 1);
        } else {
            map.set(val, 1);
        }
    }
    return map;
}

function mostN(map: ReadonlyMap<number, number>, n: number) {
    return Array.from(map.entries())
        .sort(([, countA], [, countB]) => {
            return countB - countA;
        })
        .splice(0, n)
        .map(([val]) => val);
}

function leastN(map: ReadonlyMap<number, number>, n: number) {
    return Array.from(map.entries())
        .sort(([, countA], [, countB]) => {
            return countA - countB;
        })
        .splice(0, n)
        .map(([val]) => val);
}

export function day1(): number[] {
    const map = loadMap();
    return [
        mostN(map, 3).reduce((prev, curr) => prev * curr, 1),
        leastN(map, 3).reduce((prev, curr) => prev * curr, 1),
    ];
}
