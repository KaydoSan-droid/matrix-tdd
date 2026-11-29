'use strict';

class Matrix {
  constructor(data) {
    this._data = data;
  }

  get rows() {
    return this._data.length;
  }

  get cols() {
    return this._data[0].length;
  }

  toArray() {
    return this._data;
  }
}

module.exports = Matrix;
