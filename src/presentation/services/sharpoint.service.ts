

import { prisma } from "../../data/postgres";
import { envs } from '../../config/envs';
import axios, { AxiosRequestConfig } from "axios";



export const spInsEmpresas = async (): Promise<string> => {
    let contador = 0;
    const nombre_lista = 'Lista Empresa'

    try {
        const empresas = await prisma.empresa.findMany({
            where: {
                activo : true,
            },
        });
        console.log("Total de empresas a insertar: ",empresas.length)
        console.log("Empresas activas:", empresas)
        for (let i = 0; i < empresas.length; i++) {
            const token = await obtenerToken();
            console.log("data-----<:", empresas[i].nombre);
            

            // Configurar los encabezados de la solicitud
            const config: AxiosRequestConfig = {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json;odata=verbose'
                }
            };

            const datos = {
                "__metadata": {
                    "type": 'SP.Data.Lista_x0020_EmpresaListItem',
                },
             
                "Title": empresas[i].nombre,
                "ID_Sis": empresas[i].id,
                "ACTIVO": empresas[i].activo,
                
            };

            try {
                 // Realizar la solicitud HTTP utilizando axios
            const response = await axios.post("https://popoyan.sharepoint.com/sites/Proveedores-Automatizaciones/_api/web/lists/getbytitle('"+ nombre_lista +"')/items", datos, config);
            console.log('Respuesta del servidor:', response.data);
            contador ++;
            } catch (error) {
                console.log("error: ", error)
                
            }
           
            
        } // fin del for   
         
        

        return ""
    }
    catch(error){
        console.log("Error al buscar empresas activas:",error);
    }
    finally{
        await prisma.$disconnect();
    }
    return ""

}



export const spInsTipoSocio = async (): Promise<string> => {
    let contador = 0;
    const nombre_lista = 'Lista Tipo Proveedores'

    try {
        const tipoSocios = await prisma.tipo_socios.findMany({
            where: {
                activo : true,
            },
        });
        console.log("Total tipo de socios a insertar: ",tipoSocios.length)
        console.log("Empresas activas:", tipoSocios)
        for (let i = 0; i < tipoSocios.length; i++) {
            const token = await obtenerToken();
            console.log("data-----<:", tipoSocios[i].nombres);
            

            // Configurar los encabezados de la solicitud
            const config: AxiosRequestConfig = {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json;odata=verbose'
                }
            };

            const datos = {
                "__metadata": {
                    "type": 'SP.Data.Lista_x0020_Tipo_x0020_ProveedoresListItem',
                },
             
                "Title": tipoSocios[i].nombres,
                "ID_Sys": tipoSocios[i].id,
                
            };

            try {
                 // Realizar la solicitud HTTP utilizando axios
            const response = await axios.post("https://popoyan.sharepoint.com/sites/Proveedores-Automatizaciones/_api/web/lists/getbytitle('"+ nombre_lista +"')/items", datos, config);
            console.log('Respuesta del servidor:', response.data);
            contador ++;
            } catch (error) {
                console.log("error: ", error)
                
            }
           
            
        } // fin del for   
         
        

        return ""
    }
    catch(error){
        console.log("Error al buscar empresas activas:",error);
    }
    finally{
        await prisma.$disconnect();
    }
    return ""

}

export const spInsTipoMoneda = async (): Promise<string> => {
    let contador = 0;
    const nombre_lista = 'Lista Moneda'

    try {
        const tipoMonedas = await prisma.tipo_moneda.findMany({
            where: {
                activo : true,
            },
        });
        console.log("Total tipo de monedas a insertar: ",tipoMonedas.length)
        console.log("Monedas activas:", tipoMonedas)
        for (let i = 0; i < tipoMonedas.length; i++) {
            const token = await obtenerToken();
            console.log("data-----<:", tipoMonedas[i].nombre);
            

            // Configurar los encabezados de la solicitud
            const config: AxiosRequestConfig = {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json;odata=verbose'
                }
            };

            const datos = {
                "__metadata": {
                    "type": 'SP.Data.Lista_x0020_MonedaListItem',
                },
             
                "Title": tipoMonedas[i].nombre,
                             
                
            };

            try {
                 // Realizar la solicitud HTTP utilizando axios
            const response = await axios.post("https://popoyan.sharepoint.com/sites/Proveedores-Automatizaciones/_api/web/lists/getbytitle('"+ nombre_lista +"')/items", datos, config);
            console.log('Respuesta del servidor:', response.data);
            contador ++;
            } catch (error) {
                console.log("error: ", error)
                
            }
           
            
        } // fin del for   
         
        

        return ""
    }
    catch(error){
        console.log("Error al buscar empresas activas:",error);
    }
    finally{
        await prisma.$disconnect();
    }
    return ""

}



export const spInsPais = async (): Promise<string> => {
    let contador = 0;
    const nombre_lista = 'Lista Pais'

    try {
        const paises = await prisma.country.findMany({
            where: {
                activo : true,
            },
        });
        console.log("Total pais a insertar: ",paises.length)
        console.log("Pais activas:", paises)
        for (let i = 0; i < paises.length; i++) {
            const token = await obtenerToken();
            console.log("data-----<:", paises[i].nombre);
            

            // Configurar los encabezados de la solicitud
            const config: AxiosRequestConfig = {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json;odata=verbose'
                }
            };

            const datos = {
                "__metadata": {
                    "type": 'SP.Data.Lista_x0020_PaisListItem',
                },
             
                "Title": paises[i].nombre,
                "ACTIVO": paises[i].activo,
                "IdSys": paises[i].id
                             
                
            };

            try {
                 // Realizar la solicitud HTTP utilizando axios
            const response = await axios.post("https://popoyan.sharepoint.com/sites/Proveedores-Automatizaciones/_api/web/lists/getbytitle('"+ nombre_lista +"')/items", datos, config);
            console.log('Respuesta del servidor:', response.data);
            contador ++;
            } catch (error) {
                console.log("error: ", error)
                
            }
           
            
        } // fin del for   
         
        

        return ""
    }
    catch(error){
        console.log("Error al buscar paises activos:",error);
    }
    finally{
        await prisma.$disconnect();
    }
    return ""

}


export const spInsBancos = async (): Promise<string> => {
    let contador = 0;
    const nombre_lista = 'Lista Banco'

    try {
        const bancos = await prisma.banco.findMany({
            where: {
                activo : true,
            },
        });
        console.log("Total banco a insertar: ",bancos.length)
        console.log("Bancos activas:", bancos)
        for (let i = 0; i < bancos.length; i++) {
            const token = await obtenerToken();
            console.log("data-----<:", bancos[i].nombre);
            

            // Configurar los encabezados de la solicitud
            const config: AxiosRequestConfig = {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json;odata=verbose'
                }
            };

            const datos = {
                "__metadata": {
                    "type": 'SP.Data.Lista_x0020_BancoListItem',
                },
             
                "Title":  bancos[i].nombre,
                "ACTIVO": bancos[i].activo,
                "IdPais": bancos[i].countryId
                             
                
            };

            try {
                 // Realizar la solicitud HTTP utilizando axios
            const response = await axios.post("https://popoyan.sharepoint.com/sites/Proveedores-Automatizaciones/_api/web/lists/getbytitle('"+ nombre_lista +"')/items", datos, config);
            console.log('Respuesta del servidor:', response.data);
            contador ++;
            } catch (error) {
                console.log("error: ", error)
                
            }
           
            
        } // fin del for   
         
        

        return ""
    }
    catch(error){
        console.log("Error al buscar bancos activos:",error);
    }
    finally{
        await prisma.$disconnect();
    }
    return ""

}


export const spInsSocio = async (): Promise<string> => {
    let contador = 0;
    const nombre_lista = 'Lista Proveedores'

    try {
        const socios = await prisma.socioNegocio.findMany({
            where: {
                sync : false,
            },
        });
        console.log("Total Proveedores a insertar: ",socios.length)
        console.log("Proveedores activas:", socios)
        for (let i = 0; i < socios.length; i++) {
            const token = await obtenerToken();
            console.log("data-----<:", socios[i].nombre_alias);
            

            // Configurar los encabezados de la solicitud
            const config: AxiosRequestConfig = {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json;odata=verbose'
                }
            };

            const datos = {
                "__metadata": {
                    "type": 'SP.Data.Lista_x0020_ProveedoresListItem',
                },
             
                "RazonSocial":  socios[i].razon_social,
                "Origen": socios[i].origen,
                "Nit": socios[i].nit,
                "EmpresasId": socios[i].empresa_id,
                "Tipo_proveedorId": socios[i].tipo_socios_id,
                "Fecha":socios[i].created_at,
                "NombredelSolicitante": socios[i].nombre_solicitante,
                // "Pais": socios[i].conf_pais_id,
                "CorreoElectronico": socios[i].correo_electronico,
                "DPI": socios[i].dpi,
                "NombreTransferencia":socios[i].nombre_transferencia,
                "NombreCheque": socios[i].nombre_cheque
                

                             
                
            };

            try {
                 // Realizar la solicitud HTTP utilizando axios
            const response = await axios.post("https://popoyan.sharepoint.com/sites/Proveedores-Automatizaciones/_api/web/lists/getbytitle('"+ nombre_lista +"')/items", datos, config);
            console.log('Respuesta del servidor:', response.data);
            contador ++;
            } catch (error) {
                console.log("error: ", error)
                
            }
           
            
        } // fin del for   
         
        

        return ""
    }
    catch(error){
        console.log("Error al buscar bancos activos:",error);
    }
    finally{
        await prisma.$disconnect();
    }
    return ""

}





async function obtenerToken(): Promise<string | null> {
    try {
        const clientId = envs.CLIENT_ID_SP_PRO;
        const clientSecret = envs.CLIENT_SECRET_SP_PRO;
        const tokenUrl = envs.TOKEN_URL_SP;

        const credentials = `${clientId}:${clientSecret}`;
        const encodedCredentials = Buffer.from(credentials).toString('base64');

        const headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': `Basic ${encodedCredentials}`
        };

        const data = new URLSearchParams();
        data.append('client_id', clientId);
        data.append('client_secret', clientSecret);
        data.append('grant_type', 'client_credentials');
        data.append('resource', '00000003-0000-0ff1-ce00-000000000000/popoyan.sharepoint.com@2e932f25-355e-45b3-bd8b-764aaf3fd625');

        const response = await axios.post(tokenUrl, data, { headers });
        return response.data.access_token;
    } catch (error) {
        console.error('Error al obtener el token:', error);
        return null;
    }
}