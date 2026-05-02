// Day 2: Password Philosophy
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp - regex

const fs = require('fs')
const lines = fs.readFileSync('inputs/day02.txt', 'utf8').trim().split('\n').map(line => {
  const [, min, max, char, password] = line.match(/(\d+)-(\d+) (\w): (\w+)/)
  return { min: +min, max: +max, char, password }
})

// Part 1: char must appear between min and max times
function part1(lines) {
  return lines.filter(({ min, max, char, password }) => {
    const count = password.split(char).length - 1
    return count >= min && count <= max
  }).length
}

// Part 2: exactly one of position min or max (1-indexed) must contain char (XOR)
function part2(lines) {
  return lines.filter(({ min, max, char, password }) => {
    return (password[min - 1] === char) !== (password[max - 1] === char)
  }).length
}

console.log('Day 2 Part 1:', part1(lines))
console.log('Day 2 Part 2:', part2(lines))
