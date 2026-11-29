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
    // Метод Гауса з вибором головного елемента: O(n^3) замість O(n!)
    const n = this.rows;
    const a = this.toArray();
    let det = 1;
    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
      }
      if (a[pivot][col] === 0) return 0;
      if (pivot !== col) {
        [a[pivot], a[col]] = [a[col], a[pivot]];
        det = -det;
      }
      det *= a[col][col];
      for (let r = col + 1; r < n; r++) {
        const factor = a[r][col] / a[col][col];
        for (let c = col; c < n; c++) {
          a[r][c] -= factor * a[col][c];
        }
      }
    }
    return det;
  }

  inverse() {
    if (this.rows !== this.cols) {
      throw new RangeError('Inverse is defined only for square matrices');
    }
    const n = this.rows;
    // Розширена матриця [A | E] і метод Гаусса-Жордана
    const a = this._data.map((row, i) => [
      ...row,
      ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
    ]);
    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) {
        throw new Error('Matrix is singular and cannot be inverted');
      }
      [a[col], a[pivot]] = [a[pivot], a[col]];
      const p = a[col][col];
      for (let c = 0; c < 2 * n; c++) a[col][c] /= p;
      for (let r = 0; r < n; r++) {
        if (r === col) continue;
        const factor = a[r][col];
        for (let c = 0; c < 2 * n; c++) a[r][c] -= factor * a[col][c];
      }
    }
    return new Matrix(a.map((row) => row.slice(n)));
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
