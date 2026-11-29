'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: ізоляція даних', function () {
  it('конструктор копіює вхідний масив', function () {
    const source = [[1, 2], [3, 4]];
    const m = new Matrix(source);
    source[0][0] = 99;
    expect(m.toArray()).to.deep.equal([[1, 2], [3, 4]]);
  });

  it('toArray() повертає копію, а не внутрішній масив', function () {
    const m = new Matrix([[1, 2], [3, 4]]);
    const copy = m.toArray();
    copy[0][0] = 99;
    expect(m.toArray()).to.deep.equal([[1, 2], [3, 4]]);
  });
});
