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
