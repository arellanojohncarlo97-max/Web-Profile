fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const skillsList = document.getElementById('skills-list');
    data.skills.forEach(skill => {
      const li = document.createElement('li');
      li.textContent = skill;
      li.className = "skill-animate";
      skillsList.appendChild(li);
    });
  })
  .catch(error => {
    document.getElementById('skills-list').innerHTML = "<li>Could not load skills.</li>";
    console.error("Error fetching skills:", error);
  });

// Bonus: Animate skill entries
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.querySelectorAll(".skill-animate").forEach((li, idx) => {
      li.style.opacity = 0;
      setTimeout(() => {
        li.style.transition = "opacity 0.5s";
        li.style.opacity = 1;
      }, idx * 200);
    });
  }, 500);
});

