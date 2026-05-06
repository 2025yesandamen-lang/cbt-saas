const express = require('express')
const sqlite3 = require('sqlite3').verbose()
const fetch = require('node-fetch')

const app = express()
app.use(express.json())
app.use(express.static('public'))

const db = new sqlite3.Database('./db.sqlite')

db.run('CREATE TABLE IF NOT EXISTS questions (id TEXT, exam_id TEXT, question TEXT, options TEXT, correct_answer TEXT)')
db.run('CREATE TABLE IF NOT EXISTS attempts (exam_id TEXT, student_id TEXT, score INT)')

app.get('/exam/:id', (req, res) => {
  db.all('SELECT * FROM questions WHERE exam_id = ?', [req.params.id], (e, r) => res.json(r))
})

app.post('/submit', (req, res) => {
  const { answers, exam_id, student_id } = req.body
  db.all('SELECT * FROM questions WHERE exam_id = ?', [exam_id], (e, q) => {
    let score = 0
    q.forEach(x => { if (answers[x.id] === x.correct_answer) score++ })
    db.run('INSERT INTO attempts VALUES (?, ?, ?)', [exam_id, student_id, score])
    res.json({ score })
  })
})

app.listen(3000, () => console.log('CBT Local running on http://localhost:3000'))
app.get('/seed', (req, res) => {
  db.run(
    `INSERT INTO questions VALUES (?, ?, ?, ?, ?)`,
    [
      '1',
      'math101',
      'What is 2 + 2?',
      JSON.stringify(["2","3","4","5"]),
      '4'
    ]
  )

  res.send('Seed data inserted')
})