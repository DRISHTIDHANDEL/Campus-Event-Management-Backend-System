const mysql = require('mysql2');
const app = express();

app.use(express.json());

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',     
  password: 'Dr@010105'     
});

connection.connect(err => {
  if (err) throw err;
  console.log("Connected to MySQL server.");
  connection.query(`CREATE DATABASE IF NOT EXISTS campus_events`, (err) => {
    if (err) throw err;
    console.log("Database 'campus_events' ready.");

    connection.changeUser({database: 'campus_events'}, (err) => {
      if (err) throw err;

      const createEvents = `
        CREATE TABLE IF NOT EXISTS events (
          event_id INT AUTO_INCREMENT PRIMARY KEY,
          title VARCHAR(100),
          capacity INT
        )`;

      const createRegistrations = `
        CREATE TABLE IF NOT EXISTS registrations (
          reg_id INT AUTO_INCREMENT PRIMARY KEY,
          event_id INT,
          email VARCHAR(100),
          UNIQUE(event_id, email)
        )`;

      connection.query(createEvents, (err) => {
        if (err) throw err;
        console.log("Table 'events' created.");
      });

      connection.query(createRegistrations, (err) => {
        if (err) throw err;
        console.log("Table 'registrations' created.");
        connection.end(); 
      });
    });
  });
});