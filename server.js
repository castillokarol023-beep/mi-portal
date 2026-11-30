const express = require("express");
const app = express();
app.use(express.static("."));
app.use(express.json());

app.post("/api/login",(req,res) =>{
const { usuario, clave} = req.body;
if (usuario === "karol" && clave ==="1234"){
    res.json({ ok: true, mensaje: "Bienvenido al portal"})
} else{
    res.json({ok:false, mensaje:"usuario o clave incorrectos"});
}
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("portal en el puerto " + PORT);
});