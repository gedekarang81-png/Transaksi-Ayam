const IModel = require("../interfaces/IModel");

class Model extends IModel{

constructor(table){

super();
this.table = table;

}

getTable(){

return this.table;

}

}

module.exports = Model;