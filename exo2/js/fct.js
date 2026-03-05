// emplacement LaurenRetrouEval/exo2/js/fct.js

function generateMenu() {
    const pages = [
        { name: 'Accueil', url: 'index.html' },
        { name: 'Elements', url: 'elements.html' },
        { name: 'Zoo', url: 'zoo.html' },
        { name: 'Feutres', url: 'feutres.html' },
        { name: 'Planetes', url: 'planetes.html' }
    ]

    const nav = document.querySelector('nav')

    for (let i = 0; i < pages.length; i++) {
        const a = document.createElement('a')
        a.href = pages[i].url
        a.innerText = pages[i].name

        if (window.location.href.includes(pages[i].url)) {
            a.classList.add('active')
        }

        nav.appendChild(a)
    }
}