'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: матричне множення', function () {
  it('множить квадратні матриці 2x2', function () {
    const a = new Matrix([[1, 2], [3, 4]]);
    const b = new Matrix([[0, 1], [1, 0]]);
    expect(a.multiply(b).toArray()).to.deep.equal([[2, 1], [4, 3]]);
  });

  it('множення не комутативне: A·B ≠ B·A', function () {
    const a = new Matrix([[1, 2], [3, 4]]);
    const b = new Matrix([[0, 1], [1, 0]]);
    expect(b.multiply(a).toArray()).to.deep.equal([[3, 4], [1, 2]]);
  });

  it('множить прямокутні матриці 2x3 та 3x2', function () {
    const a = new Matrix([[1, 2, 3], [4, 5, 6]]);
    const b = new Matrix([[1, 0], [0, 1], [1, 1]]);
    const c = a.multiply(b);
    expect(c.rows).to.equal(2);
    expect(c.cols).to.equal(2);
    expect(c.toArray()).to.deep.equal([[4, 5], [10, 11]]);
  });

  it('одинична матриця є нейтральним елементом', function () {
    const a = new Matrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
    const e = Matrix.identity(3);
    expect(a.multiply(e).equals(a)).to.be.true;
    expect(e.multiply(a).equals(a)).to.be.true;
  });

  it('кидає RangeError, якщо cols першої ≠ rows другої', function () {
    expect(() => new Matrix([[1, 2]]).multiply(new Matrix([[1, 2]]))).to.throw(RangeError);
  });

  it('кидає TypeError, якщо аргумент не є Matrix', function () {
    expect(() => new Matrix([[1]]).multiply(2)).to.throw(TypeError);
  });
});
