
// ======================================
// DIA TEISEI — CATALOGUE LITTÉRAIRE
// ======================================


// 1. HISTOIRES DE DÉMONSTRATION

const stories = [

    {
        id: 1,
        title: "Les promesses du destin",
        genre: "Romance",
        description: "Un amour inattendu bouleverse deux vies.",
        price: "Gratuit",
        icon: "♡",
        trending: true,
        isNew: false,
        excerpt: "Parfois, les plus belles histoires commencent au moment où l'on ne s'y attend plus. Deux inconnus se rencontrent, deux destins se croisent, et plus rien ne sera comme avant."
    },

    {
        id: 2,
        title: "Le royaume oublié",
        genre: "Fantastique",
        description: "Un monde mystérieux attend son héritière.",
        price: "Premium",
        icon: "✦",
        trending: true,
        isNew: true,
        excerpt: "Au-delà des montagnes se trouvait un royaume que personne n'osait nommer. Une jeune héritière allait découvrir que son passé cachait un secret extraordinaire."
    },

    {
        id: 3,
        title: "Les secrets de Dakar",
        genre: "Littérature africaine",
        description: "Une famille face aux secrets du passé.",
        price: "Gratuit",
        icon: "◆",
        trending: true,
        isNew: false,
        excerpt: "Dans les rues animées de Dakar, une famille semblait vivre paisiblement. Pourtant, derrière les sourires et les traditions, un secret menaçait de refaire surface."
    },

    {
        id: 4,
        title: "La dernière vérité",
        genre: "Thriller",
        description: "Une disparition cache un terrible mystère.",
        price: "Premium",
        icon: "◈",
        trending: false,
        isNew: true,
        excerpt: "Une disparition inexpliquée. Des témoignages contradictoires. Une vérité que personne ne voulait entendre. L'enquête ne faisait que commencer."
    },

    {
        id: 5,
        title: "Les larmes du silence",
        genre: "Drame",
        description: "Une histoire de famille et de courage.",
        price: "Gratuit",
        icon: "❀",
        trending: false,
        isNew: true,
        excerpt: "Elle avait appris à sourire même lorsque son cœur était lourd. Mais un jour, elle décida que le silence ne serait plus sa seule réponse."
    },

    {
        id: 6,
        title: "Au-delà des étoiles",
        genre: "Science-fiction",
        description: "Une mission spatiale bouleverse le destin humain.",
        price: "Gratuit",
        icon: "☾",
        trending: false,
        isNew: true,
        excerpt: "L'humanité avait enfin quitté la Terre. Mais dans l'immensité de l'espace, une découverte allait remettre en question tout ce qu'elle croyait savoir."
    },

    {
        id: 7,
        title: "L'ombre du témoin",
        genre: "Policier",
        description: "Un enquêteur poursuit une vérité dangereuse.",
        price: "Premium",
        icon: "⌕",
        trending: false,
        isNew: false,
        excerpt: "Le témoin avait tout vu, mais refusait de parler. L'enquêteur comprit rapidement que le danger était bien plus proche qu'il ne l'imaginait."
    },

    {
        id: 8,
        title: "Les mots du cœur",
        genre: "Poésie",
        description: "Des mots pour raconter les émotions.",
        price: "Gratuit",
        icon: "❋",
        trending: false,
        isNew: true,
        excerpt: "Il existe des émotions que les mots ordinaires ne savent pas décrire. Alors la poésie devient une maison où le cœur peut enfin parler."
    },

    {
        id: 9,
        title: "Oser recommencer",
        genre: "Développement personnel",
        description: "Apprendre à croire en ses propres possibilités.",
        price: "Gratuit",
        icon: "✧",
        trending: false,
        isNew: false,
        excerpt: "Recommencer n'est pas un échec. C'est parfois le premier pas vers une vie plus proche de ses rêves."
    },

    {
        id: 10,
        title: "La maison des ombres",
        genre: "Horreur",
        description: "Une demeure cache une présence inquiétante.",
        price: "Premium",
        icon: "◇",
        trending: true,
        isNew: false,
        excerpt: "La maison était vide depuis vingt ans. Pourtant, chaque nuit, une lumière apparaissait derrière la fenêtre du dernier étage."
    },

    {
        id: 11,
        title: "Le voyage inattendu",
        genre: "Aventure",
        description: "Un voyage qui changera une vie.",
        price: "Gratuit",
        icon: "➶",
        trending: false,
        isNew: true,
        excerpt: "Un simple voyage devait durer quelques jours. Il allait devenir la plus grande aventure de sa vie."
    },

    {
        id: 12,
        title: "Le club des rêveurs",
        genre: "Jeunesse",
        description: "Des amis découvrent le pouvoir de l'imagination.",
        price: "Gratuit",
        icon: "☆",
        trending: false,
        isNew: false,
        excerpt: "Ils étaient cinq amis avec un rêve commun : créer quelque chose d'extraordinaire. Leur aventure commença dans une petite bibliothèque."
    }

];


// 2. RÉCUPÉRATION DES ÉLÉMENTS HTML

const container = document.getElementById("storyContainer");

const trendingContainer = document.getElementById("trendingContainer");

const newStoriesContainer = document.getElementById("newStoriesContainer");

const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filters button");

const storyCount = document.getElementById("storyCount");

const storyDialog = document.getElementById("storyDialog");

const closeDialog = document.getElementById("closeDialog");

let selectedGenre = "Tous";


// 3. CRÉATION D'UNE CARTE D'HISTOIRE

function createStoryCard(story) {

    const card = document.createElement("article");

    card.className = "story-item";

    const priceClass =
        story.price === "Premium" ? "premium" : "";

    let badge = "";

    if (story.trending) {
        badge = '<span class="story-badge trending-badge">Tendance</span>';
    }

    if (story.isNew) {
        badge = '<span class="story-badge new-badge">Nouveau</span>';
    }

    card.innerHTML = `
        <div class="story-cover">
            <span>${story.icon}</span>
        </div>

        <div class="story-card-info">

            <div class="story-card-top">
                <span class="genre">${story.genre}</span>
                ${badge}
            </div>

            <h3>${story.title}</h3>

            <p>${story.description}</p>

            <div class="story-card-bottom">

                <span class="price ${priceClass}">
                    ${story.price}
                </span>

                <button
                    type="button"
                    class="read-button"
                    data-story-id="${story.id}"
                >
                    Découvrir →
                </button>

            </div>

        </div>
    `;

    return card;
}


// 4. AFFICHER UNE LISTE D'HISTOIRES

function displayStoryList(target, list) {

    target.innerHTML = "";

    if (list.length === 0) {

        target.innerHTML =
            '<p class="empty-message">Aucune histoire disponible pour le moment.</p>';

        return;
    }

    list.forEach(story => {

        target.appendChild(createStoryCard(story));

    });
}


// 5. AFFICHER LES TENDANCES

function displayTrending() {

    const trendingStories = stories.filter(story => story.trending);

    displayStoryList(trendingContainer, trendingStories);

}


// 6. AFFICHER LES NOUVEAUTÉS

function displayNewStories() {

    const newStories = stories.filter(story => story.isNew);

    displayStoryList(newStoriesContainer, newStories);

}


// 7. RECHERCHE ET FILTRES DU CATALOGUE

function displayStories() {

    const search = searchInput.value.trim().toLowerCase();

    const filtered = stories.filter(story => {

        const searchableText = (
            story.title + " " +
            story.genre + " " +
            story.description
        ).toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const matchesGenre =
            selectedGenre === "Tous" ||
            story.genre === selectedGenre;

        return matchesSearch && matchesGenre;

    });

    displayStoryList(container, filtered);

    storyCount.textContent =
        filtered.length + (filtered.length > 1
            ? " histoires trouvées"
            : " histoire trouvée");

}


// 8. CHANGEMENT DE FILTRE

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedGenre = button.dataset.genre;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayStories();

    });

});


// 9. RECHERCHE EN DIRECT

searchInput.addEventListener("input", displayStories);


// 10. OUVRIR L'APERÇU D'UNE HISTOIRE

document.addEventListener("click", event => {

    const button = event.target.closest(".read-button");

    if (!button) return;

    const storyId = Number(button.dataset.storyId);

    const story = stories.find(item => item.id === storyId);

    if (!story) return;

    document.getElementById("dialogGenre").textContent = story.genre;

    document.getElementById("dialogTitle").textContent = story.title;

    document.getElementById("dialogDescription").textContent =
        story.description;

    document.getElementById("dialogExcerpt").textContent =
        story.excerpt;

    storyDialog.showModal();

});


// 11. FERMER L'APERÇU

closeDialog.addEventListener("click", () => {

    storyDialog.close();

});

storyDialog.addEventListener("click", event => {

    if (event.target === storyDialog) {
        storyDialog.close();
    }

});


// 12. INITIALISATION DU SITE

filterButtons[0].classList.add("active");

displayTrending();

displayNewStories();

displayStories();
