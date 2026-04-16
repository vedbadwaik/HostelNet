import bcrypt from 'bcrypt';

const hash = '$2b$10$pk483VxGUHfctQqnIwtFresdyIfjdaK/.ig325tkCWE8I93jEZBbK';
const password = 'password123';

bcrypt.compare(password, hash)
  .then(result => console.log('Match:', result))
  .catch(console.error);
