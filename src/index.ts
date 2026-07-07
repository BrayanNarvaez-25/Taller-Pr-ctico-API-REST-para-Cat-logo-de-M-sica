import express from "express";
import albumesRouter from '../src/routes/albumes.js'
import cancionesRouter from '../src/routes/canciones.js'

const app = express();
const PORT = 3001;

app.use(express.json());

app.use("/albumes", albumesRouter);
app.use("/canciones", cancionesRouter);

app.listen(PORT, ()=>{
    console.log("Servidor corriendo en el puerto: ",PORT);
});