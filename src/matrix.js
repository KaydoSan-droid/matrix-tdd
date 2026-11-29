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

  static zeros(rows, cols) {
    return Matrix._filled(rows, cols, 0);
  }

  static ones(rows, cols) {
    return Matrix._filled(rows, cols, 1);
  }

  static identity(size) {
    Matrix._checkSize(size);
    return new Matrix(
      Array.from({ length: size }, (_, i) =>
        Array.from({ length: size }, (_, j) => (i === j ? 1 : 0))
      )
    );
  }

  static _filled(rows, cols, value) {
    Matrix._checkSize(rows);
    Matrix._checkSize(cols);
    return new Matrix(Array.from({ length: rows }, () => new Array(cols).fill(value)));
  }

  static _checkSize(n) {
    if (!Number.isInteger(n) || n < 1) {
      throw new RangeError('Matrix size must be a positive integer');
    }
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
