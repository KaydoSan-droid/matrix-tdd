# matrix-tdd

Бібліотека операцій над матрицями, розроблена за методикою **TDD**
(цикл *Red → Green → Refactor*) з використанням **Mocha** та **Chai**.
Лабораторна робота №2.

## Встановлення і запуск тестів

```bash
npm install
npm test
```

Потрібен Node.js. Chai закріплено на версії 4, бо Chai 5 не підключається через `require`.

## API

```js
const Matrix = require('./src/matrix');

const a = new Matrix([[1, 2], [3, 4]]);
a.add(b); a.subtract(b); a.scale(2); a.multiply(b);
a.transpose(); a.determinant(); a.inverse();
```

| Група | Методи |
| --- | --- |
| Створення | `new Matrix(data)`, `Matrix.zeros(r, c)`, `Matrix.ones(r, c)`, `Matrix.identity(n)` |
| Доступ | `rows`, `cols`, `get(i, j)`, `set(i, j, v)`, `toArray()`, `equals(other, eps)` |
| Арифметика | `add`, `subtract`, `scale(k)`, `multiply`, `transpose()` |
| Лінійна алгебра | `determinant()`, `inverse()` |

Помилки: `TypeError` — некоректний тип аргументу, `RangeError` — некоректні розмір чи індекс,
`Error` — спроба обернути вироджену матрицю.

## Як відстежити TDD в історії комітів

Кожна функція додавалась окремими комітами:

- `[RED]` — додано тест, який падає (`git show <hash>` покаже лише тест);
- `[GREEN]` — мінімальний код, що проходить тест;
- `[REFACTOR]` — зміна структури коду без зміни поведінки (тести залишаються зеленими).

```bash
git log --oneline --reverse
```

Покроковий опис циклів — у [docs/TDD.md](docs/TDD.md).
