const sequelize = require('./config/database');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
    process.exit(0);
  } catch (error) {
    console.error('Unable to connect to DB:', error);
    process.exit(1);
  }
})();
