const mongoose = require("mongoose");

const ownerSchema = mongoose.Schema({
    fullname: {
        type: string,
        minlength: 2,
        trim: true,
    },

    email: String,
    password: String,
    products: {
        type: Array,
        defaults: [],
    },
    pictures: String,
    gstin: String,

});


module.exports = mongoose.model("owner", ownerSchema);