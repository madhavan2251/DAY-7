import React, { useState } from 'react'


export default function App() {
const [good, setGood] = useState(0)
const [average, setAverage] = useState(0)
const [bad, setBad] = useState(0)


const total = good + average + bad
const percent = (n) => (total === 0 ? '0%' : `${Math.round((n / total) * 100)}%`)


return (
<div className="container">
<header className="header">
<h1>✨ Feedback Collector ✨</h1>
<p>Collect quick feedback: click a button below</p>
</header>


<section className="buttons">
<button className="btn good" onClick={() => setGood((g) => g + 1)}>
👍 Good
</button>
<button className="btn average" onClick={() => setAverage((a) => a + 1)}>
🤝 Average
</button>
<button className="btn bad" onClick={() => setBad((b) => b + 1)}>
👎 Bad
</button>
</section>


<section className="results">
<h2>📊 Results</h2>
<div className="result-row">
<span>Good:</span>
<span>{good} ({percent(good)})</span>
</div>
<div className="result-row">
<span>Average:</span>
<span>{average} ({percent(average)})</span>
</div>
<div className="result-row">
<span>Bad:</span>
<span>{bad} ({percent(bad)})</span>
</div>
<div className="result-row total">
<strong>Total:</strong>
<strong>{total}</strong>
</div>
</section>


<section className="controls">
<button className="btn reset" onClick={() => { setGood(0); setAverage(0); setBad(0); }}>
🔄 Reset
</button>
</section>


<footer className="footer">
<small>Built with React — state updates on button clicks (useState)</small>
</footer>
</div>
)
}