((() => {
	const navbar = document.getElementById("navbar");
	if (navbar) {
		fetch("assets/template/navbar.html")
			.then(response => response.text())
			.then(html => {
				navbar.innerHTML = html;

				const currentPath = window.location.pathname;
				const links = navbar.querySelectorAll("#menu a");

				links.forEach(link => {
					if (link.pathname === currentPath) {
						link.parentElement.classList.add("active");
					}
				});
			});
	}

	const footer = document.getElementById("footer");
	if (footer) {
		fetch("assets/template/footer.html")
			.then(response => response.text())
			.then(html => {
				footer.innerHTML = html;
			});
	}

	const splashes = [
		"Also try Terraria!",
		"I love you",
		"Fueled by autism",
		"1% sugar!",
		"Also try ADJ!",
		"Also try Stellarity!",
		"Diary of a puppyboy",
		"Very gay!"
	];

	const splash = document.querySelector(".splash");
	if (splash) {
		splash.textContent = splashes[Math.floor(Math.random() * splashes.length)];
	}

	const ageElement = document.querySelector(".age");
	if (ageElement) {
		const birthDate = new Date("2006-11-14");
		const now = new Date();
		let age = now.getFullYear() - birthDate.getFullYear();
		const monthDiff = now.getMonth() - birthDate.getMonth();
		if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
			age--;
		}
		ageElement.textContent = age;
	}

	constLearnMoreDivs = document.querySelectorAll(".learn-more");
	constLearnMoreDivs.forEach(div => {
		fetch("assets/template/learn_more_button.html")
			.then(response => response.text())
			.then(html => {
				div.innerHTML = html;
				const button = document.querySelector('.learn-more-button');
				button.classList.remove('learn-more-button');
				button.id = 'learn-more';
				const id = div.id;
				button.addEventListener('click', () => {
					showModal(id);
				});
				div.id = ''
			});
	});
})());

function replaceLogos(root = document) {
	root.querySelectorAll(".logo[img]").forEach(e => {
		const img = document.createElement("img");
		const imgSrc = e.getAttribute("img");
		const color = e.getAttribute("color");
		img.src = "https://cdn.simpleicons.org/" + imgSrc + (color ? `/${color}` : "") + "?viewbox=auto";
		img.alt = imgSrc + " logo";

		img.style.width = "1em";
		img.style.height = "auto";
		img.style.verticalAlign = "middle";
		img.style.marginRight = "0.3em";
		img.style.display = "inline";

		e.appendChild(img);
	});
}

replaceLogos();
