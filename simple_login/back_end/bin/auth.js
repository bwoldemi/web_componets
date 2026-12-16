
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");

const User = require("../models/user");

module.exports = function (passport) {

    passport.use(
        new LocalStrategy(
            {
                usernameField: "username",
                passwordField: "password"
            },
            async (username, password, done) => {
                try {
                    const user = await User.findByUsername(username);

                    if (!user) {
                        return done(null, false, {
                            message: "Invalid username or password"
                        });
                    }

                    const validPassword = await bcrypt.compare(
                        password,
                        user.password
                    );

                    if (!validPassword) {
                        return done(null, false, {
                            message: "Invalid username or password"
                        });
                    }

                    return done(null, user);

                } catch (error) {
                    return done(error);
                }
            }
        )
    );

    // Store only the user ID in the session
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    // Retrieve the user from the database
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user || false);
        } catch (error) {
            done(error);
        }
    });
};
