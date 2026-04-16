import bcrypt from 'bcrypt';

const newPassword = 'warden@12345';
const saltRounds = 10;

async function generateHash() {
  try {
    const hash = await bcrypt.hash(newPassword, saltRounds);
    console.log('Hashed password:', hash);
  } catch (err) {
    console.error('Error hashing password:', err);
  }
}

generateHash();
