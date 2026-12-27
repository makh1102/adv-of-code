import { parseArgs } from 'util'
import { z } from 'zod'
import type { Puzzle } from './src/puzzle.ts'
import * as puzzles from './src/puzzles/index.ts'

namespace Cli {
    const ZOptions = z.object({
        day: z.coerce.number(),
        year: z.coerce.number(),
    })

    export type Options = z.infer<typeof ZOptions>

    export function readOptions(argv: string[]): Options {
        const { values } = parseArgs({
            args: argv,
            options: {
                day: { type: 'string' },
                year: { type: 'string' },
            },
            allowPositionals: true,
        })
        return ZOptions.parse(values)
    }
}

namespace Registry {
    const all: Puzzle[] = Object.values(puzzles)

    export function find({ day, year }: Cli.Options): Puzzle {
        const puzzle = all.find((p) => p.day === day && p.year === year)
        if (!puzzle) {
            throw new Error(`No puzzle for day ${day} of ${year}`)
        }
        return puzzle
    }
}

namespace Runner {
    export function run({ inputFile, parts }: Puzzle): void {
        const input = Bun.file(inputFile)
        parts.forEach(async (part, index) => {
            console.log(`Part ${index + 1}: ${await part(input)}`)
        })
    }
}

Runner.run(Registry.find(Cli.readOptions(Bun.argv)))
