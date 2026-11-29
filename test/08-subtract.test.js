'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: віднімання', function () {
  it('subtract повертає поелементну різницю', function () {
    const a = new Matrix([[10, 20], [30, 40]]);
    const b = new Matrix([[1, 2], [3, 4]]);
    expect(a.subtract(b).toArray()).to.deep.equal([[9, 18], [27, 36]]);
  });

  it('A - A дає нульову матрицю', function () {
    const a = new Matrix([[1, 2], [3, 4]]);
    expect(a.subtract(a).equals(Matrix.zeros(2, 2))).to.be.true;
  });

  it('subtract не змінює операнди', function () {
    const a = new Matrix([[5, 5]]);
    const b = new Matrix([[1, 2]]);
    a.subtract(b);
    expect(a.toArray()).to.deep.equal([[5, 5]]);
    expect(b.toArray()).to.deep.equal([[1, 2]]);
  });

  it('subtract кидає RangeError, якщо розміри різні', function () {
    expect(() => new Matrix([[1, 2]]).subtract(new Matrix([[1], [2]]))).to.throw(RangeError);
  });

  it('subtract кидає TypeError, якщо аргумент не є Matrix', function () {
    expect(() => new Matrix([[1]]).subtract(5)).to.throw(TypeError);
  });
});
