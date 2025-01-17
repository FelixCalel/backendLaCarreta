export class CustomError extends Error {

    constructor(
      public readonly statusCode: number,
      public readonly message: string,
    ){
      super(message);
    }
  
    static badRequest(message: string) {
      //console.log(message)
      throw new CustomError(400, message);
    }
  
    static unauthorized(message: string) {
      return new CustomError(401, message);
    }
  
    static forbidden(message: string) {
      return new CustomError(403, message);
    }
  
    static notFound(message: string) {
      return new CustomError(404, message);
    }

    static conflict(message: string): CustomError {
      return new CustomError( 409, message); // 409 es el código HTTP para "Conflicto"
    }
  
    static internalServer(message: string) {
      return new CustomError(500, message);
    }
  
  
  }