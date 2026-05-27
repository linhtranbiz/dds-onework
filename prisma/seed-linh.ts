import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const EMAIL = 'linh.tran@duongdong.com.vn';
const PASSWORD = 'DDS2026!';
const FULL_NAME = 'Linh Tran';

(async () => {
  const itDept = await prisma.department.findUnique({ where: { code: 'MANAGEMENT' } });
  const hash = await bcrypt.hash(PASSWORD, 10);
  const user = await prisma.user.upsert({
    where: { email: EMAIL },
    update: {
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      passwordHash: hash,
      fullName: FULL_NAME,
      departmentId: itDept?.id,
      position: 'Owner / Super Admin',
      preferredLang: 'vi',
      failedLogins: 0,
      lockedUntil: null,
    },
    create: {
      email: EMAIL,
      employeeId: 'DDS0000',
      passwordHash: hash,
      fullName: FULL_NAME,
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      departmentId: itDept?.id,
      position: 'Owner / Super Admin',
      preferredLang: 'vi',
    },
  });
  console.log('✅ Upserted SUPER_ADMIN:', user.email, 'id=', user.id);
})()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
