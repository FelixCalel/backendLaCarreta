import { writeFile } from 'fs';
import { envs } from './config/envs';
import { AppRoutes } from './presentation/routes';
import { Server } from './presentation/server';
import * as soap from 'soap';
import { consultaClientesAsync, listaCatalogoSap, listarEmpresas } from './config/soapCliente.adapter';




(async()=> {
  main();
})();


async function main() {

  const server = new Server({
    port: envs.PORT,
    host: envs.HOST,
    public_path: envs.PUBLIC_PATH,
    routes: AppRoutes.routers,
    
  });

  server.start();


  //  const datos = await listarEmpresas();
    //console.log(datos);

//  const datos =  await consultaClientesAsync({"dbsap":"WPruebas_PY", "ipsap":"SAP-TEM"});
//  console.log(datos);

  

}