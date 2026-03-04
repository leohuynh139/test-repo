const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req,res) => {res.send('chao mung ban den voi web server dau tien');});

app.listen(port,() => {console.log(`server dang chay taij http://localhost:${port}`)});
