const app = require('./app');
const connectDB = require('./config/db');
const { env } = require('./config');

connectDB();

const PORT = env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
