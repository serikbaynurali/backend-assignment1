const express = require('express');
const path = require('path');
const app = express();
const PORT = 1000;


app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));


function renderPage(resultHtml = '', errorHtml = '') {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>BMI Calculator</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container">
        <h1>BMI Calculator</h1>
        <p class="subtitle">Enter your weight and height to calculate your Body Mass Index</p>
        
        ${errorHtml}

        <form action="/calculate-bmi" method="POST" id="bmiForm">
          <div class="form-group">
            <label for="weight">Weight (kg):</label>
            <input type="number" step="any" id="weight" name="weight" placeholder="e.g. 70" required>
          </div>
          <div class="form-group">
            <label for="height">Height (m):</label>
            <input type="number" step="any" id="height" name="height" placeholder="e.g. 1.75" required>
          </div>
          <button type="submit">Calculate BMI</button>
        </form>

        ${resultHtml}
      </div>

      
      <script>
        document.getElementById('bmiForm').addEventListener('submit', function(e) {
          const weight = parseFloat(document.getElementById('weight').value);
          const height = parseFloat(document.getElementById('height').value);
          if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            e.preventDefault();
            alert('Please enter valid positive numbers for both weight and height!');
          }
        });
      </script>
    </body>
    </html>
  `;
}


app.get('/', (req, res) => {
  res.send(renderPage());
});

// POST /calculate-bmi - BMI есептеу және нәтижені қайтару
app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  // Server-side validation (Сервер жағындағы тексеру)
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    const errorHtml = `<div class="alert error">Invalid input! Weight and height must be positive numbers greater than 0.</div>`;
    return res.status(400).send(renderPage('', errorHtml));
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

  const resultHtml = `
    <div class="result-box ${colorClass}">
      <h2>Your BMI: ${roundedBmi}</h2>
      <p>Category: <strong>${category}</strong></p>
    </div>
  `;

  res.send(renderPage(resultHtml));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});