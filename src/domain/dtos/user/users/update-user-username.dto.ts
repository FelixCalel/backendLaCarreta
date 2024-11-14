


export class UpdateUserNameDto { 

    private constructor(
        public readonly  id:     string,
        public readonly  userName: string,
        public readonly  updatedAt:Date,
    ){}

    static update( props: {[key: string]: any}): [string?, UpdateUserNameDto?] {

        const { id, userName, updateAt } = props
        
        let newUpdate = updateAt;

        if( !id ) return ['client Id is required']
        if( !userName ) return ['user name is required']

        if ( updateAt ) {
            newUpdate = new Date( updateAt )
            if ( newUpdate.toString() === 'Invalid Date' ) {
              return ['CompletedAt must be a valid date']
            }
          }

        return [undefined, new UpdateUserNameDto( id, userName, updateAt )]
    }

}