
export class  PaginationDto {
    
    private constructor(
        public readonly page : number,
        public readonly limit : number,   
        public  total: number| any,
        public  next: string | null,
        public  prev: string | null,
        public readonly data: any[],
        public readonly namePart?: string | string[],
    ){}

    static paginationPage(
        page: number = 1,
        limit: number = 10,
        total: number | any,
        data: any[],
        baseUrl: string | string[],
        namePart: string,
      ):  [string?, PaginationDto?] {
    

    if (isNaN(page) || isNaN(limit) || page <= 0 || limit <= 0) {
        throw new Error('Invalid pagination parameters');
      }

        // console.log(total + ' es este total' + typeof total)
        let next = `${baseUrl}?page=${page + 1}&limit=${limit}&search=${namePart}`;
        let prev = page - 1 > 0 ? `${baseUrl}?page=${page - 1}&limit=${limit}&search=${namePart}` : null;


        return  [undefined, new PaginationDto(page, limit, total, next, prev, data, namePart)]

    }
}