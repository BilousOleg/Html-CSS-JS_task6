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
