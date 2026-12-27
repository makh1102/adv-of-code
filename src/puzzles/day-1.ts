import type { Puzzle } from '../puzzle.ts'

const input = new URL('../../data/day1.txt', import.meta.url); 

export const day1 = {
    day: 1,
    year: 2026,
    inputFile: input,
    parts: [
        async () => {
            // read file 
            const file = Bun.file(input)
            const decoder = new TextDecoder() // raw bytes to utf-8
            let buffer = ""

            // parse the file
            for await (const chunk of file.stream()) {
                buffer += decoder.decode(chunk, {stream: true});
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? ""
                lines.forEach((line) => {
                    console.log(line)
                })
            }
            return "not implemented yet!"
        },
        async () => {
            return "not implemented yet!"
        },
    ],
} satisfies Puzzle
