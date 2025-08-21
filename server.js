import "dotenv/config";
import app from "./src/app.js";


const PORT = 3000


app.listen(PORT, ()=>{
    console.log(`servidor escutando na porta: ${PORT}!`);
    
}) /* app.liste() será impresso no console antes de conexao.once() pelo fato da mesma ser assincrona */