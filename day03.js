// Day 3: Toboggan Trajectory
// https://nodejs.org/api/fs.html - fs module docs
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder - modulo for grid wrapping
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce

const fs = require('fs')
const grid = fs.readFileSync('inputs/day03.txt', 'utf8').trim().split('\n')
const width = grid[0].length

// grid repeats horizontally so we use modulo to wrap the column position
function countTrees(right, down) {
  let col = 0, trees = 0
  for (let row = 0; row < grid.length; row += down) {
    if (grid[row][col % width] === '#') trees++
    col += right
  }
  return trees
}

console.log('Day 3 Part 1:', countTrees(3, 1))

const slopes = [[1,1],[3,1],[5,1],[7,1],[1,2]]
console.log('Day 3 Part 2:', slopes.reduce((prod, [r, d]) => prod * countTrees(r, d), 1))
