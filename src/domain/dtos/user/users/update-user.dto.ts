

export class UpdateUserDto { 

    private constructor(
        public readonly  id:     string,
        public readonly  roleId:   number,
        public readonly  userName: string,
        public readonly  email:    string,
        public readonly  updatedAt:Date,
        public readonly  img?:     string,
    ){}

    static update( props: {[key: string]: any}): [string?, UpdateUserDto?] {

        const { id, roleId, userName, email, updateAt, img } = props
        
        let newUpdate = updateAt;

        if( !id ) return ['client Id is required']

        if ( updateAt ) {
            newUpdate = new Date( updateAt )
            if ( newUpdate.toString() === 'Invalid Date' ) {
              return ['CompletedAt must be a valid date']
            }
          }

        return [undefined, new UpdateUserDto( id, roleId, userName, email, newUpdate, img )]
    }

}