import { readFileSync } from "fs";
import { join } from "path";
import { RES_DIR } from "../util.ts";

const Color = {
    R: 0,
    O: 1,
    Y: 2,
    G: 3,
    B: 4,
    V: 5,
} as const;
type Color = (typeof Color)[keyof typeof Color];
type Program = Color[];

function orderedColor(color: Color): number {
    switch (color) {
        case Color.R:
            return 0;
        case Color.V:
            return 1;
        case Color.B:
            return 2;
        case Color.G:
            return 3;
        case Color.Y:
            return 4;
        case Color.O:
            return 5;
    }
}

function loadProgram(): Program {
    return readFileSync(join(RES_DIR, "day-2", "input.txt"), "utf-8")
        .split("")
        .map((char) => {
            return Color[char.toUpperCase() as keyof typeof Color];
        });
}

function distance(pos: Color, color: Color) {
    return color > pos ? color - pos : color - pos + 6;
}

function runProgram(program: Program): number {
    let dist = 0;
    let pos: Color = Color.R;
    for (const color of program) {
        dist += distance(pos, color);
        pos = color;
    }
    return dist;
}

function rearrangeProgram(program: Program): Program {
    return program.toSorted((a, b) => orderedColor(a) - orderedColor(b));
}

export function day2() {
    const program = loadProgram();
    return [runProgram(program), runProgram(rearrangeProgram(program))];
}
