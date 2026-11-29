'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: порівняння', function () {
  it('equals повертає true для матриць з однаковими елементами', function () {
    expect(new Matrix([[1, 2], [3, 4]]).equals(new Matrix([[1, 2], [3, 4]]))).to.be.true;
  });

  it('equals повертає false для різних елементів', function () {
    expect(new Matrix([[1, 2], [3, 4]]).equals(new Matrix([[1, 2], [3, 5]]))).to.be.false;
  });

  it('equals повертає false для різних розмірів', function () {
    expect(new Matrix([[1, 2]]).equals(new Matrix([[1], [2]]))).to.be.false;
  });

  it('equals повертає false, якщо аргумент не є Matrix', function () {
    expect(new Matrix([[1]]).equals([[1]])).to.be.false;
    expect(new Matrix([[1]]).equals(null)).to.be.false;
  });

  it('equals(other, eps) враховує похибку', function () {
    const a = new Matrix([[0.1 + 0.2]]);
    const b = new Matrix([[0.3]]);
    expect(a.equals(b)).to.be.false;
    expect(a.equals(b, 1e-9)).to.be.true;
  });
});
