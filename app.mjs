import express from 'express';

//crea una instancia de express
const app = express();

//configurar el puerto en el que el servidor escuchará
const port = 3000;

//ruta basica
app.get('/',(req,res)=>{
    res.send('hola,mundo')
})

//ruta GET con parametro de ruta
//solicitud: http://localhost:3000/user/123
app.get('/user/:id', (req, res)=>{
    const userId= req.params.id;
    console.log(`id del usuario recibido ${userId}`)
    res.send(`perfil del usuario con Id:${userId}`)
})

//ruta GET con parametro de consulta
//solicitud: http://localhost:3000/profile?edad=30
app.get('/profile',(req, res)=>{
    const edad = req.query.edad;
    console.log(`edad recibida: ${edad}`);
    res.send(`edad del perfil : edad${edad}`);
})



//inicio del servidor
app.listen(port,()=>{
    console.log(`servidor corriendo en http://localhost:${port}`)

})