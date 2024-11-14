

export class FindUserDto {
    
    constructor(
        public id:   string,
    ){}

    static find( props: {[key: string]: any}): [ string?, FindUserDto?]{

        const { id } = props

        if( !id ) return ['id user is a must', undefined]

        return [ undefined, new FindUserDto( id )]
    }
}