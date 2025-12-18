const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Dr@010105',
  database: 'campus_events'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL connected');
});


app.get('/test', (req, res) => {
  res.send('API working');
});


app.get('/events', (req, res) => {
  db.query('SELECT * FROM events', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


app.post('/register', (req, res) => {
    console.log(req.body);

  const { event_id, email } = req.body;

  if (!event_id || !email) {
    return res.status(400).send('Missing data');
  }

  db.query(
    'INSERT INTO registrations (event_id, email) VALUES (?, ?)',
    [event_id, email],
    (err) => {
      if (err)
        {
            console.error(err);
            return res.status(400).send('Already registered');
        }
           res.send('Registered successfully');
     }
  );
});


app.listen(3000, () => {
  console.log('API running on http://localhost:3000');
});
