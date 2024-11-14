
export class UpdateUserEmailDto { 

    private constructor(
        public readonly  id:     string,
        public readonly  email:    string,
        public readonly  updatedAt:Date,
    ){}

    static update( props: {[key: string]: any}): [string?, UpdateUserEmailDto?] {

        const { id, email, updateAt } = props
        
        let newUpdate = updateAt;

        if( !id ) return ['client Id is required']
        if( !email ) return ['email is required']

        if ( updateAt ) {
            newUpdate = new Date( updateAt )
            if ( newUpdate.toString() === 'Invalid Date' ) {
              return ['CompletedAt must be a valid date']
            }
          }

        return [undefined, new UpdateUserEmailDto( id, email, updateAt )]
    }

}