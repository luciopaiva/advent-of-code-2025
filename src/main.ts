import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>🎄 Advent of Code 2025 🎄</h1>
    <p>Solutions for <a href="https://adventofcode.com/2025" target="_blank">Advent of Code 2025</a></p>
    <nav>
      <ul>
        <li><a href="#day1">Day 1</a></li>
        <li><a href="#day2">Day 2</a></li>
        <li><a href="#day3">Day 3</a></li>
        <!-- Add more days as you solve them -->
      </ul>
    </nav>
  </div>
`
