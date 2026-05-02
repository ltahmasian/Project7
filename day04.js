// Day 4: Passport Processing
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes

const fs = require('fs')
const passports = fs.readFileSync('inputs/day04.txt', 'utf8').trim().split('\n\n').map(block => {
  const passport = {}
  block.split(/\s+/).forEach(pair => {
    const [key, val] = pair.split(':')
    passport[key] = val
  })
  return passport
})

const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid']

// Part 1: all required fields must be present (cid is optional)
function part1(passports) {
  return passports.filter(p => required.every(f => p[f])).length
}

// Part 2: fields must be present and pass value validation rules
function part2(passports) {
  return passports.filter(p => {
    if (!required.every(f => p[f])) return false
    if (!/^\d{4}$/.test(p.byr) || +p.byr < 1920 || +p.byr > 2002) return false
    if (!/^\d{4}$/.test(p.iyr) || +p.iyr < 2010 || +p.iyr > 2020) return false
    if (!/^\d{4}$/.test(p.eyr) || +p.eyr < 2020 || +p.eyr > 2030) return false
    const hgt = p.hgt.match(/^(\d+)(cm|in)$/)
    if (!hgt) return false
    if (hgt[2] === 'cm' && (+hgt[1] < 150 || +hgt[1] > 193)) return false
    if (hgt[2] === 'in' && (+hgt[1] < 59 || +hgt[1] > 76)) return false
    if (!/^#[0-9a-f]{6}$/.test(p.hcl)) return false
    if (!['amb','blu','brn','gry','grn','hzl','oth'].includes(p.ecl)) return false
    if (!/^\d{9}$/.test(p.pid)) return false
    return true
  }).length
}

console.log('Day 4 Part 1:', part1(passports))
console.log('Day 4 Part 2:', part2(passports))
