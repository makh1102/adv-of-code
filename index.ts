
import { z } from 'zod'
import {parseArgs} from 'util'

const ZAnswer = z.union([z.string(), z.number()])

type Answer = z.infer<typeof ZAnswer>

interface Part {
    run(): Answer
}

const ZLaunchOptions = z.object({
    day: z.coerce.number(),
    year: z.coerce.number(),
})

type LaunchOptions = z.infer<typeof ZLaunchOptions>

type Puzzle = LaunchOptions & { parts: Part[] }

type Registry = Record<string, Puzzle>

const REGISTRY: Registry = {
    
}

function lauch({day, year}: LaunchOptions): void {
    const key: string = `${day}-${year}`
    const parts: Part[] | undefined = REGISTRY[key]?.parts
    if (!parts) {
        throw new Error("the puzzle doesn't exist")
    }
    parts.forEach((p, i) => {
        console.log("running part : ", i)
        p.run()
    })
}

// read args 

const args = parseArgs({
    args: Bun.argv,
    options: {
        day: {
            type: "string",
        },
        year: {
            type: "string"
        }
    },
    strict: true,
    allowPositionals: true
})

const valuesParse = ZLaunchOptions.safeParse(args.values)
if (valuesParse.error) {
    throw new Error(valuesParse.error.message)
}

lauch(valuesParse.data)





