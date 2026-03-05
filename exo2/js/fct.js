// emplacement LaurenRetrouEval/exo2/js/fct.js

//Deuxième essai de js


function generateMenu() {

	//on met ttes les pages du site
	const pages = [
		{ name: 'Accueil', url: 'index.html' },
		{ name: 'Elements', url: 'elements.html' },
		{ name: 'Zoo', url: 'zoo.html' },
		{ name: 'Feutres', url: 'feutres.html' },
		{ name: 'Planetes', url: 'planetes.html' }
	]

	//on cherche la nav dans la page
	const nav = document.querySelector('nav')

	//on boucle sur chaque page
	for (let i = 0; i < pages.length; i++) {

		//on crée lien
		const a = document.createElement('a')
		a.href = pages[i].url
		a.innerText = pages[i].name

		//si url de la page correspond à url actuelle
		if(window.location.href.includes(pages[i].url)) {
			//on marque le lien comme actif
			a.classList.add('active')
			console.log('page active : ' + pages[i].name)
		}

		//on place le lien dans le nav
		nav.appendChild(a)
	}
}