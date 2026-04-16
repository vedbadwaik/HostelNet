import bcrypt from 'bcrypt';

const password = 'password123';
const hash = '$2b$10$7L0zC55yizfC.LOoqhonXuOQ.prDBZ6lLT6C4.9T1VpMbW1u8sDXa';

bcrypt.compare(password, hash).then(result => {
  console.log('Is password valid for hash?', result);
}).catch(console.error);
