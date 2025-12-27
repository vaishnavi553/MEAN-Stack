const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            requrired: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
    },
    {
        timeStamps: true,
    }
);

module.exports = mongoose.model("User", userSchema);