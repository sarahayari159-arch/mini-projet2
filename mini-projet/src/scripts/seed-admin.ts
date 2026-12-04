import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity.js';
import { RolesEnum } from '../common/enums/role.enum.js';
import 'dotenv/config';

const seedDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'reparation_db',
  entities: [User],
  synchronize: false,
});

async function seedAdmin() {
  await seedDataSource.initialize();

  try {
    const userRepository = seedDataSource.getRepository(User);

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required');
    }

    const existingAdmin = await userRepository.findOne({
      where: { email },
    });

    if (existingAdmin) {
      console.log('An account with this email already exists.');
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = userRepository.create({
      username: 'admin',
      email,
      password: hashedPassword,
      role: RolesEnum.ADMIN,
    });

    await userRepository.save(admin);

    console.log('Admin account created successfully!');
  } finally {
    await seedDataSource.destroy();
  }
}

seedAdmin().catch((error) => {
  console.error('Admin seeding failed:', error);
  process.exitCode = 1;
});