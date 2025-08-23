#!/usr/bin/node

const args = process.argv.slice(2);
const input = args[0];

if (input === undefined) {
  console.log('Not a number');
} else {
  const num = parseInt(input, 10);
  if (isNaN(num)) {
    console.log('Not a number');
  } else {
    console.log(`My number: ${num}`);
  }
}
