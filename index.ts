import { readLaunchOptions } from './src/cli.ts'
import { launch } from './src/runner.ts'

launch(readLaunchOptions(Bun.argv))
