import 'dotenv/config';
import app from './index.js';

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`HotelHub API running on http://localhost:${port}`);
});
