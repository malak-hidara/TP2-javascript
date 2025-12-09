const prenoms=["malak","bahae","fouz"];
function capitalize(str){
    return str[0].toUpperCase()+str.slice(1,str.length);
}
/*const a = function(prenoms, callback) {
    const result = [];
    for (item of prenoms) {
        result.push(callback(item));
    }
    return result;
}

const b = a(prenoms, capitalize);*/
const c=prenoms.map(n=>capitalize(n));
console.log(c);
const afficher=()=>console.log(c);