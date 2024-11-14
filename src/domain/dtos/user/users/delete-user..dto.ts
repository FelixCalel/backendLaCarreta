

export class DeleteUserDto {

    private constructor(
        public readonly id: number,
        public readonly isActive: boolean,
        public readonly updateAt: Date,
    ){}

    static delete( props: {[key: string]: any }): [ string?, DeleteUserDto? ]{

        const { id, isActive, updateAt } = props

        let newUpdate = updateAt;
        let newActive = isActive;

        if( !id ) return ['id is required']

        if( isActive ){
            newActive = false
        }

        if ( updateAt ) {
            newUpdate = new Date( updateAt )
            if ( newUpdate.toString() === 'Invalid Date' ) {
              return ['CompletedAt must be a valid date']
            }
          }

        return [ undefined, new DeleteUserDto( id, newActive, newUpdate)]
    }

}