'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: множення на число', function () {
  it('scale(k) множить кожен елемент на k', function () {
    expect(new Matrix([[1, 2], [3, 4]]).scale(3).toArray()).to.deep.equal([[3, 6], [9, 12]]);
  });

  it('scale підтримує дробові та від’ємні числа', function () {
    expect(new Matrix([[2, 4]]).scale(0.5).toArray()).to.deep.equal([[1, 2]]);
    expect(new Matrix([[1, 2]]).scale(-1).toArray()).to.deep.equal([[-1, -2]]);
  });

  it('scale(0) дає нульову матрицю', function () {
    expect(new Matrix([[1, 2], [3, 4]]).scale(0).toArray()).to.deep.equal([[0, 0], [0, 0]]);
  });

  it('scale не змінює вихідну матрицю', function () {
    const m = new Matrix([[1, 2]]);
    m.scale(10);
    expect(m.toArray()).to.deep.equal([[1, 2]]);
  });

  it('scale кидає TypeError, якщо множник не є скінченним числом', function () {
    expect(() => new Matrix([[1]]).scale('2')).to.throw(TypeError);
    expect(() => new Matrix([[1]]).scale(NaN)).to.throw(TypeError);
  });
});
