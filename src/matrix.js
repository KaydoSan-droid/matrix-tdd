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

  get(i, j) {
    this._checkIndex(i, j);
    return this._data[i][j];
  }

  set(i, j, value) {
    this._checkIndex(i, j);
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError('Matrix elements must be finite numbers');
    }
    this._data[i][j] = value;
    return this;
  }

  _checkIndex(i, j) {
    if (!Number.isInteger(i) || !Number.isInteger(j) || i < 0 || j < 0 || i >= this.rows || j >= this.cols) {
      throw new RangeError(`Index (${i}, ${j}) is out of range`);
    }
  }

  add(other) {
    return this._zipWith(other, (a, b) => a + b);
  }

  subtract(other) {
    return this._zipWith(other, (a, b) => a - b);
  }

  scale(k) {
    if (typeof k !== 'number' || !Number.isFinite(k)) {
      throw new TypeError('Scalar must be a finite number');
    }
    return new Matrix(this._data.map((row) => row.map((v) => v * k)));
  }

  multiply(other) {
    this._assertMatrix(other);
    if (this.cols !== other.rows) {
      throw new RangeError('Columns of the first matrix must equal rows of the second');
    }
    const result = [];
    for (let i = 0; i < this.rows; i++) {
      const row = [];
      for (let j = 0; j < other.cols; j++) {
        let sum = 0;
        for (let k = 0; k < this.cols; k++) {
          sum += this._data[i][k] * other._data[k][j];
        }
        row.push(sum);
      }
      result.push(row);
    }
    return new Matrix(result);
  }

  transpose() {
    return new Matrix(
      Array.from({ length: this.cols }, (_, j) => Array.from({ length: this.rows }, (_, i) => this._data[i][j]))
    );
  }

  determinant() {
    if (this.rows !== this.cols) {
      throw new RangeError('Determinant is defined only for square matrices');
    }
    const a = this._data;
    const n = a.length;
    if (n === 1) return a[0][0];
    if (n === 2) return a[0][0] * a[1][1] - a[0][1] * a[1][0];
    let det = 0;
    for (let j = 0; j < n; j++) {
      det += (j % 2 === 0 ? 1 : -1) * a[0][j] * this._minor(0, j).determinant();
    }
    return det;
  }

  _minor(i, j) {
    return new Matrix(
      this._data.filter((_, r) => r !== i).map((row) => row.filter((_, c) => c !== j))
    );
  }

  equals(other, eps = 0) {
    if (!(other instanceof Matrix)) return false;
    if (this.rows !== other.rows || this.cols !== other.cols) return false;
    return this._data.every((row, i) => row.every((v, j) => Math.abs(v - other._data[i][j]) <= eps));
  }

  _zipWith(other, fn) {
    this._assertSameShape(other);
    return new Matrix(this._data.map((row, i) => row.map((v, j) => fn(v, other._data[i][j]))));
  }

  _assertMatrix(other) {
    if (!(other instanceof Matrix)) {
      throw new TypeError('Argument must be a Matrix');
    }
  }

  _assertSameShape(other) {
    this._assertMatrix(other);
    if (this.rows !== other.rows || this.cols !== other.cols) {
      throw new RangeError('Matrices must have the same dimensions');
    }
  }

  toArray() {
    return this._data.map((row) => row.slice());
  }
}

module.exports = Matrix;
