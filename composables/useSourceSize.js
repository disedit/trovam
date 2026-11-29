/**
 * Limits the size of the original picture (e.g. "1600x0") that external image
 * providers such as Cloudflare download from Storyblok.
 *
 * The Storyblok provider already adds its own /m/ resize, and Storyblok returns
 * a 404 for URLs that have two, so there the filename is left untouched.
 */
export const useSourceSize = () => {
  const { provider } = useImage().options

  return {
    sourceSize: (filename, size) => {
      return provider === 'storyblok' ? filename : `${filename}/m/${size}`
    }
  }
}
