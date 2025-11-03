const output = document.getElementById("output");
const choicesDiv = document.getElementById("choices");

let player = {
  comida: 100,
  agua: 100,
  sanidad: 100,
  paranoia: 10,
  alive: true,
};

function print(text) {
  output.textContent += text + "\n";
  output.scrollTop = output.scrollHeight;
}

function clearChoices() {
  choicesDiv.innerHTML = "";
}

function showChoices(options) {
  clearChoices();
  options.forEach((opt, i) => {
    const btn = document.createElement("div");
    btn.className = "choice";
    btn.textContent = `${i + 1}. ${opt.text}`;
    btn.onclick = () => {
      clearChoices();
      print(`> ${opt.text}`);
      opt.action();
    };
    choicesDiv.appendChild(btn);
  });
}

function modify(stat, value) {
  player[stat] += value;
  if (player[stat] > 100) player[stat] = 100;
  if (player[stat] < 0) player[stat] = 0;
}

function startGame() {
  print("⚡ BRAKEVOID v0.1 - 'Silencio a las 3:47 PM'");
  print("---------------------------------------------------");
  print("Te despiertas en tu cama, 3:47 PM. No hay ruido, ni voces.");
  fase1();
}

function fase1() {
  showChoices([
    {
      text: "Mirar por la ventana",
      action: () => {
        print("Las calles están vacías, ni siquiera el viento se mueve.");
        modify("paranoia", 10);
        fase1();
      },
    },
    {
      text: "Revisar llamadas",
      action: () => {
        print("14 llamadas perdidas de mamá entre 7:23 y 7:38 AM.");
        modify("paranoia", 5);
        fase1();
      },
    },
    {
      text: "Buscar algo de comer",
      action: () => {
        print("Encuentras una barra de cereal vieja. Aún sirve.");
        modify("comida", 10);
        fase1();
      },
    },
    {
      text: "Salir de casa",
      action: () => {
        print("Abres la puerta. El silencio te traga.");
        modify("sanidad", -10);
        modify("paranoia", 20);
        fase2();
      },
    },
  ]);
}

function fase2() {
  print("\nAlgo se siente distinto. Una radio suena a lo lejos...");
  showChoices([
    {
      text: "Seguir la radio",
      action: () => {
        print("La señal se corta. Alguien habló tu nombre.");
        modify("sanidad", -15);
        modify("paranoia", 15);
        endGame();
      },
    },
    {
      text: "Ignorarla",
      action: () => {
        print("Decides no moverte. Pero el sonido no cesa.");
        modify("sanidad", -5);
        endGame();
      },
    },
  ]);
}

function endGame() {
  print("\n> SYSTEM SHUTDOWN\nEl silencio siempre responde primero.");
  clearChoices();
}

startGame();
