// Завдання 1

const user = {
  firstName: 'Test',
  lastName: 'Testov',
  email: 'test@test.com',
  password: 'qwerty',
  phoneNumber: '+1234567890',
  address: {
    city: 'Test',
    street: 'Testova',
    house: 12,
    apartment: 104,
  },
};

// Завдання 2

/**
 * Function gets user object and alerts greeting, using its firstName and lastName properties
 * Uses user object, which defined in first-exercise branch
 * @param {object} user // Object with firstName and lastName properties
 * @returns {void}
 */
function greeting(user) {
  // Взагалі я б зробив це методом (в прототипі), але оскільки вказано зробити "функцію, яка приймає об’єкт юзера", то вийде ось так
  alert(`Доброго дня, ${user.firstName} ${user.lastName}`);
}

greeting(user);

// Завдання 3

/**
 * Function gets user object and logs its properties (key: value) to console
 * Uses user object, which defined in first-exercise branch
 * @param {object} user // Object value with properties to get
 * @returns {void}
 */
function getProperties(user) {
  for (const key in user) {
    // Не знаю, чи потрібно було виводити внутрішні властивості об'єктів-властивостей user'а, але додав
    if (typeof user[key] === 'object') {
      console.group(`${key}:`);
      for (const innerKey in user[key]) {
        console.log(`    ${innerKey}: ${user[key][innerKey]}`);
      }
      console.groupEnd();
    } else {
      console.log(`${key}: ${user[key]}`);
    }
  }
}

getProperties(user);
