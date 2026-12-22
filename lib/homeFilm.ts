// The film behind "See it in action". NEXT_PUBLIC_HOME_FILM: core (default), panel, or split,
// which shows each desktop page load one of the two at random. Nothing is stored in the browser.
export type Film = 'core' | 'panel'

const mode = process.env.NEXT_PUBLIC_HOME_FILM
export const filmTest = mode === 'split'

// Phones keep the Core film: the panel one has no vertical cut yet.
export const phoneQuery = '(max-width:767px), (pointer:coarse) and (hover:none) and (max-width:1024px)'
const pick = `matchMedia('${phoneQuery}').matches?'core':${filmTest ? "Math.random()<.5?'core':'panel'" : `'${mode === 'panel' ? 'panel' : 'core'}'`}`

// Runs while the HTML is parsed, before the thumbnail paints, so the page stays static and never flickers.
export const filmScript = `document.documentElement.dataset.film||(document.documentElement.dataset.film=${pick})`

export function currentFilm(): Film {
  const { dataset } = document.documentElement
  // A client-side navigation to the home inserts the markup without running the inline script.
  if (!dataset.film) {
    dataset.film = window.matchMedia(phoneQuery).matches ? 'core'
      : filmTest ? (Math.random() < 0.5 ? 'core' : 'panel') : mode === 'panel' ? 'panel' : 'core'
  }
  return dataset.film as Film
}
