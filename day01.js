// Day 1: Report Repair
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set

const fs = require('fs')
const numbers = fs.readFileSync('inputs/day01.txt', 'utf8').trim().split('\n').map(Number)

// Part 1: find two numbers that sum to 2020
// Using a Set for O(1) lookup instead of a nested loop
function part1(nums) {
  const seen = new Set()
  for (const n of nums) {
    const complement = 2020 - n
    if (seen.has(complement)) return n * complement
    seen.add(n)
  }
}

// Part 2: fix one number in outer loop, find the pair from the rest
function part2(nums) {
  for (let i = 0; i < nums.length; i++) {
    const seen = new Set()
    for (let j = i + 1; j < nums.length; j++) {
      const complement = 2020 - nums[i] - nums[j]
      if (seen.has(complement)) return nums[i] * nums[j] * complement
      seen.add(nums[j])
    }
  }
}

console.log('Day 1 Part 1:', part1(numbers))
console.log('Day 1 Part 2:', part2(numbers))
