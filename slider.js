"use strict";

const projects = [
  {
    id: "admiral",
    name: "Ростов-на-Дону, Адмирал",
    city: "Ростов-на-Дону\nЖК «Адмирал»",
    area: "81 м²",
    duration: "3,5 месяца",
    cost: "По запросу",
    image: "assets/admiral.jpg",
    alt: "Два тёмных кресла у окна в квартире ЖК «Адмирал»",
  },
  {
    id: "sochi",
    name: "Сочи, ул. Воровского",
    city: "Сочи\nул. Воровского",
    area: "105 м²",
    duration: "4 месяца",
    cost: "По запросу",
    image: "assets/sochi.jpg",
    alt: "Гостиная со столовой и узорчатой стеной в квартире в Сочи",
  },
  {
    id: "patriotic",
    name: "Ростов-на-Дону, Патриот",
    city: "Ростов-на-Дону\nЖК «Патриот»",
    area: "93 м²",
    duration: "3 месяца",
    cost: "По запросу",
    image: "assets/patriotic.jpg",
    alt: "Гостиная с белыми полками в квартире ЖК «Патриот»",
  },
];

const slider = document.querySelector(".project-slider");
const links = slider.querySelector(".project-slider__links");
const dots = slider.querySelector(".project-slider__dots");
const image = slider.querySelector(".project-slider__image");
const fields = slider.querySelectorAll("[data-project-field]");
const status = slider.querySelector('[role="status"]');

let activeIndex = 0;

const controls = projects.map((project, index) => {
  const link = document.createElement("a");
  link.className = "project-slider__link";
  link.href = `#${project.id}`;
  link.textContent = project.name;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showProject(index);
  });
  links.append(link);

  const dot = document.createElement("button");
  dot.className = "project-slider__dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Проект ${index + 1}: ${project.name}`);
  dot.addEventListener("click", () => showProject(index));
  dots.append(dot);

  return { link, dot };
});

function showProject(index, announce = true) {
  const count = projects.length;
  activeIndex = ((index % count) + count) % count;
  const project = projects[activeIndex];

  image.src = project.image;
  image.alt = project.alt;
  fields.forEach((field) => {
    field.textContent = project[field.dataset.projectField];
  });

  controls.forEach(({ link, dot }, controlIndex) => {
    const current = controlIndex === activeIndex;
    for (const control of [link, dot]) {
      control.classList.toggle("is-active", current);
      control.setAttribute("aria-current", String(current));
    }
  });

  if (announce) {
    status.textContent = `Проект ${activeIndex + 1} из ${count}: ${project.name}`;
  }
}

slider.querySelector(".project-slider__arrow--previous").addEventListener("click", () => {
  showProject(activeIndex - 1);
});

slider.querySelector(".project-slider__arrow--next").addEventListener("click", () => {
  showProject(activeIndex + 1);
});

slider.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showProject(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

const requestedIndex = projects.findIndex((project) => "#" + project.id === location.hash);
showProject(Math.max(requestedIndex, 0), false);
