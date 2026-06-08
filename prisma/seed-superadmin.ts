import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const EMAIL = 'superadmin@ddsgroup.cloud';
const EMPLOYEE_ID = 'superadmin';
const PASSWORD = 'Admin2027!';
const FULL_NAME = 'Super Admin';

(async () => {
  const itDept = await prisma.department.findUnique({ where: { code: 'IT' } });
  const hash = await bcrypt.hash(PASSWORD, 10);
  
  const user = await prisma.user.upsert({
    where: { email: EMAIL },
    update: {
      employeeId: EMPLOYEE_ID,
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      passwordHash: hash,
      fullName: FULL_NAME,
      departmentId: itDept?.id,
      position: 'Super Admin',
      preferredLang: 'vi',
      failedLogins: 0,
      lockedUntil: null,
    },
    create: {
      email: EMAIL,
      employeeId: EMPLOYEE_ID,
      passwordHash: hash,
      fullName: FULL_NAME,
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      departmentId: itDept?.id,
      position: 'Super Admin',
      preferredLang: 'vi',
    },
  });
  console.log('✅ Upserted SUPER_ADMIN:', user.email, 'id=', user.id);
})()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
