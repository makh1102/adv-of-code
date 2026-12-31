import { keyof } from 'zod';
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


type Key = keyof typeof dict

const computeDistance = (prev: Key, curr: Key): number => {
    const prevPos = dict[prev]
    const currPos = dict[curr]
    if (prevPos === currPos) return 6
    else if (prevPos < currPos) return currPos - prevPos
    else return 6 - prevPos + currPos
}


const computeKeyCount = (k: Key): void => {
}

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
            let prev : Key = "r" 
            let counter = 0

            for await (const chunk of stream) {
                (Array.from(chunk.replaceAll('\n', "").trim()) as Key[]).forEach((curr) => {
                    counter += computeDistance(prev, curr)
                    prev = curr
                })
            }
            return counter

        },
        async () => {
            // load file
            const file = Bun.file(input)
            const decoder = new TextDecoderStream() // reads a buffer of a file
            const stream = file.stream().pipeThrough(decoder)

            let keyRec: Record<Key, number> = {
                r: 0,
                o: 0,
                y: 0,
                g: 0,
                b: 0,
                v: 0
            }

            let prev : Key = "r" 
            let counter = 0

            let letters = Array.from(Object.keys(dict) as Key[])

            for await (const chunk of stream) {
                keyRec = (Array.from(chunk.replaceAll('\n', "").trim()) as Key[]).reduce((acc, val) => {
                    acc[val] = (acc[val] ?? 0) + 1;
                    return acc
                }, {} as typeof keyRec);
            }

            const cut = (letters.indexOf(prev) + 1) % letters.length
            letters = letters.slice(cut).concat(letters.slice(0, cut)).reverse()
            console.log(letters)
            

            letters.forEach((curr) => {
                if (keyRec[curr] > 0) {
                    if (curr !== prev) {
                        counter += computeDistance(prev, curr)
                        keyRec[curr] = keyRec[curr] - 1
                    }

                    counter += keyRec[curr] * 6
                    
                    prev = curr
                } 
            })

            return counter

        },
    ],
} satisfies Puzzle
