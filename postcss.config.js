import tailwindcss from '@tailwindcss/postcss'
import mediaMinmax from '@csstools/postcss-media-minmax'
import autoprefixer from 'autoprefixer'

export default {
  plugins: [
    tailwindcss({ optimize: { minify: false } }),
    mediaMinmax(),
    autoprefixer(),
  ],
}
