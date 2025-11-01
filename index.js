const increaseScore = (team, points) => {
  document.getElementById(`${team}_score`).textContent =
    Number(document.getElementById(`${team}_score`).innerText.trim()) + points;
};
