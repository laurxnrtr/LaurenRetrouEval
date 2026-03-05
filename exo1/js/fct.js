// emplacement LaurenRetrouEval/exo1/js/fct.js



function toggleTheme() {
    document.body.classList.toggle('dark')
}

const btn = document.querySelector('button')
btn.addEventListener('click', toggleTheme)