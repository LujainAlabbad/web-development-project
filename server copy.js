const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// الاتصال بـ MongoDB
mongoose.connect('mongodb://localhost:27017/course-feedback', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
  
  .then(() => console.log('تم الاتصال بـ MongoDB'))
  .catch(err => console.error('فشل الاتصال بـ MongoDB:', err));

// Route تجريبي
app.get('/', (req, res) => {
  res.send('السيرفر شغال!');
});

// تشغيل السيرفر
const PORT = 3001;
app.listen(PORT, () => console.log(`السيرفر يشتغل على http://localhost:${PORT}`));
