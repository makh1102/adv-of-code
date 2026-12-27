import type { Puzzle } from './types.ts'

// Add each solved puzzle here.
const PUZZLES: Puzzle[] = []

export function findPuzzle(day: number, year: number): Puzzle | undefined {
    return PUZZLES.find((puzzle) => puzzle.day === day && puzzle.year === year)
}
