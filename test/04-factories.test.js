'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: фабричні методи', function () {
  it('zeros(r, c) створює нульову матрицю', function () {
    const m = Matrix.zeros(2, 3);
    expect(m).to.be.instanceOf(Matrix);
    expect(m.toArray()).to.deep.equal([[0, 0, 0], [0, 0, 0]]);
  });

  it('ones(r, c) створює матрицю з одиниць', function () {
    expect(Matrix.ones(2, 2).toArray()).to.deep.equal([[1, 1], [1, 1]]);
  });

  it('identity(n) створює одиничну матрицю', function () {
    expect(Matrix.identity(3).toArray()).to.deep.equal([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]);
  });

  it('кидає RangeError для некоректного розміру', function () {
    expect(() => Matrix.zeros(0, 2)).to.throw(RangeError);
    expect(() => Matrix.ones(2, -1)).to.throw(RangeError);
    expect(() => Matrix.identity(1.5)).to.throw(RangeError);
    expect(() => Matrix.identity('3')).to.throw(RangeError);
  });
});
