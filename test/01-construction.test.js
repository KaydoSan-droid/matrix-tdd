'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: створення', function () {
  it('створює матрицю з двовимірного масиву', function () {
    const m = new Matrix([[1, 2, 3], [4, 5, 6]]);
    expect(m.rows).to.equal(2);
    expect(m.cols).to.equal(3);
  });

  it('toArray() повертає елементи матриці', function () {
    const m = new Matrix([[1, 2], [3, 4]]);
    expect(m.toArray()).to.deep.equal([[1, 2], [3, 4]]);
  });
});
