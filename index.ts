import { parseArgs } from 'util'
import { z } from 'zod'
import type { Puzzle } from './src/puzzle.ts'
import * as puzzles from './src/puzzles/index.ts'

const ZLaunchOptions = z.object({
    day: z.coerce.number(),
    year: z.coerce.number(),
})

const { values } = parseArgs({
    args: Bun.argv,
    options: {
        day: { type: 'string' },
        year: { type: 'string' },
    },
    allowPositionals: true,
})
const { day, year } = ZLaunchOptions.parse(values)

const all: Puzzle[] = Object.values(puzzles)

const puzzle = all.find((p) => p.day === day && p.year === year)
if (!puzzle) {
    throw new Error(`No puzzle for day ${day} of ${year}`)
}

const input = Bun.file(puzzle.inputFile)
puzzle.parts.forEach(async (part, index) => {
    console.log(`Part ${index + 1}: ${await part(input)}`)
})
