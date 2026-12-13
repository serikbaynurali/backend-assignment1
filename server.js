const express = require('express');
const path = require('path');
const app = express();
const PORT = 7000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'bmi.html'));
});


app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).json({
      error: 'Invalid input! Weight and height must be positive numbers greater than 0.'
    });
  }

  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(2);

  let category = '';
  let colorClass = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    colorClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    colorClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    colorClass = 'overweight';
  } else {
    category = 'Obese';
    colorClass = 'obese';
  }

  res.json({
    bmi: roundedBmi,
    category: category,
    colorClass: colorClass
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});