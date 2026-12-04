const bcrypt = require("bcrypt");

function hashear(val) {
    const sal = bcrypt.genSaltSync(14);

    const hash = bcrypt.hashSync(val, sal);

    return hash;
}

function validar(val, hash) {
    return bcrypt.compareSync(val, hash);
}

module.exports = { hashear, validar };