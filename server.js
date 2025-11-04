const express = require('express');
const data = require('./data');

const app = express();

app.use(express.json());


app.get('/users', (req, res) => {
    res.json({"data": data});
});

app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    const user = data.find(u => u.id == userId);

    if (!user) {
        res.status(404).json({"message": "Error 404"});
    }

    res.json(user);
});


app.put('/user-update/:id', (req, res) => {
    const userIndex = data.findIndex(u => u.id == req.params.id);

    if (userIndex === -1) {
        res.status(404).json({"message": "Error 404 not found!"});
    }

    data[userIndex] = { ...data[userIndex], ...req.body };

    res.json({
        message: "User updated successfully!",
        user: data[userIndex]
    });
})


app.post('/create-user/', (req, res) => {
    const user = req.body;

    data.push(user);

    res.json({"message": 'User is was created!'});
});



app.patch('/toggle-status/:id', (req, res) => {
    const userIndex = data.findIndex(u => u.id == req.params.id );

    if (userIndex === -1) {
        res.status(404).json({'message': 'Error 404'});
    }

    data[userIndex].status = !data[userIndex].status;

    res.json({
        message: "status is chenge",
        user: data[userIndex]
    });
});


app.delete('/delete-user/:id', (req, res) => {
    const userIndex = req.params.id;

    if (userIndex === -1) {
        res.status(404).json({message: 'Error 404'});
    };


    data.slice(userIndex, 1);

    res.json({
        message: 'User is was removed',
        user: data[userIndex]
    });
});



app.listen(3000, () => {
    console.log('Server is runing in localhost:3000');
});