const express = require('express');
const routes = require('./routes');
const db = require('./config/db');
const Role = require('./models/Roles');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));

app.use('/api', routes);

db.authenticate()
  .then(async() => {
    console.log('Database connected...')
    db.sync({ alter: false });

    const exists = await Role.findOne({ where: { name: "Admin" } });
    if (!exists) {
      await Role.bulkCreate([
        { name: "Admin" },
        { name: "Veterinario" },
        { name: "Recepcionista" }
      ]);
    }
  })
  .catch(err => console.log('Error: ' + err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

