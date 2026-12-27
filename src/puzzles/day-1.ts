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
            const counter = new Map<string, number>()

            // parse the file
            for await (const chunk of file.stream()) {
                buffer += decoder.decode(chunk, {stream: true});
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? ""
                lines.forEach((line) => {
                    counter.set(line, (counter.get(line) ?? 0) + 1)
                })
            }
            const top3 = [...counter.entries()]
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 3);
                        
            return top3.reduce((acc, curr) => acc * Number(curr[0]) , 1)

        },
        async () => {
            // read file 
            const file = Bun.file(input)
            const decoder = new TextDecoder() // raw bytes to utf-8
            let buffer = ""
            const counter = new Map<string, number>()

            // parse the file
            for await (const chunk of file.stream()) {
                buffer += decoder.decode(chunk, {stream: true});
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? ""
                lines.forEach((line) => {
                    counter.set(line, (counter.get(line) ?? 0) + 1)
                })
            }
            const top3 = [...counter.entries()]
                        .sort((a, b) => a[1] - b[1])
                        .slice(0, 3);
                        
            return top3.reduce((acc, curr) => acc * Number(curr[0]) , 1)

        },
    ],
} satisfies Puzzle
