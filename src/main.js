import './styles/app.css'
import './app.js'

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('SW geregistreerd:', reg.scope))
      .catch(err => console.log('SW registratie mislukt:', err))
  })
}
