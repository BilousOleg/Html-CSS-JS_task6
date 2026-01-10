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

// Завдання 4

/**
 * Function gets input value and checks whether it is number that bigger than 0 or not
 * @param {*} inputValue // value to check
 * @returns {boolean}
 */
function checkSpeedValue(inputValue) {
  if (typeof inputValue === 'number') {
    return inputValue > 0;
  } else {
    return false;
  }
}

const car = {
  color: 'white',
  model: 'test-model',
  mark: 'test-mark',
  engineСapacity: 2.5,
  seatingCapacity: 4,
  speed: 90,
  maxSpeed: 210,
  // Методи не в прототипі, тому що немає функції-конструктора
  /**
   * Method of the car object, that gets speed and increases car.speed property with its value
   * If result speed is bigger than this.maxSpeed - it will be equal to this.maxSpeed
   * Uses checkSpeedValue(), Math.round()
   * @param {number} inputSpeed // Input speed, which will be added to car's speed
   * @returns {void}
   */
  accelerate(inputSpeed) {
    if (checkSpeedValue(inputSpeed)) {
      if (this.maxSpeed - (this.speed + Math.round(inputSpeed)) >= 0) {
        this.speed += Math.round(inputSpeed);
      } else {
        this.speed = this.maxSpeed;
      }
    }
  },
  /**
   * Method of the car object, that gets speed and decreases car.speed property with its value
   * If result speed is lower than 0 - it will be equal to 0
   * Uses checkSpeedValue(), Math.round()
   * @param {number} inputSpeed // Input speed, which will be substracted from car's speed
   * @returns {void}
   */
  deaccelerate(inputSpeed) {
    if (checkSpeedValue(inputSpeed)) {
      if (this.speed - Math.round(inputSpeed) >= 0) {
        this.speed -= Math.round(inputSpeed);
      } else {
        this.speed = 0;
      }
    }
  },
  /**
   * Method that makes car.speed equal to zero (stops the car)
   * @returns {void}
   */
  stop() {
    this.speed = 0;
  },
};
