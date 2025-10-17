const express = require('express');
const app = express();
app.get('/health', (_, res) => res.status(200).send('OK'));
app.get('/', (_, res) => res.send('Hello CI/CD'));
app.listen(3000, () => console.log('Server running on 3000'));
