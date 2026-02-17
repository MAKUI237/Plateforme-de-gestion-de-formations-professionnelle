// script.js

// Données simulées
const formations = [
    {
        id: 1,
        titre: "Développement Web Full Stack",
        description: "Maîtrisez HTML, CSS, JavaScript, React et Node.js",
        categorie: "developpement",
        niveau: "intermediaire",
        duree: "6 mois",
        prix: 1200,
        places: 15,
        image: "fas fa-code"
    },
    {
        id: 2,
        titre: "Marketing Digital Avancé",
        description: "Stratégies SEO, SEA et Social Media",
        categorie: "marketing",
        niveau: "avance",
        duree: "4 mois",
        prix: 900,
        places: 12,
        image: "fas fa-chart-line"
    },
    {
        id: 3,
        titre: "UI/UX Design",
        description: "Créez des interfaces utilisateur exceptionnelles",
        categorie: "design",
        niveau: "debutant",
        duree: "3 mois",
        prix: 800,
        places: 10,
        image: "fas fa-paint-brush"
    },
    {
        id: 4,
        titre: "Gestion de Projet Agile",
        description: "Maîtrisez Scrum, Kanban et les méthodes Agiles",
        categorie: "gestion",
        niveau: "intermediaire",
        duree: "2 mois",
        prix: 600,
        places: 20,
        image: "fas fa-tasks"
    },
    {
        id: 5,
        titre: "Data Science et Machine Learning",
        description: "Analyse de données et IA avec Python",
        categorie: "data",
        niveau: "avance",
        duree: "8 mois",
        prix: 1500,
        places: 8,
        image: "fas fa-brain"
    },
    {
        id: 6,
        titre: "Cybersécurité",
        description: "Protection des systèmes et des données",
        categorie: "developpement",
        niveau: "intermediaire",
        duree: "5 mois",
        prix: 1300,
        places: 10,
        image: "fas fa-shield-alt"
    }
];

const avis = [
    {
        nom: "Marie Dupont",
        avatar: "MD",
        note: 5,
        commentaire: "Formation exceptionnelle ! Les formateurs sont très compétents.",
        date: "2024-02-15"
    },
    {
        nom: "Jean Martin",
        avatar: "JM",
        note: 4,
        commentaire: "Très bon contenu, rythme adapté.",
        date: "2024-02-14"
    },
    {
        nom: "Sophie Bernard",
        avatar: "SB",
        note: 5,
        commentaire: "Je recommande vivement cette plateforme.",
        date: "2024-02-13"
    },
    {
        nom: "Pierre Dubois",
        avatar: "PD",
        note: 5,
        commentaire: "Les certificats sont reconnus par les employeurs.",
        date: "2024-02-12"
    }
];

const presences = [
    { date: "2024-03-01", status: "present" },
    { date: "2024-03-02", status: "present" },
    { date: "2024-03-03", status: "absent" },
    { date: "2024-03-04", status: "retard" },
    { date: "2024-03-05", status: "present" },
    { date: "2024-03-08", status: "present" },
    { date: "2024-03-09", status: "present" },
    { date: "2024-03-10", status: "absent" }
];

const formationsEnCours = [
    { titre: "Développement Web", progression: 75 },
    { titre: "Marketing Digital", progression: 45 },
    { titre: "UI/UX Design", progression: 90 }
];

const certificats = [
    { titre: "Développement Web", date: "2024-01-15", id: "CERT-001" },
    { titre: "Marketing Digital", date: "2024-02-20", id: "CERT-002" }
];

const evaluations = [
    { titre: "Examen final - Développement Web", date: "2024-03-25", type: "Examen" },
    { titre: "Projet pratique - Marketing", date: "2024-03-28", type: "Projet" }
];

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    chargerFormations();
    chargerSelectFormations();
    chargerAvis();
    chargerFormationsEnCours();
    chargerCertificats();
    chargerEvaluations();
    initialiserCalendrier();
    initialiserNavigation();
    verifierConnexion();
});

// Navigation
function initialiserNavigation() {
    // Navigation scroll
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Menu hamburger
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Navigation smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Catalogue
function chargerFormations() {
    const grid = document.getElementById('formationsGrid');
    if (!grid) return;

    grid.innerHTML = formations.map(formation => `
        <div class="formation-card" onclick="selectionnerFormation(${formation.id})">
            <div class="formation-image">
                <i class="${formation.image}" style="font-size: 3rem; color: white; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);"></i>
                <span class="formation-badge">${formation.places} places</span>
            </div>
            <div class="formation-content">
                <span class="formation-category">${formation.categorie}</span>
                <h3 class="formation-title">${formation.titre}</h3>
                <p class="formation-description">${formation.description}</p>
                <div class="formation-meta">
                    <span class="formation-duree"><i class="fas fa-clock"></i> ${formation.duree}</span>
                    <span class="formation-niveau">${formation.niveau}</span>
                </div>
                <div class="formation-footer">
                    <span class="formation-prix">${formation.prix}€ <span>/ mois</span></span>
                    <button class="btn-inscription" onclick="event.stopPropagation(); ouvrirInscription(${formation.id})">S'inscrire</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterFormations() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const level = document.getElementById('levelFilter')?.value || 'all';

    const filtered = formations.filter(formation => {
        const matchSearch = formation.titre.toLowerCase().includes(searchTerm) ||
                           formation.description.toLowerCase().includes(searchTerm);
        const matchCategory = category === 'all' || formation.categorie === category;
        const matchLevel = level === 'all' || formation.niveau === level;
        
        return matchSearch && matchCategory && matchLevel;
    });

    const grid = document.getElementById('formationsGrid');
    if (filtered.length === 0) {
        grid.innerHTML = '<p class="no-results">Aucune formation trouvée</p>';
    } else {
        grid.innerHTML = filtered.map(formation => `
            <div class="formation-card" onclick="selectionnerFormation(${formation.id})">
                <div class="formation-image">
                    <i class="${formation.image}" style="font-size: 3rem; color: white; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);"></i>
                    <span class="formation-badge">${formation.places} places</span>
                </div>
                <div class="formation-content">
                    <span class="formation-category">${formation.categorie}</span>
                    <h3 class="formation-title">${formation.titre}</h3>
                    <p class="formation-description">${formation.description}</p>
                    <div class="formation-meta">
                        <span class="formation-duree"><i class="fas fa-clock"></i> ${formation.duree}</span>
                        <span class="formation-niveau">${formation.niveau}</span>
                    </div>
                    <div class="formation-footer">
                        <span class="formation-prix">${formation.prix}€ <span>/ mois</span></span>
                        <button class="btn-inscription" onclick="event.stopPropagation(); ouvrirInscription(${formation.id})">S'inscrire</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function selectionnerFormation(id) {
    const formation = formations.find(f => f.id === id);
    if (formation) {
        document.getElementById('formation').value = id;
        updateFormationResume();
        document.getElementById('inscription').scrollIntoView({ behavior: 'smooth' });
    }
}

// Inscription
function chargerSelectFormations() {
    const select = document.getElementById('formation');
    if (!select) return;

    select.innerHTML = '<option value="">Sélectionnez une formation</option>' +
        formations.map(f => `<option value="${f.id}" data-prix="${f.prix}">${f.titre} - ${f.prix}€/mois</option>`).join('');
}

function updateFormationResume() {
    const select = document.getElementById('formation');
    const resumeDiv = document.getElementById('formationResume');
    const montantSpan = document.getElementById('montantTotal');
    
    if (!select || !resumeDiv || !montantSpan) return;

    const selectedId = parseInt(select.value);
    const formation = formations.find(f => f.id === selectedId);

    if (formation) {
        resumeDiv.innerHTML = `
            <h3>Résumé de la formation</h3>
            <p><strong>${formation.titre}</strong></p>
            <p>${formation.description}</p>
            <p>Durée: ${formation.duree}</p>
            <p>Niveau: ${formation.niveau}</p>
        `;
        montantSpan.textContent = formation.prix + ' €';
        
        // Afficher les détails de carte selon la méthode de paiement
        const cardDetails = document.getElementById('cardDetails');
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
        cardDetails.style.display = paymentMethod === 'card' ? 'block' : 'none';
    } else {
        resumeDiv.innerHTML = '<p>Sélectionnez une formation pour voir les détails</p>';
        montantSpan.textContent = '0 €';
    }
}

function handleInscription(event) {
    event.preventDefault();

    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const telephone = document.getElementById('telephone').value;
    const formationId = document.getElementById('formation').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;

    if (!nom || !email || !telephone || !formationId) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
    }

    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;

        if (!cardNumber || !expiry || !cvv) {
            alert('Veuillez remplir tous les champs de carte');
            return;
        }

        // Validation simple de carte
        if (cardNumber.replace(/\s/g, '').length !== 16) {
            alert('Numéro de carte invalide');
            return;
        }
    }

    // Simuler l'inscription
    alert('Inscription réussie ! Vous recevrez un email de confirmation.');
    document.getElementById('inscriptionForm').reset();
    
    // Ajouter à l'historique des présences simulé
    const today = new Date().toISOString().split('T')[0];
    presences.push({ date: today, status: 'present' });
    mettreAJourStatistiquesPresence();
}

// Présence
let currentDate = new Date();

function initialiserCalendrier() {
    genererCalendrier();
    mettreAJourStatistiquesPresence();
    chargerHistoriquePresence();
}

function genererCalendrier() {
    const daysContainer = document.getElementById('calendarDays');
    const monthDisplay = document.getElementById('currentMonth');
    
    if (!daysContainer || !monthDisplay) return;

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Mettre à jour l'affichage du mois
    const mois = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
    monthDisplay.textContent = `${mois[month]} ${year}`;

    // Obtenir le premier jour du mois (0 = dimanche)
    const firstDay = new Date(year, month, 1).getDay();
    // Ajuster pour commencer par lundi (0 = lundi)
    const startOffset = firstDay === 0 ? 6 : firstDay - 1;
    
    // Obtenir le dernier jour du mois
    const lastDay = new Date(year, month + 1, 0).getDate();

    let days = '';

    // Jours vides avant le début du mois
    for (let i = 0; i < startOffset; i++) {
        days += '<div class="calendar-day empty"></div>';
    }

    // Jours du mois
    for (let d = 1; d <= lastDay; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const presence = presences.find(p => p.date === dateStr);
        let statusClass = '';

        if (presence) {
            statusClass = presence.status;
        }

        const hasSession = d % 7 === 0 || d % 7 === 3; // Simuler des sessions les mercredis et samedis
        const sessionClass = hasSession ? 'has-session' : '';

        days += `<div class="calendar-day ${statusClass} ${sessionClass}" onclick="marquerPresence('${dateStr}')">${d}</div>`;
    }

    daysContainer.innerHTML = days;
}

function changeMonth(delta) {
    currentDate.setMonth(currentDate.getMonth() + delta);
    genererCalendrier();
}

function marquerPresence(dateStr) {
    // Simuler le marquage de présence
    const statuses = ['present', 'absent', 'retard'];
    const currentStatus = presences.find(p => p.date === dateStr)?.status;
    
    if (!currentStatus) {
        // Ajouter une présence
        const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
        presences.push({ date: dateStr, status: newStatus });
    } else {
        // Supprimer la présence
        const index = presences.findIndex(p => p.date === dateStr);
        presences.splice(index, 1);
    }

    genererCalendrier();
    mettreAJourStatistiquesPresence();
    chargerHistoriquePresence();
}

function mettreAJourStatistiquesPresence() {
    const presentCount = presences.filter(p => p.status === 'present').length;
    const absentCount = presences.filter(p => p.status === 'absent').length;
    const retardCount = presences.filter(p => p.status === 'retard').length;

    document.getElementById('presentCount').textContent = presentCount;
    document.getElementById('absentCount').textContent = absentCount;
    document.getElementById('retardCount').textContent = retardCount;
}

function chargerHistoriquePresence() {
    const historyContainer = document.getElementById('presenceHistory');
    if (!historyContainer) return;

    const sortedPresences = [...presences].sort((a, b) => new Date(b.date) - new Date(a.date));

    historyContainer.innerHTML = sortedPresences.map(p => {
        const date = new Date(p.date);
        const dateStr = date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        let statusText = '';
        let statusClass = '';

        switch(p.status) {
            case 'present':
                statusText = 'Présent';
                statusClass = 'status-present';
                break;
            case 'absent':
                statusText = 'Absent';
                statusClass = 'status-absent';
                break;
            case 'retard':
                statusText = 'Retard';
                statusClass = 'status-retard';
                break;
        }

        return `
            <div class="history-item">
                <span class="history-date">${dateStr}</span>
                <span class="history-status ${statusClass}">${statusText}</span>
            </div>
        `;
    }).join('');
}

// Évaluations et certificats
function chargerFormationsEnCours() {
    const container = document.getElementById('enCoursList');
    if (!container) return;

    container.innerHTML = formationsEnCours.map(f => `
        <div class="course-progress">
            <div class="course-info">
                <span>${f.titre}</span>
                <span>${f.progression}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress" style="width: ${f.progression}%"></div>
            </div>
        </div>
    `).join('');
}

function chargerCertificats() {
    const container = document.getElementById('certificatsList');
    if (!container) return;

    container.innerHTML = certificats.map(c => {
        const date = new Date(c.date);
        const dateStr = date.toLocaleDateString('fr-FR');

        return `
            <div class="certificat-card">
                <div class="certificat-icon">
                    <i class="fas fa-certificate"></i>
                </div>
                <div class="certificat-info">
                    <h4>${c.titre}</h4>
                    <p>Obtenu le ${dateStr}</p>
                    <p>ID: ${c.id}</p>
                </div>
                <button class="btn-telecharger" onclick="telechargerCertificat('${c.id}')">
                    <i class="fas fa-download"></i>
                </button>
            </div>
        `;
    }).join('');
}

function chargerEvaluations() {
    const container = document.getElementById('evaluationsList');
    if (!container) return;

    container.innerHTML = evaluations.map(e => {
        const date = new Date(e.date);
        const dateStr = date.toLocaleDateString('fr-FR');

        return `
            <div class="evaluation-item">
                <h4>${e.titre}</h4>
                <p class="evaluation-date"><i class="fas fa-calendar"></i> ${dateStr}</p>
                <span class="evaluation-type">${e.type}</span>
            </div>
        `;
    }).join('');
}

function telechargerCertificat(id) {
    // Simuler le téléchargement d'un certificat
    alert(`Téléchargement du certificat ${id} en cours...`);
}

// Avis et statistiques
function chargerAvis() {
    const container = document.getElementById('avisList');
    if (!container) return;

    container.innerHTML = avis.map(a => {
        const etoiles = '★'.repeat(a.note) + '☆'.repeat(5 - a.note);
        const date = new Date(a.date);
        const dateStr = date.toLocaleDateString('fr-FR');

        return `
            <div class="avis-item">
                <div class="avis-header">
                    <div class="avis-avatar">${a.avatar}</div>
                    <div class="avis-info">
                        <h4>${a.nom}</h4>
                        <div class="avis-etoiles">${etoiles}</div>
                    </div>
                    <small>${dateStr}</small>
                </div>
                <p class="avis-texte">"${a.commentaire}"</p>
            </div>
        `;
    }).join('');
}

// Modals
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function showRegisterModal() {
    document.getElementById('registerModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simuler une connexion
    if (email && password) {
        alert('Connexion réussie !');
        closeModal('loginModal');
        // Mettre à jour l'interface pour utilisateur connecté
        document.querySelector('.btn-login').style.display = 'none';
        document.querySelector('.btn-register').textContent = 'Mon compte';
    } else {
        alert('Veuillez remplir tous les champs');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const nom = document.getElementById('registerNom').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (!nom || !email || !password || !confirmPassword) {
        alert('Veuillez remplir tous les champs');
        return;
    }

    if (password !== confirmPassword) {
        alert('Les mots de passe ne correspondent pas');
        return;
    }

    if (password.length < 6) {
        alert('Le mot de passe doit contenir au moins 6 caractères');
        return;
    }

    // Simuler une inscription
    alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
    closeModal('registerModal');
}

function verifierConnexion() {
    // Simuler la vérification de connexion
    const isConnected = localStorage.getItem('user') !== null;
    
    if (isConnected) {
        document.querySelector('.btn-login').style.display = 'none';
        document.querySelector('.btn-register').textContent = 'Mon compte';
    }
}

// Utilitaires
function scrollToCatalogue() {
    document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' });
}

function ouvrirInscription(id) {
    const formation = formations.find(f => f.id === id);
    if (formation) {
        document.getElementById('formation').value = id;
        updateFormationResume();
        document.getElementById('inscription').scrollIntoView({ behavior: 'smooth' });
    }
}

// Formatage des nombres
function formatPrix(prix) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0
    }).format(prix);
}

// Gestion des événements de carte bancaire
document.addEventListener('DOMContentLoaded', function() {
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.length > 0) {
                value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
            }
            e.target.value = value;
        });
    }

    const expiry = document.getElementById('expiry');
    if (expiry) {
        expiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\//g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    // Gestion des méthodes de paiement
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const cardDetails = document.getElementById('cardDetails');
            cardDetails.style.display = this.value === 'card' ? 'block' : 'none';
        });
    });
});

// Fermer les modals en cliquant à l'extérieur
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}