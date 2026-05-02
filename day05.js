// Day 5: Binary Boarding
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt - parseInt with radix 2 for binary
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace

const fs = require('fs')
const passes = fs.readFileSync('inputs/day05.txt', 'utf8').trim().split('\n')

// boarding passes are binary numbers: F/L = 0, B/R = 1
// seat ID = row * 8 + col, which is exactly what the full 10-bit binary string represents
function getSeatId(pass) {
  return parseInt(pass.replace(/F|L/g, '0').replace(/B|R/g, '1'), 2)
}

const seatIds = passes.map(getSeatId).sort((a, b) => a - b)

console.log('Day 5 Part 1:', Math.max(...seatIds))

// our seat is the missing ID where id-1 and id+1 both exist
for (let i = 1; i < seatIds.length; i++) {
  if (seatIds[i] - seatIds[i - 1] === 2) {
    console.log('Day 5 Part 2:', seatIds[i] - 1)
    break
  }
}
