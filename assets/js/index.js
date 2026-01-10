/**
 * Function gets user object and logs its properties (key: value) to console
 * Uses user object, which defined in first-exercise branch
 * @param {object} object // Object value with properties to get
 * @returns {void}
 */
function getProperties(object) {
  for (const key in object) {
    // Не знаю, чи потрібно було виводити внутрішні властивості об'єктів-властивостей user'а, але додав
    if (typeof object[key] === 'object') {
      console.group(`${key}:`);
      for (const innerKey in object[key]) {
        console.log(`    ${innerKey}: ${object[key][innerKey]}`);
      }
      console.groupEnd();
    } else {
      console.log(`${key}: ${object[key]}`);
    }
  }
}

getProperties(user);
