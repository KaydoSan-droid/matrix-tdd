'use strict';

class Matrix {
  constructor(data) {
    if (!Array.isArray(data) || !data.every((row) => Array.isArray(row))) {
      throw new TypeError('Matrix data must be a 2D array');
    }
    if (data.length === 0 || data[0].length === 0) {
      throw new RangeError('Matrix must have at least one row and one column');
    }
    if (!data.every((row) => row.length === data[0].length)) {
      throw new RangeError('All rows must have the same length');
    }
    if (!data.every((row) => row.every((v) => typeof v === 'number' && Number.isFinite(v)))) {
      throw new TypeError('Matrix elements must be finite numbers');
    }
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
