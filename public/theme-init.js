(function () {
  try {
    var t = localStorage.getItem('portfolio-theme')
    if (t === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.setAttribute('data-theme', 'light')
    }
  } catch {
    // Ignore storage access errors
  }
})()
