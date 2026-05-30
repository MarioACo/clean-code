(() => {

    // arreglo de temperaturas celsius
    const arrayOfNums = [33.6, 12.34];

    //better
    const temperaturesCelsius: number[] = [33.6, 12.34];

    // Dirección ip del servidor
    const ip = '123.123.123.123';

    //better
    const serverIp: string = '123.123.123.123';

    // Listado de usuarios
    const people = [{id: 1, email: 'fernando@google.com'},{ id: 2, email: 'juan@google.com' }, { id: 3, email: 'melissa@google.com' }];

    //better
    const users: { id: number; email: string }[] = [{id: 1, email: 'fernando@google.com'},{ id: 2, email: 'juan@google.com' }, { id: 3, email: 'melissa@google.com' }];
    
    // Listado de emails de los usuarios
    const emails = users.map( user => user.email );

    //better
    const usersEmails: string[] = users.map( user => user.email );

    // Variables booleanas de un video juego
    const jump = false;
    const run = true;
    const noTieneItems = true;
    const loading = false;


    //better
    const canJump: boolean = false;
    const canRun: boolean = true;
    const hasItems: boolean = true;
    const isLoading: boolean = false;

    // Otros ejercicios
    // tiempo inicial
    const start = new Date().getTime();

    //better
    const startTime: number = new Date().getTime();
    //....
    // 3 doritos después
    //...
    // Tiempo al final
    const end = new Date().getTime() - start;
    //better
    const endTime: number = new Date().getTime() - startTime;


    // Funciones
    // Obtiene los libros
    function book() {
        throw new Error('Function not implemented.');
    }

    //better
    function getBooks() {
        throw new Error('Function not implemented.');
    }

    // obtiene libros desde un URL
    function BooksUrl( u: string) {
        throw new Error('Function not implemented.');
    }
    
    //better
    function getBooksByUrl( url: string ) {
        throw new Error('Function not implemented.');
    }
    // obtiene el área de un cuadrado basado en sus lados
    function areaCuadrado( s: number ) {
        throw new Error('Function not implemented.');
    }

    //better
    function getSquareArea( side: number ) {
        throw new Error('Function not implemented.');
    }

    // imprime el trabajo
    function printJobIfJobIsActive() {
        throw new Error('Function not implemented.');
    }

    //better
    function printJob( job: { isActive: boolean; } ) {
        if ( job.isActive ) {
            console.log('Imprimiendo trabajo');
        }
    }
    
    




})();

