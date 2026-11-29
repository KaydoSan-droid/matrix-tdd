'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');
const { expectCloseMatrix } = require('./helpers/assertions');

describe('Matrix: обернена матриця', function () {
  const A = [[1, 2, 0], [3, 4, 4], [5, 6, 3]];

  it('дає очікуваний результат для матриці 3x3', function () {
    expectCloseMatrix(new Matrix(A).inverse(), [
      [-1.2, -0.6, 0.8],
      [1.1, 0.3, -0.4],
      [-0.2, 0.4, -0.2],
    ]);
  });

  it('добуток A · A^-1 дорівнює одиничній матриці', function () {
    const m = new Matrix(A);
    expectCloseMatrix(m.multiply(m.inverse()), [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
  });

  it('обернена до одиничної — одинична', function () {
    expectCloseMatrix(Matrix.identity(3).inverse(), [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
  });

  it('обернена до діагональної містить обернені діагональні елементи', function () {
    expectCloseMatrix(new Matrix([[2, 0], [0, 4]]).inverse(), [[0.5, 0], [0, 0.25]]);
  });

  it('працює, коли потрібна перестановка рядків ([[0,1],[1,0]])', function () {
    expectCloseMatrix(new Matrix([[0, 1], [1, 0]]).inverse(), [[0, 1], [1, 0]]);
  });

  it('не змінює вихідну матрицю', function () {
    const m = new Matrix(A);
    m.inverse();
    expect(m.toArray()).to.deep.equal(A);
  });

  it('кидає Error для виродженої матриці', function () {
    expect(() => new Matrix([[1, 2], [2, 4]]).inverse()).to.throw(Error, /singular/i);
  });

  it('кидає RangeError для неквадратної матриці', function () {
    expect(() => new Matrix([[1, 2, 3], [4, 5, 6]]).inverse()).to.throw(RangeError);
  });
});
