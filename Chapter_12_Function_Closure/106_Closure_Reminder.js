function makeCounter(start = 0) {
    let count = start; 
    return {
        increment(){ count++;},
        decrement() { count--; },
        get() { return count; }
    };//Inner function remember outer function.
}

let counter = makeCounter(0);
counter.increment();//1
counter.increment();//2
counter.increment();//3
console.log(counter.get());
counter.decrement();
console.log(counter.get());

// increment();