
const TABLA = 'auth';
const bycrypt = require('bcrypt');
const auth = require('../../auth');


module.exports = function (dbinyectada) {

    let db = dbinyectada;

    if(!db){
        db = require('../../DB/mysql');
    }


    async function login(usuario, password){
        const data = await db.query(TABLA, {usuario: usuario});
 
        return bycrypt.compare(password, data.password)
            .then(resultado =>{
                if(resultado === true){
                    //GENERA UN TOKEN
                    return auth.asignarToken({  ...data})
                }else{
                    throw new Error('Informacion Invalida');
                }
            })
    }

    async function agregar (data){

        const authData = {
            id: data.id,

        }
        if(data.usuario){
            authData.usuario = data.usuario;
        }
        if(data.password){
            authData.password = await bycrypt.hash(data.password.toString(), 5);
        }
        return db.agregar(TABLA, authData);
    }

    return{
        agregar,
        login

    }
}