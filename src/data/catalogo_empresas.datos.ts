import { promises as fsPromises } from 'fs';
import path from 'path';

interface Empresa {
  empresa: string;
  nombre_lista: string;
  ipsap: string;
  dbsap: string;
  odata: string;
}

export async function cargarEmpresas(filename: string): Promise<Empresa[]> {
  try {
    const baseDir = path.resolve(__dirname, '..');

    const data = await fsPromises.readFile(`${baseDir}/data/${filename}.json`, 'utf8');
    return JSON.parse(data) as Empresa[];
  } catch (error) {
    console.error('Error al leer el archivo:', error);
    return [];
  }
}

async function main() {
  const empresas = await cargarEmpresas('cuentas');
  console.log(empresas);
}
