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
