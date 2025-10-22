const express = require('express');
import { usercontroller } from './controller.js';
import axios from 'axios';
const app = express();
const port= process.env || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
}); 

app.get('/user/:username', (req, res) => {
  const username=req.params.username;
  res.send(`hello ${username}`);
});

app.get ('/user/:username', usercontroller);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.get("/", (req, res) => {
  axios.get("f"))