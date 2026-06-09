// Load Chance
var Chance = require('chance');

// Instantiate Chance so it can be used
var chance = new Chance();


class MyText {
    constructor() {}

    static comment = (n) => chance.sentence({ words: n });    

}

export default MyText;
