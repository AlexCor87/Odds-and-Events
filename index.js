let numberBank = [];
let oddNumbers = [];
let evenNumbers = [];

const app = document.createElement("div");
app.id = "app";
document.body.appendChild(app);

const FormComponent = () => {
  return `
    <h1>Number Bank</h1>
    <form id="number-form">
      <input type="number" id="number-input" placeholder="Enter a number" />
      <button type="submit">Add Number</button>
      <button type="button" id="sort-1">Sort 1</button>
      <button type="button" id="sort-all">Sort All</button>
    </form>
  `;
};

const DisplayComponent = () => {
  return `
    <fieldset>
      <legend>Number Bank</legend>
      <div class="field-box">${numberBank.join(", ") || ` `}</div>
    </fieldset>


    <fieldset>
      <legend>Odd Numbers</legend>
      <div class="field-box">${oddNumbers.join(", ") || ` `}</div>
    </fieldset>


    <fieldset>
      <legend>Even Numbers</legend>
      <div class="field-box">${evenNumbers.join(", ") || ` `}</div>
    </fieldset>
  `;
};

const render = () => {
  app.innerHTML = `
    ${FormComponent()}
    ${DisplayComponent()}
  `;
  addEventListeners();
};

const sortNumber = (num) => {
  if (num % 2 === 0) {
    evenNumbers.push(num);
  } else {
    oddNumbers.push(num);
  }
};

const sortOne = () => {
  if (numberBank.length === 0) return;

  const firstNumber = numberBank.shift();
  sortNumber(firstNumber);
};

const sortAll = () => {
  numberBank.forEach((num) => sortNumber(num));
  numberBank = [];
};

const addEventListeners = () => {
  const form = document.querySelector("#number-form");
  const input = document.querySelector("#number-input");
  const sort1Btn = document.querySelector("#sort-1");
  const sortAllBtn = document.querySelector("#sort-all");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = Number(input.value);

    if (!isNaN(value)) {
      numberBank.push(value);
      input.value = "";
      render();
    }
  });

  sort1Btn.addEventListener("click", () => {
    sortOne();
    render();
  });

  sortAllBtn.addEventListener("click", () => {
    sortAll();
    render();
  });
};

render();
