// hashPassword.js

import bcrypt from 'bcrypt'

const hash = await bcrypt.hash('Saatana1!', 10)

console.log(hash)
