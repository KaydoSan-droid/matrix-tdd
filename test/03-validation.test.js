'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: перевірка вхідних даних', function () {
  it('кидає TypeError, якщо аргумент не є масивом', function () {
    expect(() => new Matrix(5)).to.throw(TypeError);
    expect(() => new Matrix()).to.throw(TypeError);
  });

  it('кидає TypeError, якщо рядок не є масивом', function () {
    expect(() => new Matrix([1, 2, 3])).to.throw(TypeError);
  });

  it('кидає RangeError для порожньої матриці', function () {
    expect(() => new Matrix([])).to.throw(RangeError);
    expect(() => new Matrix([[]])).to.throw(RangeError);
  });

  it('кидає RangeError, якщо рядки різної довжини', function () {
    expect(() => new Matrix([[1, 2], [3]])).to.throw(RangeError);
  });

  it('кидає TypeError, якщо елемент не є скінченним числом', function () {
    expect(() => new Matrix([[1, '2']])).to.throw(TypeError);
    expect(() => new Matrix([[1, NaN]])).to.throw(TypeError);
    expect(() => new Matrix([[1, Infinity]])).to.throw(TypeError);
  });
});
