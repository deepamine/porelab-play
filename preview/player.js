const screenFilm = document.querySelector('video')
const watch = document.querySelector('.watch')
screenFilm.controls = false
watch.hidden = false
watch.addEventListener('click', () => {
  screenFilm.scrollIntoView({block:'center'})
  watch.hidden = true
  screenFilm.controls = true
  screenFilm.play().catch(() => {
    watch.hidden = false
    screenFilm.controls = false
  })
})
screenFilm.addEventListener('ended', () => {
  screenFilm.controls = false
  watch.hidden = false
})
