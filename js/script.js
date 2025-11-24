// Loader Logic
document.body.classList.add('loading');

window.addEventListener('load', function() {
  var loader = document.getElementById('loader');
  if (!loader) {
    document.body.classList.remove('loading');
    return;
  }
  
  loader.classList.add('loaded');
  
  setTimeout(function() {
    document.body.classList.remove('loading');
    loader.setAttribute('aria-hidden', 'true');
    loader.style.display = 'none'; 
  }, 450); 
});

// --------------------------------------------------
// 1) Робота з діалоговими вікнами
// --------------------------------------------------
function runTask1() {
    "use strict";
    alert("Привіт це моє друге діалогове вікно"); 
    const answer = confirm("Хочете продовжити?");
    if (answer) {
          const answer = confirm("Точно?");
          if (answer) {
        const name = prompt("Введіть ваше місто проживання", ""); 
        if (name) {
            alert(name + ", сьогодні красивий!");
        } else {
            alert("Ви не ввели місто!");
        }
    } else {
        alert("Побачимось!");
    }
  }
}

// --------------------------------------------------
// 2) Обчислення днів до кінця місяця
// --------------------------------------------------
function runTask2() {
    "use strict";
    const input = prompt("Введіть день місяця", "");
    if (input === null) return; 

    const x = parseInt(input);
    if (isNaN(x)) {
        alert("Будь ласка, введіть правду!");
        return;
    }
    
    let c = 30 - x;
    alert("Кількість днів до кінця місяця: " + c);
}

// --------------------------------------------------
// 3) Складні вирази: Min() та Pow()
// --------------------------------------------------
function runTask3() {
    "use strict";
    alert("Крок 1: Знаходимо мінімальне число серед трьох.");
    
    // Запитуємо три числа
    const input1 = prompt("Введіть перше число (x1):", "");
    if (input1 === null) return;
    const input2 = prompt("Введіть друге число (x2):", "");
    if (input2 === null) return;
    const input3 = prompt("Введіть третє число (x3):", "");
    if (input3 === null) return;

    const x1 = parseFloat(input1);
    const x2 = parseFloat(input2);
    const x3 = parseFloat(input3);

    if (isNaN(x1) || isNaN(x2) || isNaN(x3)) {
        alert("Помилка! Введіть коректні числові значення.");
        return;
    }

    // Знаходимо мінімальне
    const minVal = Math.min(x1, x2, x3);
    alert("Найменше число серед (" + x1 + ", " + x2 + ", " + x3 + ") це: " + minVal);

    // Підносимо до ступеня
    alert("Крок 2: Підносимо знайдене мінімальне число до ступеня.");
    const inputPow = prompt("Введіть ступінь (y), до якого піднести число " + minVal + ":", "");
    if (inputPow === null) return;

    const y = parseFloat(inputPow);
    if (isNaN(y)) {
        alert("Ступінь має бути числом!");
        return;
    }

    const result = Math.pow(minVal, y);
    alert("Результат: " + minVal + " у ступені " + y + " = " + result);
}

// --------------------------------------------------
// 4) Формування динамічного вмісту
// --------------------------------------------------
function runTask4() {
    "use strict";
    const outputDiv = document.getElementById('dynamic-output');
    
    // Формуємо HTML рядок (замість document.write) 
    let content = "<h1>Тарас Шевченко</h1>"; 
    content += '<p style="text-align:center;font-size:18px;color:gray;">1860 рік</p>';
    content += "<p>І день іде, і ніч іде.</p>";
    content += "<p>І голову схопивши в руки,</p>";
    content += "<p>Дивуєшся, чому не йде</p>";
    content += "<p>Апостол правди і науки!</p>";

    // Виводимо на сторінку
    outputDiv.innerHTML = content;
}