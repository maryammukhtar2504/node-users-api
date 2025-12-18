const express = require("express")
const app = express()
const sequelize = require('./config/database');

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use('/api/users', require('./routes/api/users'))

sequelize.sync()
  .then(() => console.log('Tables synced'))
  .catch(err => console.error(err));

app.listen(3000, () => {
    console.log("Server started on port 3000")
})