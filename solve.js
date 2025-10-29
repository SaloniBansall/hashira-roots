const fs = require('fs');

// Step 1: Read and parse JSON
const data = JSON.parse(fs.readFileSync('roots.json', 'utf8'));

const { n, k } = data.keys;
const m = k - 1; // degree of polynomial

// Step 2: Extract and compute roots
const roots = [];

for (const key in data) {
  if (key !== 'keys') {
    const base = parseInt(data[key].base);
    const valueStr = data[key].value;

    // Convert from given base to decimal
    const root = parseInt(valueStr, base);
    roots.push(root);
  }
}

console.log(`Decoded roots: ${roots}`);

// Step 3: Compute constant term c = (-1)^m * (product of all roots)
const product = roots.reduce((acc, val) => acc * val, 1);
const c = Math.pow(-1, m) * product;

// Step 4: Print results
console.log(`Number of roots (n): ${n}`);
console.log(`Degree of polynomial (m): ${m}`);
console.log(`Constant term (c): ${c}`);
