import type { Puzzle } from '../puzzle.ts'

const input = new URL('../../data/day2.txt', import.meta.url);

const dict =  {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
}

type Keys = keyof typeof dict

export const day2 = {
    day: 2,
    year: 2026,
    inputFile: input,
    parts: [
        async () => {
            // read the file
            const file = Bun.file(input)
            const decoder = new TextDecoderStream() // reads a buffer of a file
            const stream = file.stream().pipeThrough(decoder)
            let prev : Keys = "r" 
            let counter = 0

            for await (const chunk of stream) {
                (Array.from(chunk.replaceAll('\n', "").trim()) as Keys[]).forEach((letter) => {
                    const prevPos = dict[prev]
                    const currPos = dict[letter]
                    let val = 0
                    if (prevPos === currPos) val += 6
                    else if (prevPos < currPos) val += currPos - prevPos
                    else val += 6 - prevPos + currPos

                    console.log(letter, val)
                    counter += val

                    prev = letter
                })
            }
            return counter

        },
        async () => {
            return 0

        },
    ],
} satisfies Puzzle
