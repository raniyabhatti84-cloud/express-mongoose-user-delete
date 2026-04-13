var express = require('express');
var router = express.Router();
const userModel = require("./users");

router.get('/', function(req, res) {
  res.render("index");
});
router.get('/create', async function(req, res) {
  const createduser = await userModel.create({
    username: "Adeel",
    age: 23,
    name: "adeel"
  })
  res.send(createduser);
});

router.get('/delete', async function(req, res){
const deleteUser = await userModel.findOneAndDelete({
  username: "Adeel",
})
res.send(deleteUser);
})


module.exports = router;
