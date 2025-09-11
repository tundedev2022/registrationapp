
// const User = require("../model/User")
// const bcrypt = require("bcrypt");

// const handleNewUser = async (req, res) => {
//     const { user, pwd, email } = req.body;
//     if (!user || !pwd || !email) return res.status(400).json({ "message": 'Username,password and email are required.' });

//     console.log({ user, pwd, email });
//     //check for duplicate username and email in the db
//     // const duplicate = usersDB.users.find(person => person.username === user); 
//     const duplicate = await User.findOne({ username: user, email: email  }).exec();
//     console.log({duplicate})
//     if (duplicate) return res.sendStatus(409);//conflict
//     try {
//         //encrypt the password
//         const hashedpwd = await bcrypt.hash(pwd, 10);
//         //create and store the new user
//         const result = await User.create({
//             'username': user,
//             'password': hashedpwd,
//             'email': email


//         });
//         console.log({ result });





//         //     console.log(usersDB.users);
//         res.status(201).json({ "success": `New user ${user} created!` })

//     } catch (err) {
//         res.status(500).json({ "message": err.message });

//     }
// }
// module.exports = { handleNewUser };

const User = require("../model/User");
const bcrypt = require("bcrypt");

const handleNewUser = async (req, res) => {
  const { user, email, password } = req.body;

  // Validate input
  if (!user || !email || !password) {
    return res.status(400).json({ message: 'Username, password, and email are required.' });
  }

  try {
    // Check for duplicates by username OR email
    const duplicate = await User.findOne({
      $or: [
        { username: user },
        { email: email }
      ]
    }).exec();

    if (duplicate) {
      return res.status(409).json({ message: 'Username or email already exists.' });
    }

    // Hash password
    const hashedPwd = await bcrypt.hash(password, 10);

    // Create and store new user
    const result = await User.create({
      username: user,
      password: hashedPwd,
      email: email
    });

    console.log("User created:", result);
    res.status(201).json({ success: `New user ${user} && ${email} created!` });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { handleNewUser };

