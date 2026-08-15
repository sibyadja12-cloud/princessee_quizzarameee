let score = 0;

const buttons = document.querySelectorAll(".question button");
let answeredQuestions = new Set();

buttons.forEach(button => {
  button.addEventListener("click", () => {

    const question = button.closest(".question").querySelector("h4").textContent;

    if (answeredQuestions.has(question)) return;

    answeredQuestions.add(question);

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      score++;
    } else {
      button.classList.add("wrong");
    }

    // Désactiver tous les boutons de la même question
    const siblingButtons = button.parentElement.querySelectorAll("button");

    siblingButtons.forEach(b => {
      b.disabled = true;
    });

    // Mettre à jour le score
    document.getElementById("score").textContent = `Score : ${score} / 10`;

    // Quand toutes les questions ont été répondues
    if (answeredQuestions.size === 10) {

      let message = "";

      if (score === 10) {
        message = "🌟 Parfait ! Tu connais Arame comme personne. Congratssssssss 👑 !";
      } else if (score >= 8) {
        message = "✨ Presque parfait ! Tu mérites une médaille d'orrrrrr ya bakh wayyy 🏅";
      } else if (score >= 5) {
        message = "👍 Bien joué ! Tu connais Arame, mais y'a encore des secrets à découvrirrrr bravoooo 😉";
      } else {
        message = "🥲 Oups... Il faut passer plus de temps avec Arame hein TCHIIIIP!";
      }

      const msgFinal = document.createElement("div");

      msgFinal.style.marginTop = "30px";
      msgFinal.style.padding = "20px";
      msgFinal.style.backgroundColor = "#fff";
      msgFinal.style.color = "deeppink";
      msgFinal.style.fontSize = "22px";
      msgFinal.style.borderRadius = "20px";

      msgFinal.textContent = message;

      document.body.appendChild(msgFinal);
    }
  });
});