'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: додавання', function () {
  it('add повертає поелементну суму', function () {
    const a = new Matrix([[1, 2], [3, 4]]);
    const b = new Matrix([[10, 20], [30, 40]]);
    expect(a.add(b).toArray()).to.deep.equal([[11, 22], [33, 44]]);
  });

  it('add повертає нову матрицю і не змінює операнди', function () {
    const a = new Matrix([[1, 2]]);
    const b = new Matrix([[3, 4]]);
    const sum = a.add(b);
    expect(sum).to.not.equal(a);
    expect(a.toArray()).to.deep.equal([[1, 2]]);
    expect(b.toArray()).to.deep.equal([[3, 4]]);
  });

  it('add кидає RangeError, якщо розміри різні', function () {
    expect(() => new Matrix([[1, 2]]).add(new Matrix([[1], [2]]))).to.throw(RangeError);
  });

  it('add кидає TypeError, якщо аргумент не є Matrix', function () {
    expect(() => new Matrix([[1]]).add([[1]])).to.throw(TypeError);
  });
});
