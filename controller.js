const express= require('express');

const router= express.Router();

export const usercontroller= (req, res) => {
  const username=req.params.username;
  res.send(`hello ${username}`);
}