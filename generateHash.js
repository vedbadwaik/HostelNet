import bcrypt from 'bcrypt';

const plainPassword = 'mynewpassword123'; // Set your desired password here

async function generateHash() {
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
    console.log('Generated bcrypt hash:', hashedPassword);
  } catch (error) {
    console.error('Error generating hash:', error);
  }
}

generateHash();
