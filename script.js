const textElem = document.querySelector(".text");
const color = prompt("Введите цвет").toLowerCase().trim();

if (color === "red") {
    textElem.innerText = "Фон изменён на КРАСНЫЙ"
    document.body.style.backgroundColor = "red";
} else if (color === "yellow") {
    textElem.innerText = "Фон изменён на ЖЁЛТЫЙ"
    document.body.style.backgroundColor = "yellow";
} else if (color === "green") {
    textElem.innerText = "Фон изменён на ЗЕЛЁНЫЙ"
    document.body.style.backgroundColor = "green";
} else if (color === "purple") {
    textElem.innerText = "Фон изменён на ФИОЛЕТОВЫЙ"
    document.body.style.backgroundColor = "purple";
} else if (color === "black") {
    textElem.innerText = "Фон изменён на ЧЁРНЫЙ"
    document.body.style.backgroundColor = "black";
} else if (color === "orange") {
    textElem.innerText = "Фон изменён на ОРАНЖЕВЫЙ"
    document.body.style.backgroundColor = "orange";
} else{
    alert ("Ошибка! Введите корректный цвет")
}
