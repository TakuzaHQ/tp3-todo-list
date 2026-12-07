
let user = document.getElementById("username");
let pass = document.getElementById("password");
let erorpass = document.getElementById("erreur-password");
let button = document.getElementById("bouton");
let form = document.getElementById("formulaire");
let message=document.getElementById("message");
const mot_de_passe = "javascript2026";

const longueurValide = pass => {
    return pass.length >= 8;
};

pass.addEventListener("input", () => {
    if (!longueurValide(pass.value)) {
        erorpass.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erorpass.textContent = "";
    }
});
function verifierSaisie(user, pass) {
    if (user.value.trim() === "" || pass.value.trim() === "") {
        throw new Error("Les champs ne doivent pas être vides.");

    } else if (pass.value.length < 8) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}
function verifierConnexion(user, pass) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (pass.value === mot_de_passe) {
                resolve("Mot de passe correct");
            } else {
                reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
            }
        }, 1500);
    });
}
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
        verifierSaisie(user, pass);

        button.disabled = true;
        button.textContent = "Connexion...";

        await verifierConnexion(user, pass);

        window.location.href = `todo.html?username=${user.value}`;

    } catch (erreur) {
        message.textContent = erreur.message;

    } finally {
        button.disabled = false;
        button.textContent = "Se connecter";
    }
});
