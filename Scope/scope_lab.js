// ======================
// Global Scope
// ======================
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";

{
    // ======================
    // Block Scope
    // ======================
    var blockVar = "I'm a block-scoped var (var escapes block)";
    let blockLet = "I'm a block-scoped let (let stays in block)";
    const blockConst = "I'm a block-scoped const (const stays in block)";
}

// Global scope access
console.log(globalVar);   // ✅ "I'm a global variable"
console.log(globalLet);   // ✅ "I'm also global, but scoped with let"
console.log(globalConst); // ✅ "I'm a global constant"

// Block scope access
console.log(blockVar);    // ✅ "I'm a block-scoped var (var escapes block)"
// console.log(blockLet); // ❌ ReferenceError: blockLet is not defined
// console.log(blockConst); // ❌ ReferenceError: blockConst is not defined

// ======================
// Function Scope
// ======================
function show() {
    var functionVar = "I'm a function-scoped var";
    let functionLet = "I'm a function-scoped let";
    const functionConst = "I'm a function-scoped const";

    // Inside function: all accessible
    console.log(functionVar);   // ✅ "I'm a function-scoped var"
    console.log(functionLet);   // ✅ "I'm a function-scoped let"
    console.log(functionConst); // ✅ "I'm a function-scoped const"
}

show();

// Outside function: all inaccessible
// console.log(functionVar);   // ❌ ReferenceError
// console.log(functionLet);   // ❌ ReferenceError
// console.log(functionConst); // ❌ ReferenceError

// Checking block variables again
console.log(blockVar); // ✅ "I'm a block-scoped var (var escapes block)"
// console.log(blockLet); // ❌ ReferenceError
