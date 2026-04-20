// push
const numberPush = [2, 1, 4, 5, 9];
Array.prototype.customPush = function (...item) {
  for (let i = 0; i <= item.length - 1; i++) {
    this.length++;
    this[this.length - 1] = item[i];
  }
  console.log(this);
  return this.length;
};

console.log(numberPush.customPush(3, 10));
console.log(numberPush);

// Pop
const numberPop = [2, 1, 4, 5, 9];
Array.prototype.customPop = function () {
  let numberDelete = this[this.length - 1];
  this.length--;

  return numberDelete;
};

console.log(numberPop.customPop());
console.log(numberPop);

// Shift
const numberShift = [2, 1, 4, 5, 9];
Array.prototype.customShift = function () {
  let numberDelete = this[0];
  for (let i = 0; i < this.length - 1; i++) {
    this[i] = this[i + 1];
  }
  this.length--;

  return numberDelete;
};

console.log(numberShift.customShift());
console.log(numberShift);

// unshift
const numberUnShift = [2, 1, 4, 5, 9];
Array.prototype.customUnShift = function (...item) {
  for (let j = 0; j < item.length; j++) {
    this.length++;
    for (let i = this.length - 1; i >= 0; i--) {
      this[i] = this[i - 1];
      if (this[i] === undefined) {
        this[i] = item[j];
      }
    }
  }

  return this.length;
};

console.log(numberUnShift.customUnShift(7, 18, 28));
console.log(numberUnShift);

// slice
const numberSlice = [2, 1, 4, 5, 9];
Array.prototype.customSlice = function (indexStart, indexEnd) {
  const newArray = [];
  for (let i = indexStart; i <= indexEnd; i++) {
    newArray[i] = this[i];
  }
  return newArray;
};

const newArray = numberSlice.customSlice(0, 2);
console.log(newArray);
console.log(numberSlice);

// splice
const numberSplice = [2, 1, 4, 5, 9];
Array.prototype.customSplice = function (start, deleteCount, ...item) {
  if (item.length === 0) {
    for (let i = 0; i < deleteCount; i++) {
      for (let j = start; j < this.length; j++) {
        this[j] = this[j + 1];
      }
      this.length--;
    }
  } else {
    for (let i = 0; i < item.length; i++) {
      this.length++;
      for (let j = this.length - 1; j > start; j--) {
        this[j] = this[j - 1];
      }
      this[start] = item[i];
    }
  }
};

numberSplice.customSplice(1, 1, 100);
console.log(numberSplice);

// sort
const numberSort = [2, 1, 4, 5, 9];

Array.prototype.customSort = function (callback) {
  for (let j = 0; j < this.length; j++) {
    for (let i = 0; i < this.length; i++) {
      const value = callback(this[i], this[i + 1]);
      if (value > 0) {
        let temp = this[i];
        this[i] = this[i + 1];
        this[i + 1] = temp;
      } else if (value === 0) {
        continue;
      } else {
        continue;
      }
    }
  }
};
numberSort.customSort((a, b) => {
  return a - b;
});
console.log(numberSort);

// includes
const numberInclude = [2, 1, 4, 5, 9];
Array.prototype.customIncludes = function (searchValue, fromIndex) {
  if (arguments.length === 1) {
    for (let i = 0; i < this.length; i++) {
      if (this[i] === searchValue) {
        return true;
      }
      return false;
    }
  } else {
    for (let i = fromIndex; i < this.length; i++) {
      if (this[i] === searchValue) {
        return true;
      }
      return false;
    }
  }
};
console.log(numberInclude.customIncludes(2, 0));

// map
const arrayMap = [2, 1, 4, 5, 9];
Array.prototype.customMap = function (callback) {
  const arr = [];
  for (let i = 0; i < this.length; i++) {
    const newValue = callback(this[i], i, this);
    arr[i] = newValue;
  }
  return arr;
};

const arr = [12, 12, 14];
const arr1 = arr.customMap((number, index, arr) => {
  return number + 1;
});

console.log(arr1);

// forEach
const arrayForEach = [1, 2, 3, 4, 5, 6, 7, 8];
Array.prototype.customForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};
arrayForEach.customForEach((number, index, arrayForEach) => {
  console.log(number, index);
});

// filter
const arrayFilter = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
Array.prototype.customFilter = function (callback) {
  const newArray = [];
  let j = 0;
  for (let i = 0; i < this.length; i++) {
    const newValue = callback(this[i], i, this);
    if (newValue) {
      newArray[j] = this[i];
      j++;
    }
  }
  return newArray;
};

const newArrayFilter = arrayFilter.customFilter((value, index, array) => {
  return value % 2 === 0;
});
console.log(newArrayFilter);
// some
const arraySome = [1, 1, 1, 3, 3, 3, 2];
Array.prototype.customSome = function (callback) {
  let count = false;
  for (let i = 0; i < this.length; i++) {
    const newValue = callback(this[i], i, this);
    if (newValue) {
      return true;
    }
  }
  if (!count) {
    return false;
  }
};
const statusSome = arraySome.customSome((value, index, array) => {
  return value % 2 === 0;
});
console.log(statusSome);

// every
const arrayEvery = [10, 2, 4, 6, 8];
Array.prototype.customEvery = function (callback) {
  const count = true;
  for (let i = 0; i < this.length; i++) {
    const newValue = callback(this[i], i, this);
    if (!newValue) {
      return false;
    }
  }
  if (count) {
    return true;
  }
};
const statusEvery = arrayEvery.customEvery((value, index, array) => {
  return value % 2 === 0;
});
console.log(statusEvery);
// reduce
const arrayReduce = [1, 2, 3, 4, 5, 6];
Array.prototype.customReduce = function (callback, inital) {
  if (this.length === 0 && arguments.length === 1) {
    console.error("Type error");
  }

  if (arguments.length > 1) {
    let total = inital;
    let newValue;
    for (let i = 0; i < this.length; i++) {
      if (this[i] === undefined) {
        continue;
      }
      ("");
      total = callback(total, this[i]);
    }
    newValue = total;
    return newValue;
  } else {
    let newValue;
    let total = this[0];
    for (let i = 1; i < this.length; i++) {
      if (this[i] === undefined) {
        continue;
      }
      total = callback(total, this[i]);
    }
    newValue = total;
    return newValue;
  }
};
const total = arrayReduce.customReduce((acc, curVal) => {
  acc[curVal] = true;
  return acc;
}, {});
console.log(total);

// find
const arrayFind = [1, 2, 3, 4, 5, 6];
Array.prototype.customFind = function (callback) {
  for (let i = 0; i < this.length; i++) {
    const newValue = callback(this[i], i, this);
    if (newValue) {
      return this[i];
    }
  }
};
const newArrayFind = arrayFind.customFind((value, index, arr) => {
  return value === 5;
});
console.log(newArrayFind);
// findIndex
const arrayFindIndex = [1, 2, 3, 20, 5];
Array.prototype.customFindIndex = function (callback) {
  let flagCheck = false;
  for (let i = 0; i < this.length; i++) {
    const newValue = callback(this[i], i, this);
    console.log(newValue);
    if (newValue) {
      return i;
      flagCheck = true;
    }
  }
  if (!flagCheck) {
    return -1;
  }
};

const newArrayFindIndex = arrayFindIndex.customFindIndex(
  (value, index, arr) => {
    return value === 20;
  },
);
console.log(newArrayFindIndex);
