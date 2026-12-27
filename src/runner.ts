import type { LaunchOptions } from './cli.ts'
import { findPuzzle } from './registry.ts'

export function launch({ day, year }: LaunchOptions): void {
    const puzzle = findPuzzle(day, year)
    if (!puzzle) {
        throw new Error(`No puzzle for day ${day} of ${year}`)
    }

    puzzle.parts.forEach((part, index) => {
        console.log(`Part ${index + 1}: ${part.run()}`)
    })
}
