import {products} from './whislist.js';
// if U want to use all files import export like above, U should write the code in package.json -->> "type" : "module"  <<-- after "main"

function index() {
    console.log(products)
}

index()