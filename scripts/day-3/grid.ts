import { readFileSync } from "fs";
import { RES_DIR } from "../util.ts";
import { join } from "path";

interface Grid {
    size: number;
    data: boolean[][];
}

function loadGrid(str: string): Grid {
    const lines = str.split("\n");
    const grid: Grid = {
        size: lines.length,
        data: Array.from({ length: lines.length }, () =>
            Array.from({ length: lines.length }, () => false),
        ),
    };
    lines.forEach((line, i) => {
        line.split("").forEach((char, k) => {
            if (char === "#") {
                grid.data[i]![k] = true;
            }
        });
    });
    return grid;
}

function cornerRectangles(grid: Grid, x: number = 0, y: number = 0): number {
    if (x >= grid.size || y >= grid.size) {
        return 0;
    }

    let count = 0;
    if (grid.data[y]?.[x] === true) {
        for (let i = x + 1; i < grid.size; i++) {
            if (grid.data[y]?.[i]) {
                for (let j = y + 1; j < grid.size; j++) {
                    if (grid.data[j]?.[x] && grid.data[j]?.[i]) {
                        console.log(`(${x}, ${y}) - (${i}, ${j})`);
                        count++;
                    }
                }
            }
        }
    }

    return count;
}

function cornerSquares(grid: Grid, x: number = 0, y: number = 0): number {
    if (x >= grid.size || y >= grid.size) {
        return 0;
    }

    let count = 0;
    if (grid.data[y]?.[x] === true) {
        for (let n = 1; n < grid.size; n++) {
            const i = x + n;
            const j = y + n;
            if (i >= grid.size || j >= grid.size) {
                break;
            }
            if (grid.data[y]?.[i] && grid.data[j]?.[x] && grid.data[j]?.[i]) {
                count++;
            }
        }
    }

    return count;
}

function squares(grid: Grid) {
    let count = 0;
    for (let y = 0; y < grid.size; y++) {
        for (let x = 0; x < grid.size; x++) {
            count += cornerSquares(grid, x, y);
        }
    }
    return count;
}

function cornerSquaresRot(grid: Grid, x: number = 0, y: number = 0): number {
    if (x >= grid.size || y >= grid.size) {
        return 0;
    }

    let count = 0;
    if (grid.data[y]?.[x] === true) {
        for (let r = 1; r < grid.size; r++) {
            for (let s = 0; s < r; s++) {
                const aShift = r - s;
                const bShift = s;

                // console.log(`    (${x}, ${y})`);
                const c1 = [x + aShift, y + bShift];
                // console.log(`(${c1[0]}, ${c1[1]})`);

                const c2 = [c1[0]! - bShift, c1[1]! + aShift];
                // console.log(`(${c2[0]}, ${c2[1]})`);

                const c3 = [c2[0]! - aShift, c2[1]! - bShift];
                // console.log(`(${c3[0]}, ${c3[1]})`);

                if (
                    grid.data[c1[1]!]?.[c1[0]!] &&
                    grid.data[c2[1]!]?.[c2[0]!] &&
                    grid.data[c3[1]!]?.[c3[0]!]
                ) {
                    // console.log("!!!!");
                    count++;
                }
            }
        }
    }

    return count;
}

function squareRot(grid: Grid) {
    let count = 0;
    for (let y = 0; y < grid.size; y++) {
        for (let x = 0; x < grid.size; x++) {
            count += cornerSquaresRot(grid, x, y);
        }
    }
    return count;
}

export function day3() {
    const grid = loadGrid(
        readFileSync(join(RES_DIR, "day-3", "input.txt"), "utf-8"),
    );
    return [squares(grid), squareRot(grid)];
}
