import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DEPARTMENTS = [
  { code: 'FINANCE',             nameVi: 'Tài chính',                 nameEn: 'Finance',                  type: 'OPERATIONAL' },
  { code: 'IMPORT_TRADING',      nameVi: 'Nhập khẩu & Trading',       nameEn: 'Import & Trading',         type: 'OPERATIONAL' },
  { code: 'SALES',               nameVi: 'Kinh doanh',                nameEn: 'Sales',                    type: 'OPERATIONAL' },
  { code: 'WAREHOUSE_LOGISTICS', nameVi: 'Kho vận & Logistics',       nameEn: 'Warehouse & Logistics',    type: 'OPERATIONAL' },
  { code: 'HR_ADMIN',            nameVi: 'Nhân sự & Hành chính',      nameEn: 'HR & Admin',               type: 'SUPPORT' },
  { code: 'IT',                  nameVi: 'IT',                        nameEn: 'IT',                       type: 'SUPPORT' },
  { code: 'MANAGEMENT',          nameVi: 'Quản trị',                  nameEn: 'Management',               type: 'EXECUTIVE' },
  { code: 'BOARD',               nameVi: 'Ban Lãnh đạo',              nameEn: 'Board / Executive',        type: 'EXECUTIVE' },
];

const ROLES = [
  { code: 'PUBLIC',      nameVi: 'Khách',             nameEn: 'Public Visitor',    level: 0 },
  { code: 'EMPLOYEE',    nameVi: 'Nhân viên',         nameEn: 'Employee',          level: 10 },
  { code: 'DEPT_STAFF',  nameVi: 'Nhân viên phòng ban', nameEn: 'Department Staff', level: 20 },
  { code: 'MANAGER',     nameVi: 'Quản lý',           nameEn: 'Manager',           level: 40 },
  { code: 'DIRECTOR',    nameVi: 'Giám đốc / Ban LĐ', nameEn: 'Director / Board',  level: 60 },
  { code: 'IT_ADMIN',    nameVi: 'IT Admin',          nameEn: 'IT Admin',          level: 80 },
  { code: 'SUPER_ADMIN', nameVi: 'Quản trị tối cao',  nameEn: 'Super Admin',       level: 100 },
];

const PERMISSIONS = [
  { code: 'dashboard.view',       group: 'core',         nameVi: 'Xem dashboard',           nameEn: 'View dashboard' },
  { code: 'erp.access',           group: 'core',         nameVi: 'Truy cập Odoo ERP',       nameEn: 'Access Odoo ERP' },
  { code: 'announcement.read',    group: 'announcement', nameVi: 'Đọc thông báo',           nameEn: 'Read announcements' },
  { code: 'announcement.write',   group: 'announcement', nameVi: 'Tạo/sửa thông báo',       nameEn: 'Create/edit announcements' },
  { code: 'announcement.publish', group: 'announcement', nameVi: 'Phát hành thông báo',     nameEn: 'Publish announcements' },
  { code: 'helpdesk.create',      group: 'helpdesk',     nameVi: 'Tạo ticket',              nameEn: 'Create helpdesk tickets' },
  { code: 'helpdesk.manage',      group: 'helpdesk',     nameVi: 'Quản lý ticket',          nameEn: 'Manage helpdesk tickets' },
  { code: 'access_request.create',group: 'access',       nameVi: 'Gửi yêu cầu cấp quyền',   nameEn: 'Submit access request' },
  { code: 'access_request.manage',group: 'access',       nameVi: 'Duyệt yêu cầu cấp quyền', nameEn: 'Manage access requests' },
  { code: 'user.read',            group: 'admin',        nameVi: 'Xem người dùng',          nameEn: 'View users' },
  { code: 'user.write',           group: 'admin',        nameVi: 'Sửa người dùng',          nameEn: 'Manage users' },
  { code: 'role.manage',          group: 'admin',        nameVi: 'Quản lý vai trò',         nameEn: 'Manage roles' },
  { code: 'department.manage',    group: 'admin',        nameVi: 'Quản lý phòng ban',       nameEn: 'Manage departments' },
  { code: 'odoo_module.manage',   group: 'admin',        nameVi: 'Quản lý module Odoo',     nameEn: 'Manage Odoo modules' },
  { code: 'audit.read',           group: 'admin',        nameVi: 'Xem nhật ký audit',       nameEn: 'View audit logs' },
  { code: 'system.settings',      group: 'admin',        nameVi: 'Cài đặt hệ thống',        nameEn: 'System settings' },
  { code: 'management.view',      group: 'management',   nameVi: 'Xem dashboard quản trị',  nameEn: 'View management dashboard' },
];

const ROLE_PERMISSIONS: Record<string, string[]> = {
  EMPLOYEE: ['dashboard.view', 'erp.access', 'announcement.read', 'helpdesk.create', 'access_request.create'],
  DEPT_STAFF: ['dashboard.view', 'erp.access', 'announcement.read', 'helpdesk.create', 'access_request.create'],
  MANAGER: ['dashboard.view', 'erp.access', 'announcement.read', 'announcement.write', 'helpdesk.create', 'helpdesk.manage', 'access_request.create', 'access_request.manage'],
  DIRECTOR: ['dashboard.view', 'erp.access', 'announcement.read', 'announcement.write', 'announcement.publish', 'management.view', 'access_request.manage'],
  IT_ADMIN: ['dashboard.view', 'erp.access', 'announcement.read', 'announcement.write', 'announcement.publish', 'helpdesk.create', 'helpdesk.manage', 'access_request.create', 'access_request.manage', 'user.read', 'user.write', 'role.manage', 'department.manage', 'odoo_module.manage', 'audit.read'],
  SUPER_ADMIN: PERMISSIONS.map((p) => p.code),
};

const ODOO_MODULES = [
  { code: 'accounting', nameVi: 'Kế toán',          nameEn: 'Accounting',         descVi: 'Quản lý hóa đơn, công nợ, ngân hàng, dòng tiền và báo cáo tài chính.', descEn: 'Invoices, AR/AP, bank reconciliation, cashflow, financial reports.',           odooPath: '/odoo/accounting',  required: 'DEPT_STAFF', depts: ['FINANCE'] },
  { code: 'sales',      nameVi: 'Bán hàng',         nameEn: 'Sales',              descVi: 'Đơn hàng, hợp đồng, báo giá, quản lý khách hàng và đại lý.',           descEn: 'Sales orders, contracts, quotations, customer and dealer management.',         odooPath: '/odoo/sales',       required: 'EMPLOYEE',   depts: ['SALES'] },
  { code: 'purchase',   nameVi: 'Mua hàng',         nameEn: 'Purchase',           descVi: 'Yêu cầu mua, đơn mua, hợp đồng nhà cung cấp.',                          descEn: 'Purchase requests, POs, supplier contracts.',                                   odooPath: '/odoo/purchase',    required: 'EMPLOYEE',   depts: ['IMPORT_TRADING','FINANCE'] },
  { code: 'inventory',  nameVi: 'Kho hàng',         nameEn: 'Inventory',          descVi: 'Tồn kho, xuất nhập, kiểm kê, dịch chuyển kho.',                         descEn: 'Stock levels, movements, transfers, cycle counts.',                             odooPath: '/odoo/inventory',   required: 'EMPLOYEE',   depts: ['WAREHOUSE_LOGISTICS'] },
  { code: 'hr',         nameVi: 'Nhân sự',          nameEn: 'HR',                 descVi: 'Hồ sơ nhân viên, chấm công, nghỉ phép, tuyển dụng.',                    descEn: 'Employee records, attendance, leave, recruitment.',                             odooPath: '/odoo/employees',   required: 'EMPLOYEE',   depts: ['HR_ADMIN'] },
  { code: 'documents',  nameVi: 'Tài liệu',         nameEn: 'Documents',          descVi: 'Quản lý tài liệu, lưu trữ và chia sẻ nội bộ.',                          descEn: 'Document management, archive, internal sharing.',                               odooPath: '/odoo/documents',   required: 'EMPLOYEE',   depts: ['HR_ADMIN','MANAGEMENT'] },
  { code: 'project',    nameVi: 'Dự án',            nameEn: 'Project',            descVi: 'Quản lý dự án, công việc, tiến độ và phối hợp nhóm.',                   descEn: 'Project, task, progress and team coordination.',                                odooPath: '/odoo/project',     required: 'EMPLOYEE',   depts: ['MANAGEMENT'] },
  { code: 'approvals',  nameVi: 'Phê duyệt',        nameEn: 'Approvals',          descVi: 'Quy trình phê duyệt nội bộ.',                                           descEn: 'Internal approval workflows.',                                                  odooPath: '/odoo/approvals',   required: 'EMPLOYEE',   depts: ['MANAGEMENT','FINANCE','HR_ADMIN'] },
  { code: 'crm',        nameVi: 'CRM',              nameEn: 'CRM',                descVi: 'Quản lý cơ hội, khách hàng, pipeline kinh doanh.',                      descEn: 'Leads, opportunities, customer pipeline.',                                      odooPath: '/odoo/crm',         required: 'EMPLOYEE',   depts: ['SALES'] },
  { code: 'fleet',      nameVi: 'Đội xe / Logistics', nameEn: 'Fleet / Logistics', descVi: 'Quản lý phương tiện, lịch trình, vận tải.',                            descEn: 'Vehicles, schedules, transportation.',                                          odooPath: '/odoo/fleet',       required: 'EMPLOYEE',   depts: ['WAREHOUSE_LOGISTICS'] },
  { code: 'helpdesk',   nameVi: 'Helpdesk',         nameEn: 'Helpdesk',           descVi: 'Hỗ trợ khách hàng và nội bộ.',                                          descEn: 'Customer and internal support tickets.',                                        odooPath: '/odoo/helpdesk',    required: 'EMPLOYEE',   depts: ['IT'] },
  { code: 'reporting',  nameVi: 'Báo cáo',          nameEn: 'Reporting',          descVi: 'Báo cáo tổng hợp và phân tích đa phòng ban.',                            descEn: 'Cross-department reporting and analytics.',                                     odooPath: '/odoo/reporting',   required: 'MANAGER',    depts: ['MANAGEMENT','FINANCE','BOARD'] },
];

const ODOO_WEB_URL = process.env.ODOO_WEB_URL || 'https://odoo19.ddspetro.com/odoo';

async function main() {
  console.log('Seeding DDS OneWork…');

  // Departments
  for (const d of DEPARTMENTS) {
    await prisma.department.upsert({
      where: { code: d.code },
      update: { nameVi: d.nameVi, nameEn: d.nameEn, type: d.type },
      create: d,
    });
  }

  // Roles
  for (const r of ROLES) {
    await prisma.role.upsert({
      where: { code: r.code },
      update: { nameVi: r.nameVi, nameEn: r.nameEn, level: r.level },
      create: r,
    });
  }

  // Permissions
  for (const p of PERMISSIONS) {
    await prisma.permission.upsert({
      where: { code: p.code },
      update: { nameVi: p.nameVi, nameEn: p.nameEn, group: p.group },
      create: p,
    });
  }

  // Role-permission map
  for (const [roleCode, permCodes] of Object.entries(ROLE_PERMISSIONS)) {
    const role = await prisma.role.findUnique({ where: { code: roleCode } });
    if (!role) continue;
    for (const pCode of permCodes) {
      const perm = await prisma.permission.findUnique({ where: { code: pCode } });
      if (!perm) continue;
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: perm.id } },
        update: {},
        create: { roleId: role.id, permissionId: perm.id },
      });
    }
  }

  // Odoo modules with department links
  for (let i = 0; i < ODOO_MODULES.length; i++) {
    const m = ODOO_MODULES[i];
    const depts = await prisma.department.findMany({ where: { code: { in: m.depts } } });
    await prisma.odooModule.upsert({
      where: { code: m.code },
      update: {
        nameVi: m.nameVi, nameEn: m.nameEn,
        descriptionVi: m.descVi, descriptionEn: m.descEn,
        odooUrl: ODOO_WEB_URL + m.odooPath,
        requiredRole: m.required, sortOrder: i,
        departments: { set: depts.map((d) => ({ id: d.id })) },
      },
      create: {
        code: m.code, nameVi: m.nameVi, nameEn: m.nameEn,
        descriptionVi: m.descVi, descriptionEn: m.descEn,
        odooUrl: ODOO_WEB_URL + m.odooPath,
        requiredRole: m.required, sortOrder: i,
        departments: { connect: depts.map((d) => ({ id: d.id })) },
      },
    });
  }

  // Sample users — one per role
  const password = await bcrypt.hash('DDS@OneWork2025', 10);
  const itDept = await prisma.department.findUnique({ where: { code: 'IT' } });
  const finDept = await prisma.department.findUnique({ where: { code: 'FINANCE' } });
  const salesDept = await prisma.department.findUnique({ where: { code: 'SALES' } });
  const mgmtDept = await prisma.department.findUnique({ where: { code: 'MANAGEMENT' } });
  const hrDept = await prisma.department.findUnique({ where: { code: 'HR_ADMIN' } });

  const users = [
    { email: 'superadmin@ddsgroup.cloud', fullName: 'Super Admin',  role: 'SUPER_ADMIN', employeeId: 'superadmin', departmentId: itDept?.id,    position: 'Super Admin' },
    { email: 'admin@ddspetro.com',     fullName: 'DDS Super Admin',  role: 'SUPER_ADMIN', employeeId: 'DDS0001', departmentId: itDept?.id,    position: 'Super Admin' },
    { email: 'it.admin@ddspetro.com',  fullName: 'IT Admin',         role: 'IT_ADMIN',    employeeId: 'DDS0002', departmentId: itDept?.id,    position: 'IT Manager' },
    { email: 'director@ddspetro.com',  fullName: 'Nguyen Van Director', role: 'DIRECTOR', employeeId: 'DDS0003', departmentId: mgmtDept?.id,  position: 'Executive Director' },
    { email: 'manager@ddspetro.com',   fullName: 'Tran Thi Manager', role: 'MANAGER',     employeeId: 'DDS0004', departmentId: finDept?.id,   position: 'Finance Manager' },
    { email: 'staff@ddspetro.com',     fullName: 'Le Van Staff',     role: 'DEPT_STAFF',  employeeId: 'DDS0005', departmentId: salesDept?.id, position: 'Sales Executive' },
    { email: 'employee@ddspetro.com',  fullName: 'Pham Thi Employee', role: 'EMPLOYEE',   employeeId: 'DDS0006', departmentId: hrDept?.id,    position: 'HR Coordinator' },
  ];

  for (const u of users) {
    const userPasswordHash = u.email === 'superadmin@ddsgroup.cloud'
      ? await bcrypt.hash('Admin2027!', 10)
      : password;
    await prisma.user.upsert({
      where: { email: u.email },
      update: { fullName: u.fullName, role: u.role, departmentId: u.departmentId, position: u.position, employeeId: u.employeeId },
      create: { ...u, passwordHash: userPasswordHash, status: 'ACTIVE', preferredLang: 'vi' },
    });
  }

  // Sample announcements
  const author = await prisma.user.findUnique({ where: { email: 'it.admin@ddspetro.com' } });
  const sampleAnns = [
    {
      titleVi: 'Chào mừng đến với DDS OneWork', titleEn: 'Welcome to DDS OneWork',
      summaryVi: 'Cổng làm việc nội bộ chính thức của DDS Group.', summaryEn: 'The official internal working gateway of DDS Group.',
      contentVi: 'DDS OneWork là cổng truy cập tập trung cho toàn bộ nhân sự DDS Group. Đăng nhập để truy cập Odoo ERP, công cụ phòng ban, thông báo và nhiều tính năng khác.',
      contentEn: 'DDS OneWork is the centralized access gateway for all DDS Group employees. Sign in to access Odoo ERP, department tools, announcements and more.',
      category: 'GENERAL', pinned: true, publishedAt: new Date(),
    },
    {
      titleVi: 'Nhắc nhở an ninh thông tin', titleEn: 'Information Security Reminder',
      summaryVi: 'Không chia sẻ thông tin đăng nhập.', summaryEn: 'Do not share your credentials.',
      contentVi: 'Vui lòng tuân thủ chính sách bảo mật. Không chia sẻ mật khẩu, không sử dụng mật khẩu chung. Báo cáo ngay cho IT nếu nghi ngờ tài khoản bị xâm nhập.',
      contentEn: 'Please follow the security policy. Never share passwords or use shared credentials. Report immediately to IT if you suspect account compromise.',
      category: 'SAFETY', pinned: false, publishedAt: new Date(),
    },
    {
      titleVi: 'Lịch bảo trì hệ thống', titleEn: 'System Maintenance Schedule',
      summaryVi: 'Bảo trì định kỳ chủ nhật hàng tuần.', summaryEn: 'Routine maintenance every Sunday.',
      contentVi: 'Hệ thống Odoo ERP được bảo trì định kỳ vào 02:00–04:00 chủ nhật hàng tuần. Trong khoảng thời gian này, một số dịch vụ có thể bị gián đoạn.',
      contentEn: 'Odoo ERP undergoes routine maintenance every Sunday 02:00–04:00. Some services may be briefly unavailable during this window.',
      category: 'IT', pinned: false, publishedAt: new Date(),
    },
  ];
  for (const a of sampleAnns) {
    const exists = await prisma.announcement.findFirst({ where: { titleEn: a.titleEn } });
    if (!exists) await prisma.announcement.create({ data: { ...a, authorId: author?.id } });
  }

  // System settings defaults
  const settings = [
    { key: 'security.session_timeout_minutes', value: '60', group: 'security' },
    { key: 'security.max_failed_logins', value: '5', group: 'security' },
    { key: 'odoo.redirect_open_new_tab', value: 'true', group: 'odoo' },
  ];
  for (const s of settings) {
    await prisma.systemSetting.upsert({ where: { key: s.key }, update: { value: s.value, group: s.group }, create: s });
  }

  console.log('Seed complete.');
  console.log('Login: admin@ddspetro.com / DDS@OneWork2025  (+ 5 other role accounts)');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
