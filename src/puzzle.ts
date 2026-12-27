export type Answer = string | number

export type Part = (input: Bun.BunFile) => Answer | Promise<Answer>

export type Puzzle =  {
    day: number
    year: number
    inputFile: URL
    parts: Part[]
}
