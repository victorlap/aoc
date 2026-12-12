declare global {
  interface String {
    reverse(): string
  }

  interface Array<T> {
    sum(): number
    product(): number
    min(): number
    max(): number
    uniques(): T[]
  }
}

Object.defineProperty(String.prototype, 'reverse', {
  enumerable: false,
  value: function () {
    return this.split('').reverse().join('')
  },
})

Object.defineProperty(Array.prototype, 'sum', {
  enumerable: false,
  value: function () {
    return this.reduce((a: number, b: number) => a + b, 0)
  },
})

Object.defineProperty(Array.prototype, 'product', {
  enumerable: false,
  value: function () {
    return this.reduce((a: number, v: number) => a * v, 1)
  },
})

Object.defineProperty(Array.prototype, 'min', {
  enumerable: false,
  value: function () {
    return this.reduce((a: number, v: number) => Math.min(a,v), +Infinity)
  },
})

Object.defineProperty(Array.prototype, 'max', {
  enumerable: false,
  value: function () {
    return this.reduce((a: number, v: number) => Math.max(a,v), -Infinity)
  },
})

Object.defineProperty(Array.prototype, 'uniques', {
  enumerable: false,
  value: function () {
    return this.filter((e: any, i: any, a: any) => a.indexOf(e) === i)
  },
})