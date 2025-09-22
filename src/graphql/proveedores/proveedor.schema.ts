
import { gql } from 'apollo-server-express';

// Definimos los tipos, consultas y mutaciones
export const typeDefs = gql`
  # ------------------- TIPOS -------------------
  # Corresponde al modelo 'Proveedor' en Prisma
  type Proveedor {
    id: ID!
    nombre: String!
    creadoEl: String!
    estaActivo: Boolean!
  }

  # ------------------- INPUTS -------------------
  # Usamos un tipo Input para agrupar los argumentos de la actualización
  input ActualizarProveedorInput {
    nombre: String
    estaActivo: Boolean
  }

  # ------------------- QUERIES (Leer datos) -------------------
  type Query {
    """ Obtiene todos los proveedores """
    proveedores: [Proveedor!]!

    """ Obtiene un proveedor por su ID """
    proveedor(id: ID!): Proveedor
  }

  # ------------------- MUTATIONS (Escribir datos) -------------------
  type Mutation {
    """ Crea un nuevo proveedor """
    crearProveedor(nombre: String!): Proveedor!

    """ Actualiza un proveedor existente """
    actualizarProveedor(id: ID!, input: ActualizarProveedorInput!): Proveedor!

    """ Elimina un proveedor por su ID """
    eliminarProveedor(id: ID!): Proveedor

    """ Actualiza el estado de TODOS los proveedores a la vez """
    actualizarTodosProveedores(estaActivo: Boolean!): [Proveedor!]!
  }
`;
