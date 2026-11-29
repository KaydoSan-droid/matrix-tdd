'use strict';

class Matrix {
  constructor(data) {
    this._data = data.map((row) => row.slice());
  }

  get rows() {
    return this._data.length;
  }

  get cols() {
    return this._data[0].length;
  }

  toArray() {
    return this._data.map((row) => row.slice());
  }
}

module.exports = Matrix;
