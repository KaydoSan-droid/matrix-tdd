'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: визначник', function () {
  const EPS = 1e-9;

  it('для матриці 1x1 дорівнює її єдиному елементу', function () {
    expect(new Matrix([[5]]).determinant()).to.be.closeTo(5, EPS);
  });

  it('для матриці 2x2 [[1,2],[3,4]] дорівнює -2', function () {
    expect(new Matrix([[1, 2], [3, 4]]).determinant()).to.be.closeTo(-2, EPS);
  });

  it('для матриці 3x3 дорівнює 10', function () {
    const m = new Matrix([[1, 2, 0], [3, 4, 4], [5, 6, 3]]);
    expect(m.determinant()).to.be.closeTo(10, EPS);
  });

  it('для одиничної матриці дорівнює 1', function () {
    expect(Matrix.identity(4).determinant()).to.be.closeTo(1, EPS);
  });

  it('для виродженої матриці дорівнює 0', function () {
    expect(new Matrix([[1, 2], [2, 4]]).determinant()).to.be.closeTo(0, EPS);
  });

  it('змінює знак при перестановці рядків ([[0,1],[1,0]] → -1)', function () {
    expect(new Matrix([[0, 1], [1, 0]]).determinant()).to.be.closeTo(-1, EPS);
  });

  it('кидає RangeError для неквадратної матриці', function () {
    expect(() => new Matrix([[1, 2, 3], [4, 5, 6]]).determinant()).to.throw(RangeError);
  });
});
