const menu = [
  {
    id: 1,
    title: "buttermilk pancakes",
    category: "breakfast",
    price: 15.99,
    img: "./images/item-1.jpeg",
    desc: `I'm baby woke mlkshk wolf bitters live-edge blue bottle, hammock freegan copper mug whatever cold-pressed `,
  },
  {
    id: 2,
    title: "diner double",
    category: "lunch",
    price: 13.99,
    img: "./images/item-2.jpeg",
    desc: `vaporware iPhone mumblecore selvage raw denim slow-carb leggings gochujang helvetica man braid jianbing. Marfa thundercats `,
  },
  {
    id: 3,
    title: "godzilla milkshake",
    category: "shakes",
    price: 6.99,
    img: "./images/item-3.jpeg",
    desc: `ombucha chillwave fanny pack 3 wolf moon street art photo booth before they sold out organic viral.`,
  },
  {
    id: 4,
    title: "country delight",
    category: "breakfast",
    price: 20.99,
    img: "./images/item-4.jpeg",
    desc: `Shabby chic keffiyeh neutra snackwave pork belly shoreditch. Prism austin mlkshk truffaut, `,
  },
  {
    id: 5,
    title: "egg attack",
    category: "lunch",
    price: 22.99,
    img: "./images/item-5.jpeg",
    desc: `franzen vegan pabst bicycle rights kickstarter pinterest meditation farm-to-table 90's pop-up `,
  },
  {
    id: 6,
    title: "oreo dream",
    category: "shakes",
    price: 18.99,
    img: "./images/item-6.jpeg",
    desc: `Portland chicharrones ethical edison bulb, palo santo craft beer chia heirloom iPhone everyday`,
  },
  {
    id: 7,
    title: "bacon overflow",
    category: "breakfast",
    price: 8.99,
    img: "./images/item-7.jpeg",
    desc: `carry jianbing normcore freegan. Viral single-origin coffee live-edge, pork belly cloud bread iceland put a bird `,
  },
  {
    id: 8,
    title: "american classic",
    category: "lunch",
    price: 12.99,
    img: "./images/item-8.jpeg",
    desc: `on it tumblr kickstarter thundercats migas everyday carry squid palo santo leggings. Food truck truffaut  `,
  },
  {
    id: 9,
    title: "quarantine buddy",
    category: "shakes",
    price: 16.99,
    img: "./images/item-9.jpeg",
    desc: `skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing.`,
  },
  {
    id: 10,
    title: "Steak Kebab",
    category: "Dinner",
    price: 36.99,
    img: "./images/item-10.jpeg",
    desc: `skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing.`,
  },
];
console.log(menu);
const sectionCenter = document.querySelector(".section-center");
const btnContainer = document.querySelector(".btn-container");

//load items
window.addEventListener("DOMContentLoaded", () => {
  displayMenuItems(menu);
  displayMenuButtons();
});

//display items
function displayMenuItems(menuItems) {
  let displayMenu = menuItems.map((item) => {
    return `<article class="menu-item">
          <img src="${item.img}" alt="menu item" class="photo" />
          <div class="item-info">
            <header>
              <h4>${item.title}</h4>
              <h4 class="price">${item.price}</h4>
            </header>
            <p>
              ${item.desc}
            </p>
          </div>
        </article>`;
  });
  displayMenu = displayMenu.join("");
  sectionCenter.innerHTML = displayMenu;
}

function displayMenuButtons() {
  const categories = menu.reduce(
    function (values, item) {
      if (!values.includes(item.category)) {
        values.push(item.category);
      }
      return values;
    },
    ["all"]
  );

  const categoryBtns = categories
    .map((category) => {
      return ` <button class="filter-btn" type="button" data-id="${category}">
          ${category}
        </button>`;
    })
    .join("");
  btnContainer.innerHTML = categoryBtns;
  const filterBtns = document.querySelectorAll(".filter-btn");
  //filter items
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const category = e.currentTarget.dataset.id;

      // ACTIVE STATE
      filterBtns.forEach((b) => b.classList.remove("active"));
      e.currentTarget.classList.add("active");

      // FILTER LOGIC
      if (category === "all") {
        displayMenuItems(menu);
        return;
      }

      const filteredMenu = menu.filter((item) => item.category === category);
      console.log(filteredMenu);

      displayMenuItems(filteredMenu);
    });
  });
}

// //filtering menu -logic attempted by me

// const filterBtn = document.querySelectorAll(".filter-btn");

// filterBtn.forEach((btn) => {
//   {
//     btn.addEventListener("click", (e) => {
//       console.log(e.currentTarget.textContent.toLowerCase());
//       if (e.currentTarget.textContent.toLowerCase() === "breakfast") {
//         const filteredMenu = menu.filter(
//           (item) => item.category === "breakfast"
//         );
//         displayMenuItems(filteredMenu);
//       }
//       if (e.currentTarget.textContent.toLowerCase() === "lunch") {
//         const filteredMenu = menu.filter((item) => item.category === "lunch");
//         displayMenuItems(filteredMenu);
//       }
//       if (e.currentTarget.textContent.toLowerCase() === "shakes") {
//         const filteredMenu = menu.filter((item) => item.category === "shakes");
//         displayMenuItems(filteredMenu);
//       }
//       if (e.currentTarget.textContent.toLowerCase() === "all") {
//         displayMenuItems(menu);
//       }
//     });
//   }
// });

// filterBtn.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     // remove active from all buttons
//     filterBtn.forEach((b) => b.classList.remove("active"));

//     // add active to clicked button
//     btn.classList.add("active");
//   });
// });
