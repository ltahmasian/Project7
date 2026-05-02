// Day 6: Custom Customs
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set - for deduplicating answers
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every

const fs = require('fs')
const groups = fs.readFileSync('inputs/day06.txt', 'utf8').trim().split('\n\n').map(g => g.split('\n'))

// Part 1: count questions where anyone in the group answered yes
function part1(groups) {
  return groups.reduce((sum, group) => {
    return sum + new Set(group.join('').split('')).size
  }, 0)
}

// Part 2: count questions where everyone in the group answered yes
function part2(groups) {
  return groups.reduce((sum, group) => {
    const allAnswers = new Set(group.join('').split(''))
    return sum + [...allAnswers].filter(q => group.every(p => p.includes(q))).length
  }, 0)
}

console.log('Day 6 Part 1:', part1(groups))
console.log('Day 6 Part 2:', part2(groups))
