export type Answer = string | number

export type Part = () => Answer | Promise<Answer>

export type Puzzle =  {
    day: number
    year: number
    inputFile: URL
    parts: Part[]
}
