import express from 'express';
import dotenv from 'dotenv';

dotenv.config(); //Carrega var de ambiente

const app = express(); //Inicia a aplicação express

const PORT = 3000;

app.use(express.json());

app.set('json spaces', 4); //Formata o JSON com 4 espaços

app.get('/', (req, res) => {
    res.send("Hello World ;)");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})

