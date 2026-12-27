export type Answer = string | number

export interface Part {
    run: () => Answer
}

export interface Puzzle {
    day: number
    year: number
    parts: Part[]
}
