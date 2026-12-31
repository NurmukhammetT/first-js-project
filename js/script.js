// Задание 1: Знакомство
const firstName = "Нұрмұхаммет";
const lastName = "Тұрмахан";
const age = "21";
const city = "Арыс";

console.log(`Меня зовут ${firstName} ${lastName}, и мне ${age} год`);
console.log("Я родом из города " + city);

// Задание 2: Пароль и доступ
const password = "qwerty123";
const hasAccess = Boolean(password);

console.log(password);
console.log(hasAccess);

// Задание 3: Преобразование типов
const isMember = false;
const strisMember = isMember.toString();

console.log(strisMember, typeof strisMember);

const cartItems = 0;
const hascartItems = Boolean(cartItems);

console.log(hascartItems);
// Получилось false, потому что число 0 при преобразовании в логический тип даёт false.
// А любое положительное число дало бы true.

let averageScore = 89.75695;
averageScore = averageScore.toFixed(1);

console.log(averageScore, typeof averageScore);

averageScore = Number(averageScore);

console.log(averageScore, typeof averageScore);

// Задание 4: Методы строк
let greetingMessage = " Приветствуем вас в мире программирования! ";
console.log(greetingMessage);

greetingMessage = greetingMessage.trim();
console.log(greetingMessage);

greetingMessage = greetingMessage.toUpperCase();
console.log(greetingMessage);

console.log(greetingMessage.includes("ПРОГРАММИРОВАНИЯ"));
console.log(greetingMessage.includes("программирования"));
// Результаты отличаются, потому что метод includes() чувствителен к регистру: строчные и заглавные буквы для него разные символы.
// После toUpperCase() в строке остались только заглавные буквы, поэтому слово в нижнем регистре не найдено.

// Задание 5: Мини-калькулятор и операторы
const a = Number(prompt("Напишите первое число"));
const b = Number(prompt("Напишите второе число"));

console.log(`${a} + ${b} = ${a + b}`);
console.log(`${a} - ${b} = ${a - b}`);
console.log(`${a} * ${b} = ${a * b}`);
console.log(`${a} / ${b} = ${a / b}`);
console.log(`${a} % ${b} = ${a % b}`);
console.log(`${a} ** ${b} = ${a ** b}`);

// Задание 6: Проверка возраста
const inputAge = prompt("Сколько вам лет?");

if (inputAge === null || inputAge.trim() === "") {
  alert("Пожалуйста, введите ваш возраст");
} else if (isNaN(Number(inputAge))) {
  alert("Недопустимый формат. Введите возраст цифрами");
} else if (Number(inputAge) < 18) {
  alert("Доступ ограничен: вам меньше 18 лет");
} else {
  alert("Добро пожаловать!");
}

// Задание 7: Угадай число
const secretNumber = 5;
let inputNumber = prompt("Введите число в диапазоне от 1 до 10");

if (inputNumber === null || inputNumber.trim() === "") {
  alert("Ошибка, пожалуйста, введите число");
} else {
  inputNumber = Number(inputNumber);

  if (isNaN(inputNumber)) {
    alert("Ошибка, неверный формат");
  } else if (inputNumber < 1 || inputNumber > 10) {
    alert("Ошибка, число вне диапазона");
  } else if (inputNumber === secretNumber) {
    alert("Поздравляем, вы угадали!");
  } else {
    if (inputNumber > secretNumber) {
      alert("Число слишком большое");
    } else {
      alert("Число слишком маленькое");
    }

    const inputUserConfirm = confirm("Хотите узнать загаданное число?");
    if (inputUserConfirm) {
      alert(`Загаданное число: ${secretNumber}`);
    } else {
      alert("До свидания!");
    }
  }
}

// Задание 8: Карточка товара
const product = {
  title: "Asus TUF Gaming F16",
  price: 550000,
  inStock: true,
};

console.log(product.title);
console.log(product["price"]);

const key = "inStock";
console.log(product[key]);

product.discount = 10;
delete product.inStock;
console.log(product);

const { title, price, discount } = product;
const discountPrice = price - (price / 100) * discount;

console.log(
  `${title}: ${price} ₸, со скидкой ${discount}% - ${discountPrice} ₸`,
);

// Задание 9: Заказ с доставкой
const order = {
  id: 1745,
  status: "создан",
  customer: {
    name: "Ермек",
    phone: "+7 777 666 55 55",
  },
  delivery: {
    address: {
      city: "Арыс",
      street: "ул. Б. Момышұлы",
    },
  },
};

console.log(order.customer.name);
console.log(order.delivery.address.city);

order.status = "доставлен";
order.delivery.address.apartment = "кв. 5";

const { name, phone } = order.customer;
console.log(
  `Заказ №${order.id} для ${name} (${phone}) доставлен по адресу: ${order.delivery.address.city}, ${order.delivery.address.street}, ${order.delivery.address.apartment}`,
);

// Задание 10: Кофейня
const order2 = {
  customer: "",
  drink: "",
  dessert: false,
  price: "",
};

order2.customer = prompt("Введите ваше имя");
if (order2.customer === null || order2.customer.trim() === "") {
  order2.customer = "Гость";
}

let timeOfDay = prompt("Введите время суток: утро, день, вечер");
if (timeOfDay === null || timeOfDay.trim() === "") {
  alert("Ошибка, пожалуйста, введите время суток");
} else {
  timeOfDay = timeOfDay.trim();
  timeOfDay = timeOfDay.toLowerCase();
  if (timeOfDay === "утро") {
    order2.drink = "кофе";
    order2.price = 1200;
  } else if (timeOfDay === "день") {
    order2.drink = "чай";
    order2.price = 600;
  } else if (timeOfDay === "вечер") {
    order2.drink = "горячий шоколад";
    order2.price = 1800;
  } else {
    alert("Ошибка, пожалуйста, введите время суток");
  }
}

let totalPrice = order2.price;
const { customer, drink } = order2;

if (order2.drink != "") {
  order2.dessert = confirm("Хотите допольнителтьно десерт?");

  if (order2.dessert === true) {
    order2.price += 800;

    if (order2.price >= 1500) {
      totalPrice = order2.price - order2.price / 10;
    } else {
      totalPrice = order2.price;
    }
    alert(
      `${customer}, ваш заказ: ${drink} + десерт. К оплате: ${totalPrice} ₸`,
    );
  } else {
    if (order2.price >= 1500) {
      totalPrice = order2.price - order2.price / 10;
    } else {
      totalPrice = order2.price;
    }
    alert(`${customer}, ваш заказ: ${drink}. К оплате: ${totalPrice} ₸`);
  }
}
