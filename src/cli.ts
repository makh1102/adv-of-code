import { parseArgs } from 'util'
import { z } from 'zod'

const ZLaunchOptions = z.object({
    day: z.coerce.number(),
    year: z.coerce.number(),
})

export type LaunchOptions = z.infer<typeof ZLaunchOptions>

export function readLaunchOptions(argv: string[]): LaunchOptions {
    const { values } = parseArgs({
        args: argv,
        options: {
            day: { type: 'string' },
            year: { type: 'string' },
        },
        strict: true,
        allowPositionals: true,
    })

    const result = ZLaunchOptions.safeParse(values)
    if (!result.success) {
        throw new Error(z.prettifyError(result.error))
    }
    return result.data
}
