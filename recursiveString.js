function reverseString(string) {
    // base case
    if (string.length == 0 || string.length == 1) {
        return string;
    }
    
    // recursive case
    // string = string.substring(1, string.length) + string.substring(0)
    return string[string.length - 1] + reverseString(string.substring(0, string.length - 1));
}

// test
console.log(reverseString("hello"));
console.log(reverseString("recursion"));
console.log(reverseString("a"));
console.log(reverseString(""));