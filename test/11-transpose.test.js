'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: транспонування', function () {
  it('міняє місцями рядки та стовпці прямокутної матриці', function () {
    const t = new Matrix([[1, 2, 3], [4, 5, 6]]).transpose();
    expect(t.rows).to.equal(3);
    expect(t.cols).to.equal(2);
    expect(t.toArray()).to.deep.equal([[1, 4], [2, 5], [3, 6]]);
  });

  it('вектор-рядок перетворюється на вектор-стовпець', function () {
    expect(new Matrix([[1, 2, 3]]).transpose().toArray()).to.deep.equal([[1], [2], [3]]);
  });

  it('подвійне транспонування повертає початкову матрицю', function () {
    const m = new Matrix([[1, 2, 3], [4, 5, 6]]);
    expect(m.transpose().transpose().equals(m)).to.be.true;
  });

  it('одинична матриця симетрична', function () {
    const e = Matrix.identity(4);
    expect(e.transpose().equals(e)).to.be.true;
  });

  it('не змінює вихідну матрицю', function () {
    const m = new Matrix([[1, 2], [3, 4]]);
    m.transpose();
    expect(m.toArray()).to.deep.equal([[1, 2], [3, 4]]);
  });
});
