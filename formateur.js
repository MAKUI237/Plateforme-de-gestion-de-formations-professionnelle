// formateur.js

// Données simulées
let formationsFormateur = [
    {
        id: 1,
        titre: "Développement Web Full Stack",
        categorie: "developpement",
        niveau: "intermediaire",
        duree: 6,
        prix: 1200,
        places: 20,
        placesRestantes: 8,
        description: "Formation complète pour devenir développeur web",
        objectifs: ["Maîtriser HTML/CSS", "Développer avec JavaScript", "Créer des applications React", "Utiliser Node.js"],
        prerequis: "Connaissances de base en programmation",
        progression: 75,
        note: 4.8,
        eleves: 45,
        status: "active"
    },
    {
        id: 2,
        titre: "Marketing Digital",
        categorie: "marketing",
        niveau: "avance",
        duree: 4,
        prix: 900,
        places: 15,
        placesRestantes: 5,
        description: "Stratégies marketing avancées",
        objectifs: ["SEO", "SEA", "Social Media", "Analytics"],
        prerequis: "Connaissances en marketing",
        progression: 90,
        note: 4.6,
        eleves: 32,
        status: "active"
    },
    {
        id: 3,
        titre: "UI/UX Design",
        categorie: "design",
        niveau: "debutant",
        duree: 3,
        prix: 800,
        places: 12,
        placesRestantes: 3,
        description: "Créez des interfaces utilisateur exceptionnelles",
        objectifs: ["Figma", "Prototypage", "Tests utilisateurs", "Design system"],
        prerequis: "Aucun",
        progression: 60,
        note: 4.9,
        eleves: 28,
        status: "draft"
    }
];

const contenuFormations = {
    1: [
        { type: "video", nom: "Introduction au HTML", taille: "250 MB", date: "2024-02-15" },
        { type: "pdf", nom: "Cours CSS Avancé", taille: "5 MB", date: "2024-02-10" },
        { type: "video", nom: "JavaScript - Les bases", taille: "380 MB", date: "2024-02-05" },
        { type: "exercice", nom: "Exercices pratiques - React", taille: "2 MB", date: "2024-01-28" }
    ],
    2: [
        { type: "video", nom: "Introduction au SEO", taille: "180 MB", date: "2024-02-12" },
        { type: "pdf", nom: "Guide Google Ads", taille: "8 MB", date: "2024-02-08" }
    ],
    3: [
        { type: "video", nom: "Figma - Premiers pas", taille: "220 MB", date: "2024-02-14" },
        { type: "pdf", nom: "Principes d'UX", taille: "12 MB", date: "2024-02-09" }
    ]
};

const eleves = [
    { id: 1, nom: "Marie Dupont", email: "marie.d@email.com", formation: "Développement Web", progression: 75, avatar: "MD", notes: [18, 16, 15] },
    { id: 2, nom: "Jean Martin", email: "jean.m@email.com", formation: "Marketing Digital", progression: 45, avatar: "JM", notes: [14, 15, 16] },
    { id: 3, nom: "Sophie Bernard", email: "sophie.b@email.com", formation: "UI/UX Design", progression: 90, avatar: "SB", notes: [19, 18, 17] },
    { id: 4, nom: "Pierre Dubois", email: "pierre.d@email.com", formation: "Développement Web", progression: 30, avatar: "PD", notes: [12, 14, 13] },
    { id: 5, nom: "Claire Petit", email: "claire.p@email.com", formation: "Marketing Digital", progression: 60, avatar: "CP", notes: [15, 16, 15] },
    { id: 6, nom: "Thomas Leroy", email: "thomas.l@email.com", formation: "UI/UX Design", progression: 20, avatar: "TL", notes: [13, 12, 14] }
];

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    chargerFormations();
    chargerSelectFormations();
    chargerEleves();
    initialiserStatistiques();
    initialiserCharts();
    initialiserDragAndDrop();
});

// Chargement des formations
function chargerFormations() {
    const container = document.getElementById('formationsList');
    if (!container) return;

    container.innerHTML = formationsFormateur.map(f => `
        <div class="formation-card">
            <div class="formation-header">
                <span class="formation-status ${f.status === 'active' ? 'status-active' : 'status-draft'}">
                    ${f.status === 'active' ? 'Publiée' : 'Brouillon'}
                </span>
                <h3>${f.titre}</h3>
                <div class="formation-meta">
                    <span><i class="fas fa-clock"></i> ${f.duree} mois</span>
                    <span><i class="fas fa-users"></i> ${f.eleves} élèves</span>
                    <span><i class="fas fa-star"></i> ${f.note}</span>
                </div>
            </div>
            <div class="formation-body">
                <div class="formation-stats">
                    <div class="stat-item">
                        <span class="label">Places</span>
                        <span class="value">${f.placesRestantes}/${f.places}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">Prix</span>
                        <span class="value">${f.prix}€</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">Niveau</span>
                        <span class="value">${f.niveau}</span>
                    </div>
                </div>
                
                <div class="formation-progress">
                    <div class="progress-label">
                        <span>Progression du cours</span>
                        <span>${f.progression}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress" style="width: ${f.progression}%"></div>
                    </div>
                </div>

                <div class="formation-actions">
                    <button class="btn-action btn-edit" onclick="editFormation(${f.id})">
                        <i class="fas fa-edit"></i> Éditer
                    </button>
                    <button class="btn-action btn-modules" onclick="showAddModuleModal(${f.id})">
                        <i class="fas fa-plus-circle"></i> Modules
                    </button>
                    <button class="btn-action btn-stats" onclick="showFormationStats(${f.id})">
                        <i class="fas fa-chart-bar"></i> Stats
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function chargerSelectFormations() {
    const select = document.getElementById('formationSelect');
    if (!select) return;

    select.innerHTML = '<option value="">Sélectionnez une formation</option>' +
        formationsFormateur.map(f => `<option value="${f.id}">${f.titre}</option>`).join('');
}

function chargerContenuFormation() {
    const select = document.getElementById('formationSelect');
    const formationId = parseInt(select.value);
    const container = document.getElementById('contenuListe');
    
    if (!container) return;

    if (!formationId) {
        container.innerHTML = '<h3>Contenu actuel</h3><p class="no-content">Sélectionnez une formation pour voir son contenu</p>';
        return;
    }

    const contenu = contenuFormations[formationId] || [];
    
    let html = '<h3>Contenu actuel</h3>';
    
    if (contenu.length === 0) {
        html += '<p class="no-content">Aucun contenu pour cette formation</p>';
    } else {
        html += '<div class="contenu-list">';
        contenu.forEach(item => {
            const icon = item.type === 'video' ? 'fa-video' : 
                        item.type === 'pdf' ? 'fa-file-pdf' : 'fa-file-alt';
            
            const date = new Date(item.date);
            const dateStr = date.toLocaleDateString('fr-FR');
            
            html += `
                <div class="contenu-item">
                    <div class="contenu-icon">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="contenu-info">
                        <h4>${item.nom}</h4>
                        <p>${item.taille} • Ajouté le ${dateStr}</p>
                    </div>
                    <div class="contenu-actions">
                        <button class="btn-view" onclick="viewContent('${item.nom}')">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-delete" onclick="deleteContent('${item.nom}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        });
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Upload de fichiers
function initialiserDragAndDrop() {
    const uploadArea = document.getElementById('uploadArea');
    if (!uploadArea) return;

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        uploadArea.classList.add('highlight');
    }

    function unhighlight() {
        uploadArea.classList.remove('highlight');
    }

    uploadArea.addEventListener('drop', handleDrop, false);
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

function handleFileUpload(event) {
    const files = event.target.files;
    handleFiles(files);
}

function handleFiles(files) {
    const formationId = document.getElementById('formationSelect').value;
    
    if (!formationId) {
        alert('Veuillez d\'abord sélectionner une formation');
        return;
    }

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileSize = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
        
        // Vérifier la taille du fichier (max 500 MB)
        if (file.size > 500 * 1024 * 1024) {
            alert(`Le fichier ${file.name} est trop volumineux (max 500 MB)`);
            continue;
        }

        // Déterminer le type de fichier
        let type = 'other';
        if (file.type.startsWith('video/')) type = 'video';
        else if (file.type === 'application/pdf') type = 'pdf';
        else if (file.type.includes('presentation') || file.name.endsWith('.ppt') || file.name.endsWith('.pptx')) type = 'presentation';
        else if (file.type.includes('document') || file.name.endsWith('.doc') || file.name.endsWith('.docx')) type = 'document';

        // Ajouter le fichier au contenu de la formation
        if (!contenuFormations[formationId]) {
            contenuFormations[formationId] = [];
        }

        contenuFormations[formationId].push({
            type: type,
            nom: file.name,
            taille: fileSize,
            date: new Date().toISOString().split('T')[0]
        });

        // Simuler l'upload
        alert(`Fichier "${file.name}" uploadé avec succès !`);
    }

    // Recharger le contenu
    chargerContenuFormation();
}

function viewContent(nom) {
    alert(`Ouverture du fichier : ${nom}`);
}

function deleteContent(nom) {
    if (confirm(`Voulez-vous vraiment supprimer "${nom}" ?`)) {
        const formationId = document.getElementById('formationSelect').value;
        const index = contenuFormations[formationId].findIndex(item => item.nom === nom);
        
        if (index !== -1) {
            contenuFormations[formationId].splice(index, 1);
            chargerContenuFormation();
            alert('Fichier supprimé avec succès');
        }
    }
}

// Gestion des élèves
function chargerEleves() {
    const container = document.getElementById('elevesGrid');
    if (!container) return;

    container.innerHTML = eleves.map(e => {
        const progression = e.progression;
        const noteMoyenne = (e.notes.reduce((a, b) => a + b, 0) / e.notes.length).toFixed(1);

        return `
            <div class="eleve-card">
                <div class="eleve-avatar">${e.avatar}</div>
                <div class="eleve-info">
                    <h4>${e.nom}</h4>
                    <p>${e.email}</p>
                    <p><i class="fas fa-graduation-cap"></i> ${e.formation}</p>
                    <div class="eleve-progression">
                        <span class="progression-bar">
                            <span class="progression-fill" style="width: ${progression}%"></span>
                        </span>
                        <span>${progression}%</span>
                    </div>
                    <p><i class="fas fa-star"></i> Moyenne: ${noteMoyenne}/20</p>
                </div>
                <div class="eleve-actions">
                    <button class="btn-message" onclick="envoyerMessage(${e.id})" title="Message">
                        <i class="fas fa-envelope"></i>
                    </button>
                    <button class="btn-notes" onclick="voirNotes(${e.id})" title="Notes">
                        <i class="fas fa-chart-line"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function rechercherEleve(terme) {
    const termeLower = terme.toLowerCase();
    const filtered = eleves.filter(e => 
        e.nom.toLowerCase().includes(termeLower) ||
        e.email.toLowerCase().includes(termeLower) ||
        e.formation.toLowerCase().includes(termeLower)
    );

    const container = document.getElementById('elevesGrid');
    
    if (filtered.length === 0) {
        container.innerHTML = '<p class="no-results">Aucun élève trouvé</p>';
    } else {
        container.innerHTML = filtered.map(e => {
            const progression = e.progression;
            const noteMoyenne = (e.notes.reduce((a, b) => a + b, 0) / e.notes.length).toFixed(1);

            return `
                <div class="eleve-card">
                    <div class="eleve-avatar">${e.avatar}</div>
                    <div class="eleve-info">
                        <h4>${e.nom}</h4>
                        <p>${e.email}</p>
                        <p><i class="fas fa-graduation-cap"></i> ${e.formation}</p>
                        <div class="eleve-progression">
                            <span class="progression-bar">
                                <span class="progression-fill" style="width: ${progression}%"></span>
                            </span>
                            <span>${progression}%</span>
                        </div>
                        <p><i class="fas fa-star"></i> Moyenne: ${noteMoyenne}/20</p>
                    </div>
                    <div class="eleve-actions">
                        <button class="btn-message" onclick="envoyerMessage(${e.id})" title="Message">
                            <i class="fas fa-envelope"></i>
                        </button>
                        <button class="btn-notes" onclick="voirNotes(${e.id})" title="Notes">
                            <i class="fas fa-chart-line"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function envoyerMessage(eleveId) {
    const eleve = eleves.find(e => e.id === eleveId);
    if (eleve) {
        alert(`Message à ${eleve.nom} : (Simulation) Formulaire de message ouvert`);
    }
}

function voirNotes(eleveId) {
    const eleve = eleves.find(e => e.id === eleveId);
    if (eleve) {
        const notesStr = eleve.notes.join(', ');
        alert(`Notes de ${eleve.nom} : ${notesStr}\nMoyenne : ${(eleve.notes.reduce((a, b) => a + b, 0) / eleve.notes.length).toFixed(2)}/20`);
    }
}

// Statistiques
function initialiserStatistiques() {
    // Mise à jour des stats globales
    document.getElementById('totalFormations').textContent = formationsFormateur.length;
    document.getElementById('totalEleves').textContent = eleves.length;
    
    const moyenne = (formationsFormateur.reduce((sum, f) => sum + f.note, 0) / formationsFormateur.length).toFixed(1);
    document.getElementById('noteMoyenne').textContent = moyenne;
    
    const heuresTotales = formationsFormateur.reduce((sum, f) => sum + (f.duree * 20), 0); // 20h par mois approximativement
    document.getElementById('heuresCours').textContent = heuresTotales;

    // Statistiques de performance
    const performanceList = document.getElementById('performanceList');
    if (performanceList) {
        const performances = [
            { icon: 'fa-check-circle', label: 'Taux de complétion', value: '78%' },
            { icon: 'fa-clock', label: 'Temps moyen de formation', value: '4.2 mois' },
            { icon: 'fa-award', label: 'Taux de certification', value: '82%' },
            { icon: 'fa-smile', label: 'Satisfaction', value: '4.7/5' }
        ];

        performanceList.innerHTML = performances.map(p => `
            <div class="performance-item">
                <div class="performance-icon">
                    <i class="fas ${p.icon}"></i>
                </div>
                <div class="performance-info">
                    <h4>${p.label}</h4>
                    <span class="performance-value">${p.value}</span>
                </div>
            </div>
        `).join('');
    }
}

function initialiserCharts() {
    // Chart de progression
    const ctx1 = document.getElementById('progressionChart')?.getContext('2d');
    if (ctx1) {
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Progression moyenne (%)',
                    data: [65, 70, 75, 72, 80, 78],
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Chart de satisfaction
    const ctx2 = document.getElementById('satisfactionChart')?.getContext('2d');
    if (ctx2) {
        new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: formationsFormateur.map(f => f.titre.substring(0, 15) + '...'),
                datasets: [{
                    label: 'Note de satisfaction',
                    data: formationsFormateur.map(f => f.note),
                    backgroundColor: '#4cc9f0',
                    borderColor: '#3f37c9',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5
                    }
                }
            }
        });
    }

    // Chart de présence
    const ctx3 = document.getElementById('presenceChart')?.getContext('2d');
    if (ctx3) {
        new Chart(ctx3, {
            type: 'doughnut',
            data: {
                labels: ['Présents', 'Absents', 'Retards'],
                datasets: [{
                    data: [85, 10, 5],
                    backgroundColor: ['#4caf50', '#f44336', '#ff9800'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Gestion des formations
function showAddFormationModal() {
    document.getElementById('addFormationModal').style.display = 'block';
}

function handleAddFormation(event) {
    event.preventDefault();

    const nouvelleFormation = {
        id: formationsFormateur.length + 1,
        titre: document.getElementById('titre').value,
        categorie: document.getElementById('categorie').value,
        niveau: document.getElementById('niveau').value,
        duree: parseInt(document.getElementById('duree').value),
        prix: parseInt(document.getElementById('prix').value),
        places: parseInt(document.getElementById('places').value),
        placesRestantes: parseInt(document.getElementById('places').value),
        description: document.getElementById('description').value,
        objectifs: document.getElementById('objectifs').value.split('\n').filter(o => o.trim()),
        prerequis: document.getElementById('prerequis').value,
        progression: 0,
        note: 0,
        eleves: 0,
        status: "draft"
    };

    formationsFormateur.push(nouvelleFormation);
    chargerFormations();
    chargerSelectFormations();
    
    closeModal('addFormationModal');
    event.target.reset();
    
    alert('Formation créée avec succès !');
}

function editFormation(id) {
    const formation = formationsFormateur.find(f => f.id === id);
    if (formation) {
        alert(`Édition de la formation : ${formation.titre}\n(Fonctionnalité à implémenter)`);
    }
}

function showAddModuleModal(formationId) {
    const formation = formationsFormateur.find(f => f.id === formationId);
    if (formation) {
        document.getElementById('uploadModuleModal').style.display = 'block';
        // Stocker l'ID de la formation pour l'ajout de module
        document.getElementById('uploadModuleModal').dataset.formationId = formationId;
    }
}

function handleAddModule(event) {
    event.preventDefault();

    const formationId = document.getElementById('uploadModuleModal').dataset.formationId;
    const titre = document.getElementById('moduleTitre').value;
    const description = document.getElementById('moduleDescription').value;
    const duree = document.getElementById('moduleDuree').value;

    // Simuler l'ajout d'un module
    if (!contenuFormations[formationId]) {
        contenuFormations[formationId] = [];
    }

    contenuFormations[formationId].push({
        type: 'module',
        nom: titre,
        description: description,
        duree: duree + 'h',
        date: new Date().toISOString().split('T')[0]
    });

    closeModal('uploadModuleModal');
    event.target.reset();
    
    alert('Module ajouté avec succès !');
    chargerContenuFormation();
}

function showFormationStats(id) {
    const formation = formationsFormateur.find(f => f.id === id);
    if (formation) {
        alert(`Statistiques de ${formation.titre}:\n` +
              `Élèves: ${formation.eleves}\n` +
              `Note moyenne: ${formation.note}/5\n` +
              `Progression: ${formation.progression}%\n` +
              `Taux de complétion: ${Math.round(formation.progression * 0.8)}%`);
    }
}

// Utilitaires
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function deconnexion() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        window.location.href = 'index.html';
    }
}

// Fermer les modals en cliquant à l'extérieur
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Sauvegarde automatique (simulation)
setInterval(() => {
    console.log('Sauvegarde automatique des données...');
    // Simuler une sauvegarde
}, 300000); // Toutes les 5 minutes