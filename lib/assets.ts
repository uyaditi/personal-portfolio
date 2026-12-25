import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'

const IMAGE = /\.(avif|gif|jpe?g|png|svg|webp)$/i

/**
 * Lists the images in a folder under public/, sorted by filename (1, 2, … 10),
 * as URLs the browser can load. A missing folder just means no images yet.
 */
export function listImages(folder: string): string[] {
  try {
    return readdirSync(path.join(process.cwd(), 'public', folder))
      .filter((file) => IMAGE.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/${folder}/${encodeURIComponent(file)}`)
  } catch {
    return []
  }
}

/** The URL of a file in public/, or null if it isn't there yet. */
export function publicFile(name: string): string | null {
  return existsSync(path.join(process.cwd(), 'public', name)) ? `/${encodeURIComponent(name)}` : null
}
