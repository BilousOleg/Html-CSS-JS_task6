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
