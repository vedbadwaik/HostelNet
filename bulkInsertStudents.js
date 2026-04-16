import dotenv from 'dotenv';
dotenv.config();

import { sequelize, Student } from './src/Models/index.js';
import bcrypt from 'bcryptjs';

const studentsData = [
  { name: "Alice Johnson", email: "alice.johnson@example.com", password: "alice123", attendance: 95, dues: 0 },
  { name: "Bob Smith", email: "bob.smith@example.com", password: "bob123", attendance: 90, dues: 50 },
  { name: "Charlie Brown", email: "charlie.brown@example.com", password: "charlie123", attendance: 98, dues: 0 },
  { name: "Diana Prince", email: "diana.prince@example.com", password: "diana123", attendance: 85, dues: 20 },
  { name: "Evan Davis", email: "evan.davis@example.com", password: "evan123", attendance: 92, dues: 0 },
  { name: "Fiona Williams", email: "fiona.williams@example.com", password: "fiona123", attendance: 88, dues: 30 },
  { name: "George Thomas", email: "george.thomas@example.com", password: "george123", attendance: 97, dues: 0 },
  { name: "Hannah Lee", email: "hannah.lee@example.com", password: "hannah123", attendance: 91, dues: 10 },
  { name: "Ian Scott", email: "ian.scott@example.com", password: "ian123", attendance: 86, dues: 0 },
  { name: "Jessica Lewis", email: "jessica.lewis@example.com", password: "jessica123", attendance: 94, dues: 5 },
  { name: "Kevin Harris", email: "kevin.harris@example.com", password: "kevin123", attendance: 89, dues: 0 },
  { name: "Laura Martin", email: "laura.martin@example.com", password: "laura123", attendance: 93, dues: 15 },
  { name: "Michael Robinson", email: "michael.robinson@example.com", password: "michael123", attendance: 87, dues: 0 },
  { name: "Natalie Clark", email: "natalie.clark@example.com", password: "natalie123", attendance: 90, dues: 0 },
  { name: "Oliver Walker", email: "oliver.walker@example.com", password: "oliver123", attendance: 84, dues: 25 },
  { name: "Paula King", email: "paula.king@example.com", password: "paula123", attendance: 92, dues: 0 },
  { name: "Quentin Wright", email: "quentin.wright@example.com", password: "quentin123", attendance: 89, dues: 0 },
  { name: "Rachel Hill", email: "rachel.hill@example.com", password: "rachel123", attendance: 95, dues: 0 },
  { name: "Steven Green", email: "steven.green@example.com", password: "steven123", attendance: 91, dues: 0 },
  { name: "Tina Adams", email: "tina.adams@example.com", password: "tina123", attendance: 86, dues: 10 },
  { name: "Umar Nelson", email: "umar.nelson@example.com", password: "umar123", attendance: 93, dues: 0 },
  { name: "Victoria Carter", email: "victoria.carter@example.com", password: "victoria123", attendance: 88, dues: 0 },
  { name: "William Mitchell", email: "william.mitchell@example.com", password: "william123", attendance: 90, dues: 0 },
  { name: "Xavier Perez", email: "xavier.perez@example.com", password: "xavier123", attendance: 85, dues: 0 },
  { name: "Yvonne Stewart", email: "yvonne.stewart@example.com", password: "yvonne123", attendance: 92, dues: 5 },
];

async function bulkInsertStudents() {
  await sequelize.sync();

  // Cascade delete existing students to avoid foreign key issues
  await Student.destroy({ where: {}, cascade: true });

  // Hash the passwords before insert
  for (let student of studentsData) {
    student.password = await bcrypt.hash(student.password, 10);
  }

  // Insert the new students
  await Student.bulkCreate(studentsData);

  console.log('Deleted old students and inserted 25 real students');
}

bulkInsertStudents()
  .then(() => process.exit())
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
