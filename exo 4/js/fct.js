// emplacement LaurenRetrouEval/exo4/js/fct.js

//liste de prénoms et noms pour générer un élève aléatoire
const prenoms = ['Harry', 'Hermione', 'Ron', 'Drago', 'Luna', 'Neville', 'Ginny', 'Cedric', 'Cho', 'Pansy']
const noms = ['Potter', 'Granger', 'Weasley', 'Malfoy', 'Lovegood', 'Londubat', 'Patil', 'Diggory', 'Chang', 'Parkinson']

//liste des maisons
const maisons = ['Gryffondor', 'Serpentard', 'Serdaigle', 'Poufsouffle']

//nombre max d'élèves par maison
const maxEleves = 10

//l'élève actuel
let eleveActuel = null

//on génère un nom aléatoire
function nouveauEleve() {
	console.log('👤 génération d\'un élève')

	//on vérifie si toutes les maisons sont pleines
	let maisonsDispo = false
	for(let i = 0; i < maisons.length; i++) {
		if(document.querySelector('#'+maisons[i]).children.length < maxEleves) {
			maisonsDispo = true
		}
	}

	//si toutes les maisons sont pleines
	if(!maisonsDispo) {
		console.log('toutes les maisons sont pleines')
		return
	}

	//on pioche un prénom et un nom au hasard
	const prenom = prenoms[getRandomInt(prenoms.length) - 1]
	const nom = noms[getRandomInt(noms.length) - 1]

	//nom complet
	eleveActuel = prenom + ' ' + nom
	console.log('élève généré : ' + eleveActuel)

	//on affiche le nom de l'élève
	document.querySelector('#eleve').innerHTML = eleveActuel

	//on désactive le bouton nouvel élève
	document.querySelector('#btnEleve').disabled = true

	//on active le bouton choixpeau
	document.querySelector('#btnChoixpeau').disabled = false
}

//on attribue une maison à l'élève
function choixpeau() {
	console.log('🎩 attribution d\'une maison')

	//si aucun élève n'a été généré
	if(eleveActuel == null) {
		console.log('aucun élève généré')
		return
	}

	//on cherche les maisons qui ont encore de la place
	const maisonsDispo = []
	for(let i = 0; i < maisons.length; i++) {
		if(document.querySelector('#'+maisons[i]).children.length < maxEleves) {
			maisonsDispo.push(maisons[i])
		}
	}

	//on pioche une maison au hasard parmi celles qui ont de la place
	const maison = maisonsDispo[getRandomInt(maisonsDispo.length) - 1]
	console.log('maison attribuée : ' + maison)

	//on ajoute l'élève dans la liste de sa maison
	const li = document.createElement('li')
	li.innerHTML = eleveActuel
	document.querySelector('#'+maison).appendChild(li)

	//si la maison est pleine on affiche un message
	if(document.querySelector('#'+maison).children.length >= maxEleves) {
		console.log('maison pleine : ' + maison)

		const msg = document.createElement('p')
		msg.innerHTML = 'Plus de places !'
		msg.classList.add('pleine')
		document.querySelector('#'+maison).appendChild(msg)
	}

	//on remet l'élève à null
	eleveActuel = null

	//on remet le nom de l'élève à vide
	document.querySelector('#eleve').innerHTML = '...'

	//on réactive le bouton nouvel élève
	document.querySelector('#btnEleve').disabled = false

	//on désactive le bouton choixpeau
	document.querySelector('#btnChoixpeau').disabled = true
}

//fonction qui retourne un nombre entier entre [1 et max]
function getRandomInt(max) {
	return Math.ceil(Math.random() * max)
}