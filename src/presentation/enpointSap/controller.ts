

import { Request, Response } from 'express';
import { SapFunctions } from '../services/sapFunctions.services';
import { consultaClientesAsync } from '../../config/soapCliente.adapter';
import { envs } from '../../config/envs';
import axios, { AxiosRequestConfig } from "axios";
import { cargarEmpresas } from '../../data/catalogo_empresas.datos';

export class SapController {
    constructor(
        private readonly clientes = new SapFunctions(),
    ) {}

    public listarCatalogoWS = async (req: Request, res: Response) => {
        try {
            const data = await this.clientes.listarCatalogoSap()
            res.json(data);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    public consultarClientes = async (req: Request, res: Response) => {
        const dbsap = req.body.dbsap;
        const ipsap = req.body.ipsap;
        try {
            const data = await this.clientes.listarClientes({ "dbsap": dbsap, "ipsap": ipsap });
            res.json(data);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    public crearSocioNegocio = async (req: Request, res: Response) => {
        res.json('Crear socio de negocios SAP');
    }

    public actualizarSocioNegocio = async (req: Request, res: Response) => {
        res.json('consulta de clientes SAP');
    }

    public listarSocioNegocio = async (req: Request, res: Response) => {
        res.json('consulta de clientes SAP');
    }

    public sociosFecha = async (req: Request, res: Response) => {
        const fechaIni = req.body.fechaIni;
        const fechaFin = req.body.fechaFin;
        const empresas = await cargarEmpresas('catalogo_empresas');
        let contador = 0;
        let errorMessage = null;
    
        console.log("empresas", empresas);
    
        try {
            for (const empresa of empresas) { 
                const data = await this.clientes.sociosNegociosSp({ "dbsap": empresa.dbsap, "ipsap": empresa.ipsap, "fechaIni": fechaIni, "fechaFin": fechaFin });
                console.log("datos generales", data);
    
                if (data) {
                    for (let i = 0; i < data.length; i++) {
                        const token = await obtenerToken();
                        console.log("data-----<:", data[i]);
    
                        if (data[i] != undefined) {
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
                                    "type": empresa.odata,
                                },
                                "Title": data[i]['CardCode'],
                                "CardName": data[i]['CardName'],
                                "CardFName": data[i]['CardName'],
                                "GroupCode": parseInt(data[i]['GroupCode']),
                                "LicTradNum": data[i]['LicTradNum'],
                                "U_Nit": data[i]['U_Nit'],
                                "validFor": data[i]['ValidFor'],
                                "frozenFor": data[i]['FrozenFor']
                            };
    
                            try {
                                // Realizar la solicitud HTTP utilizando axios
                                const response = await axios.post(`https://popoyan.sharepoint.com/sites/Proyectos/_api/web/lists/getbytitle('${empresa.nombre_lista}')/items`, datos, config);
                                console.log('Respuesta del servidor:', response.data);
                                contador++;
                            } catch (err) {
                                console.error('Error al realizar la solicitud HTTP:', err);
                                errorMessage = err;
                            }
                        }
                    }
                } else {
                    console.log("No hay resultados para la empresa:", empresa.dbsap);
                }
            }
    
            if (errorMessage) {
                res.status(500).json({ error: 'Error al realizar algunas solicitudes', detalle: errorMessage });
            } else {
                res.json({ "total": contador });
            }
        } catch (error) {
            console.error('Error al realizar la solicitud:', error);
            res.status(500).send(error);
        }
    }
}    

async function obtenerToken(): Promise<string | null> {
    try {
        const clientId = envs.CLIENT_ID_SP;
        const clientSecret = envs.CLIENT_SECRET_SP;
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
