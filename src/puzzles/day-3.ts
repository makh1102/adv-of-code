import { keyof } from 'zod';
import type { Puzzle } from '../puzzle.ts'

const input = new URL('../../data/day3.txt', import.meta.url);

export const day2 = {
    day: 2,
    year: 2026,
    inputFile: input,
    parts: [
        async () => {
            return 0;
        },
        async () => {
            return 0
        },
    ],
} satisfies Puzzle
