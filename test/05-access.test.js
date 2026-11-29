'use strict';

const { expect } = require('chai');
const Matrix = require('../src/matrix');

describe('Matrix: доступ до елементів', function () {
  let m;

  beforeEach(function () {
    m = new Matrix([[1, 2, 3], [4, 5, 6]]);
  });

  it('get(i, j) повертає елемент', function () {
    expect(m.get(0, 0)).to.equal(1);
    expect(m.get(1, 2)).to.equal(6);
  });

  it('set(i, j, v) змінює елемент і повертає ту саму матрицю', function () {
    expect(m.set(0, 1, 42)).to.equal(m);
    expect(m.get(0, 1)).to.equal(42);
  });

  it('get кидає RangeError для індексів поза межами', function () {
    expect(() => m.get(2, 0)).to.throw(RangeError);
    expect(() => m.get(0, 3)).to.throw(RangeError);
    expect(() => m.get(-1, 0)).to.throw(RangeError);
    expect(() => m.get(0.5, 0)).to.throw(RangeError);
  });

  it('set кидає RangeError для індексів поза межами', function () {
    expect(() => m.set(5, 5, 1)).to.throw(RangeError);
  });

  it('set кидає TypeError, якщо значення не є скінченним числом', function () {
    expect(() => m.set(0, 0, 'a')).to.throw(TypeError);
    expect(() => m.set(0, 0, NaN)).to.throw(TypeError);
  });
});
