document.getElementById("exploreBtn")
.addEventListener("click", function () {
  document.getElementById("portfolio")
  .scrollIntoView({
    behavior: "smooth"
  });
});


/*hamburger*/

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active"); 
  navMenu.classList.toggle("active");   
});




const skills = [
  "UI/UX Design",
  "Web Development",
  "Brand Identity",
  "Motion Graphics",
  "Prototyping",
  "Design Systems"
];

const skillsContainer = document.getElementById("skills");

skills.forEach(skill => {
  const span = document.createElement("span");
  span.classList.add("skill-tag");
  span.textContent = skill;
  skillsContainer.appendChild(span);
});

/*nav */


