const addBtn = document.querySelector(".addBtn")
const sBlock = document.querySelector(".s-block")
const cardsContainer = document.querySelector(".cards")
const form = document.querySelector("form")
const cardInput = document.querySelector(".card-input")
const expiryInput = document.querySelector(".expiry-input")
const cvvInput = document.querySelector(".cvv-input")
const cardLogo = document.querySelector(".card-logo")
const typeButtons = document.querySelectorAll(".type-btn")
const cardTypeSelector = document.querySelector(".card-type-selector")
const cardTypeToggle = document.querySelector(".card-type-toggle")
const type = document.querySelector(".type")
const typesimg = document.querySelector(".typesimg")

let selectedCardType = "visa";

// Открытие/закрытие селектора типов карт
cardTypeToggle.addEventListener("click", (e) => {
    e.preventDefault();
    cardTypeSelector.classList.toggle("hidden");
    cardTypeToggle.textContent = cardTypeSelector.classList.contains("hidden") ? "Select Card Type ▼" : "Select Card Type ▲";
});

// Смена типа карты
typeButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        typeButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedCardType = btn.dataset.type;
        updateCardLogo(selectedCardType);
        cardTypeToggle.textContent = `${btn.textContent} ▼`;
        cardTypeSelector.classList.add("hidden");
    });
});

// Обновление логотипа карты
function updateCardLogo(type) {
    const logos = {
        visa: "./img/visa.png",
        mastercard: "./img/mastercard.png",
        amex: "./img/amex.png",
        discover: "./img/discover.png"
    };
    cardLogo.src = logos[type] || "./img/Logo (1).png";
}

// Форматирование номера карты (добавление пробелов каждые 4 цифры)
cardInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\s/g, "");
    if (!/^\d*$/.test(value)) {
        value = value.replace(/\D/g, "");
    }
    let formatted = "";
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += " ";
        }
        formatted += value[i];
    }
    e.target.value = formatted;
});

// Форматирование даты (MM/YY)
expiryInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length >= 2) {
        value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }
    e.target.value = value;
});

// Только цифры для CVV
cvvInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "");
});

addBtn.addEventListener("click", () => {
    sBlock.style.display = "block"
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const inputs = form.querySelectorAll("input");
    const name = inputs[0].value;
    const cardNumber = inputs[1].value;
    const expiry = inputs[2].value;
    const cvv = inputs[3].value;
    
    const cardElement = document.createElement("div");
    cardElement.className = "card";
    cardElement.innerHTML = `
        <div class="card-header">
            <h5>${name}</h5>
            <span class="card-type-badge">${selectedCardType.toUpperCase()}</span>
        </div>
        <p>${cardNumber}</p>
        <div class="card-footer">
            <span>${expiry}</span>
            <span>${cvv}</span>
        </div>
    `;
    
    // Добавляем функцию открытия/закрытия карточки
    cardElement.addEventListener("click", () => {
        cardElement.classList.toggle("expanded");
    });
    
    cardsContainer.appendChild(cardElement);
    form.reset();
    sBlock.style.display = "none";
});

let changeType = true;

type.addEventListener("click", () => {
    changeType = !changeType
})
console.log(changeType);
