// empacement LaurenRetrouEval/exo3/js/fct.js

//on affiche les infos d'un acteur
async function fetchPerson(id) {

	//on essaie d'acceder à l'url souhaitée
	try {

		const res = await fetch('https://api.tvmaze.com/people/'+id)

		//si on a une réponse
		if(res.ok) {
			console.log('url dispo')

			//on sort les données au format json
			let data = await res.json()
			console.log(data)

			//on crée un article
			const art = document.createElement('article')

			//nom de l'acteur
			const name = document.createElement('h2')
			name.innerHTML = data.name
			art.appendChild(name)

			//photo
			const img = document.createElement('img')
			if(data.image == null) {
				img.setAttribute('src', 'https://static.tvmaze.com/images/no-img/no-img-portrait-text.png')
				img.setAttribute('alt', 'Aucune photo')
			}else{
				img.setAttribute('src', data.image.medium)
				img.setAttribute('alt', 'Photo de '+data.name)
			}
			art.appendChild(img)

			//au clic on affiche la filmographie
			art.addEventListener('click', () => {
				console.log('🎬 clic sur '+data.name)

				//on vide le main
				document.querySelector('main').innerHTML = ''

				//on charge la filmographie
				fetchCredits(id, data.name)
			})

			//on place l'article dans le main
			document.querySelector('main').appendChild(art)

		//sinon
		}else{
			console.log('contenu non disponible')
		}

	//sinon (error)
	}catch(error){
		console.log('impossible d\'accéder à l\'url')
	}
}

//on affiche la filmographie d'un acteur
async function fetchCredits(id, name) {

	//on essaie d'acceder à l'url souhaitée
	try {

		const res = await fetch('https://api.tvmaze.com/people/'+id+'/castcredits?embed=show')

		//si on a une réponse
		if(res.ok) {
			console.log('url dispo')

			//on sort les données au format json
			let data = await res.json()
			console.log(data)

			//titre
			const title = document.createElement('h2')
			title.innerHTML = 'Filmographie de '+name
			document.querySelector('main').appendChild(title)

			//on boucle sur chaque série
			for(let i = 0; i < data.length; i++) {

				//on crée un article
				const art = document.createElement('article')

				//nom de la série
				const serieName = document.createElement('p')
				serieName.innerHTML = data[i]._embedded.show.name
				art.appendChild(serieName)

				//on place l'article dans le main
				document.querySelector('main').appendChild(art)
			}

			//lien pour recommencer
			const reload = document.createElement('a')
			reload.innerHTML = 'Recommencer'
			reload.href = 'index.html'
			document.querySelector('main').appendChild(reload)

		//sinon
		}else{
			console.log('contenu non disponible')
		}

	//sinon (error)
	}catch(error){
		console.log('impossible d\'accéder à l\'url')
	}
}

//fonction qui retourne un nombre entier entre 1 et max
function getRandomInt(max){
    return Math.ceil(Math.random()*max)
}