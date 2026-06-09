const points = document.querySelectorAll(".point");
const infoTitle = document.getElementById("infoTitle");
const infoText = document.getElementById("infoText");

points.forEach(function(point) {
  point.addEventListener("click", function() {
    infoTitle.textContent = point.dataset.title;
    infoText.textContent = point.dataset.text;
  });
});

let production = 0;
let environment = 0;

const productionText = document.getElementById("production");
const environmentText = document.getElementById("environment");
const impactMessage = document.getElementById("impactMessage");
const actionButtons = document.querySelectorAll(".actions button");

actionButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    production += Number(button.dataset.prod);
    environment += Number(button.dataset.env);

    if (production > 100) {
      production = 100;
    }

    if (environment > 100) {
      environment = 100;
    }

    productionText.textContent = production;
    environmentText.textContent = environment;

    if (production >= 80 && environment >= 80) {
      impactMessage.textContent = "Excelente! Sua fazenda alcançou alto equilíbrio entre produção e preservação.";
    } else if (production >= 50 && environment >= 50) {
      impactMessage.textContent = "Muito bom! Sua fazenda está no caminho da sustentabilidade.";
    } else {
      impactMessage.textContent = "Continue aplicando boas práticas para fortalecer sua fazenda.";
    }
  });
});

const quizButtons = document.querySelectorAll(".quiz-btn");
const quizResult = document.getElementById("quizResult");

quizButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const correct = button.dataset.correct === "true";

    if (correct) {
      quizResult.textContent = "Correto! A rotação de culturas protege o solo e melhora a produtividade.";
      quizResult.style.color = "green";
    } else {
      quizResult.textContent = "Incorreto. Essa prática prejudica o meio ambiente.";
      quizResult.style.color = "red";
    }
  });
});
