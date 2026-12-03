// hashPassword.js

import bcrypt from 'bcrypt'

const hash = await bcrypt.hash('', 10)

console.log(hash)
