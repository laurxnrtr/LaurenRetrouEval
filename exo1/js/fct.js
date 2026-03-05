// emplacement LaurenRetrouEval/exo1/js/fct.js

//Deuxième essai de js


// fonction qui change le mode clair ou sombre
function toggleTheme() {
    document.body.classList.toggle('dark')

    // on vérifie quel mode est actif
    if(document.body.classList.contains('dark')) {
        console.log('🌙 mode sombre activé')
    } else {
        console.log('☀️ mode clair activé')
    }
}

// on cherche le bouton 
const btn = document.querySelector('button')

// on écoute le clic sur le bouton
btn.addEventListener('click', toggleTheme)