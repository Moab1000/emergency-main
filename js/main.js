const title = document.querySelector(".info-text h2");
const placeholder = document.querySelector(".placeholder");
const efficiency = document.querySelector("#efficiency");
const requirement = document.querySelector("#requirement");
const screenFood = document.querySelector("#screen-food");

const foodOptions = [
  {
    name: "Burger",
    image: "imgs/burger.png",
    alt: "Burger på skærmen",
    text: "Burger er det varme valg, når brugeren har brug for noget mere mættende.",
  },
  {
    name: "Popcorn",
    image: "imgs/01_popcorn_bucket.svg",
    alt: "Popcorn på skærmen",
    text: "Popcorn er et hurtigt snackvalg, der passer godt til en kort pause.",
  },
  {
    name: "Pizzaslice",
    image: "imgs/02_pizza_slice.svg",
    alt: "Pizzaslice på skærmen",
    text: "Pizzaslice er et lille varmt valg, når brugeren kun har brug for en hurtig bid.",
  },
  {
    name: "Candyfloss",
    image: "imgs/cotton_candy_drawable.svg",
    alt: "Candyfloss på skærmen",
    text: "Candyfloss er det søde valg, når brugeren vil have noget let og sjovt.",
  },
  {
    name: "Donut",
    image: "imgs/11_donut.svg",
    alt: "Donut på skærmen",
    text: "Donut er et hurtigt sødt valg, når man bare vil have en lille snack.",
  },
  {
    name: "Isvaffel",
    image: "imgs/12_ice_cream_cone.svg",
    alt: "Isvaffel på skærmen",
    text: "Isvaffel er det kolde valg, når brugeren vil have noget simpelt og sødt.",
  },
  {
    name: "Cupcake",
    image: "imgs/13_cupcake.svg",
    alt: "Cupcake på skærmen",
    text: "Cupcake er et lille kagevalg, der passer godt til en hurtig pause.",
  },
  {
    name: "Taco",
    image: "imgs/14_taco.svg",
    alt: "Taco på skærmen",
    text: "Taco er et varmt valg, når brugeren vil have noget mere madagtigt.",
  },
  {
    name: "Pretzel",
    image: "imgs/15_pretzel.svg",
    alt: "Pretzel på skærmen",
    text: "Pretzel er et salt snackvalg, hvis man ikke vil have noget sødt.",
  },
  {
    name: "Candy apple",
    image: "imgs/16_candy_apple.svg",
    alt: "Candy apple på skærmen",
    text: "Candy apple er et sødt frugtvalg med lidt ekstra sukker på.",
  },
  {
    name: "Sandwich",
    image: "imgs/17_sandwich.svg",
    alt: "Sandwich på skærmen",
    text: "Sandwich er et enkelt madvalg, når brugeren har brug for noget hurtigt.",
  },
  {
    name: "Waffle",
    image: "imgs/18_waffle.svg",
    alt: "Waffle på skærmen",
    text: "Waffle er et sødt valg, der kan bruges som snack eller dessert.",
  },
  {
    name: "Sundae",
    image: "imgs/19_ice_cream_sundae.svg",
    alt: "Sundae på skærmen",
    text: "Sundae er et koldt dessertvalg, når brugeren vil have is med topping.",
  },
  {
    name: "Cookie",
    image: "imgs/20_cookie.svg",
    alt: "Cookie på skærmen",
    text: "Cookie er et lille og nemt valg, når man bare vil have noget hurtigt.",
  },
];

let currentFoodIndex = 0;

function setBoxContent(box, heading, content, isHtml = false) {
  if (!box) {
    return;
  }

  box.innerHTML = `<h3>${heading}</h3>`;

  if (isHtml) {
    box.insertAdjacentHTML("beforeend", content);
    return;
  }

  const paragraph = document.createElement("p");
  paragraph.textContent = content;
  box.append(paragraph);
}

function updateInfo(heading, infoText, requirementContent, isHtml = false) {
  if (title) {
    title.textContent = heading;
  }

  if (placeholder) {
    placeholder.textContent = infoText;
  }

  setBoxContent(efficiency, "Kort forklaring", infoText);
  setBoxContent(requirement, "Hvorfor er det vigtigt?", requirementContent, isHtml);
}

function addHotspotListeners(selector, clickHandler) {
  const element = document.querySelector(selector);

  if (!element) {
    return;
  }

  element.addEventListener("mouseover", () => {
    element.style.fill = "#8f5a3a";
  });

  element.addEventListener("mouseout", () => {
    element.style.fill = "red";
  });

  element.addEventListener("click", clickHandler);
}

function renderFoodChoice() {
  const food = foodOptions[currentFoodIndex];

  if (screenFood) {
    screenFood.classList.add("is-changing");

    window.setTimeout(() => {
      screenFood.setAttribute("href", food.image);
      screenFood.setAttribute("aria-label", food.alt);
      screenFood.classList.remove("is-changing");
    }, 120);
  }

  updateInfo(
    "Næste valg",
    `Skærmen viser nu ${food.name}. Tryk på Print-hotspottet for at sende valget videre.`,
    `${food.text} Funktionen holder valget enkelt, fordi et tryk sender brugeren videre til den næste mulighed på skærmen.`
  );
}

function showPrintedFood() {
  const food = foodOptions[currentFoodIndex];

  updateInfo(
    `Printer: ${food.name}`,
    `${food.text} Når print vælges, bliver det aktuelle valg låst fast som den ret eller snack der skal sendes videre.`,
    `<p>Mobilprinteren har valgt <strong>${food.name}</strong>. Når brugeren trykker på print, bliver valget sendt videre som den aktuelle bestilling på skærmen.</p><p>Hvis det ikke er det rigtige valg, kan man trykke på "Næste valg" og bladre videre til en anden snack eller ret.</p><img src="${food.image}" alt="${food.alt}">`,
    true
  );
}

addHotspotListeners("#antenne", () => {
  updateInfo(
    "Radiofunktion",
    "Træk antennen op for at aktivere radiofunktionen. Når antennen er trukket helt op, kan telefonen opfange signaler og give adgang til radio, nyheder og musik.",
    "Radiofunktionen gør telefonen mere brugbar i situationer hvor brugeren både har brug for information og lidt underholdning."
  );
});

addHotspotListeners("#handtag", () => {
  updateInfo(
    "Manuel opladning",
    "Hvis telefonen løber tør for strøm, kan håndtaget på siden drejes for at producere energi.",
    "Jo hurtigere og længere håndtaget drejes, desto mere strøm får telefonen. Det gør den brugbar, selv uden oplader."
  );
});

addHotspotListeners("#knap", () => {
  showPrintedFood();
});

addHotspotListeners("#next-valg", () => {
  currentFoodIndex = (currentFoodIndex + 1) % foodOptions.length;
  renderFoodChoice();
});

renderFoodChoice();
