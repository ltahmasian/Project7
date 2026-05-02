// Day 7: Handy Haversacks
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map - for storing bag rules
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce

const fs = require('fs')
const input = fs.readFileSync('inputs/day07.txt', 'utf8').trim().split('\n')

const rules = new Map()
input.forEach(line => {
  const [bagColor, rest] = line.split(' bags contain ')
  if (rest === 'no other bags.') {
    rules.set(bagColor, [])
  } else {
    const contents = rest.match(/(\d+) (\w+ \w+) bag/g).map(m => {
      const [, count, color] = m.match(/(\d+) (\w+ \w+)/)
      return { count: +count, color }
    })
    rules.set(bagColor, contents)
  }
})

// Part 1: how many bag colors can eventually contain shiny gold?
// memoize results to avoid re-checking the same bag color multiple times
const memo = new Map()
function canContainGold(color) {
  if (memo.has(color)) return memo.get(color)
  const result = (rules.get(color) || []).some(({ color: c }) =>
    c === 'shiny gold' || canContainGold(c)
  )
  memo.set(color, result)
  return result
}

console.log('Day 7 Part 1:', [...rules.keys()].filter(canContainGold).length)

// Part 2: how many individual bags are inside one shiny gold bag?
// each contained bag contributes its count plus all bags nested inside it
function countBagsInside(color) {
  return (rules.get(color) || []).reduce((sum, { count, color: c }) => {
    return sum + count + count * countBagsInside(c)
  }, 0)
}

console.log('Day 7 Part 2:', countBagsInside('shiny gold'))
