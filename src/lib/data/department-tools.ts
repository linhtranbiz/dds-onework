import type { DepartmentCode } from '@/lib/constants';

export interface DepartmentTool {
  key: string;
  nameVi: string;
  nameEn: string;
  href?: string;     // internal link
  odooPath?: string; // path appended to ODOO_WEB_URL
  comingSoon?: boolean;
}

export const DEPARTMENT_TOOLS: Record<DepartmentCode, DepartmentTool[]> = {
  FINANCE: [
    { key: 'odoo-accounting',    nameVi: 'Odoo Kế toán',         nameEn: 'Odoo Accounting',     odooPath: '/odoo/accounting' },
    { key: 'payment-approval',   nameVi: 'Duyệt thanh toán',     nameEn: 'Payment Approval',    odooPath: '/odoo/approvals' },
    { key: 'ar-ap',              nameVi: 'AR/AP Tracker',        nameEn: 'AR/AP Tracker',       comingSoon: true },
    { key: 'cashflow',           nameVi: 'Báo cáo dòng tiền',    nameEn: 'Cashflow Report',     comingSoon: true },
    { key: 'bank-facility',      nameVi: 'Hạn mức ngân hàng',    nameEn: 'Bank Facility',       comingSoon: true },
    { key: 'lc-monitoring',      nameVi: 'Giám sát LC',          nameEn: 'LC Monitoring',       comingSoon: true },
    { key: 'budget',             nameVi: 'Kiểm soát ngân sách',  nameEn: 'Budget Control',      comingSoon: true },
    { key: 'fin-docs',           nameVi: 'Tài liệu tài chính',   nameEn: 'Finance Documents',   href: '/documents' },
  ],
  IMPORT_TRADING: [
    { key: 'cargo-tracker',      nameVi: 'Theo dõi cargo',       nameEn: 'Cargo Tracker',       comingSoon: true },
    { key: 'supplier-contracts', nameVi: 'Hợp đồng nhà cung cấp',nameEn: 'Supplier Contracts',  odooPath: '/odoo/purchase' },
    { key: 'import-docs',        nameVi: 'Chứng từ nhập khẩu',   nameEn: 'Import Documents',    href: '/documents' },
    { key: 'pricing-ref',        nameVi: 'Giá tham chiếu MOPS',  nameEn: 'Pricing Reference',   comingSoon: true },
    { key: 'lc-coord',           nameVi: 'Điều phối LC',         nameEn: 'LC Coordination',     comingSoon: true },
    { key: 'shipping',           nameVi: 'Lịch tàu',             nameEn: 'Shipping Schedule',   comingSoon: true },
    { key: 'contract-approval',  nameVi: 'Duyệt hợp đồng',       nameEn: 'Contract Approval',   odooPath: '/odoo/approvals' },
    { key: 'market',             nameVi: 'Thông tin thị trường', nameEn: 'Market Intelligence', comingSoon: true },
  ],
  SALES: [
    { key: 'customer-orders',    nameVi: 'Đơn khách hàng',       nameEn: 'Customer Orders',     odooPath: '/odoo/sales' },
    { key: 'sales-contracts',    nameVi: 'Hợp đồng bán',         nameEn: 'Sales Contracts',     odooPath: '/odoo/sales' },
    { key: 'dealer-network',     nameVi: 'Mạng lưới đại lý',     nameEn: 'Dealer Network',      comingSoon: true },
    { key: 'price-approval',     nameVi: 'Duyệt giá bán',        nameEn: 'Pricing Approval',    odooPath: '/odoo/approvals' },
    { key: 'delivery',           nameVi: 'Lịch giao hàng',       nameEn: 'Delivery Schedule',   comingSoon: true },
    { key: 'sales-reports',      nameVi: 'Báo cáo bán hàng',     nameEn: 'Sales Reports',       odooPath: '/odoo/reporting' },
  ],
  WAREHOUSE_LOGISTICS: [
    { key: 'inventory-dash',     nameVi: 'Dashboard tồn kho',    nameEn: 'Inventory Dashboard', odooPath: '/odoo/inventory' },
    { key: 'delivery-notes',     nameVi: 'Phiếu xuất nhập',      nameEn: 'Delivery Notes',      odooPath: '/odoo/inventory' },
    { key: 'truck-schedule',     nameVi: 'Lịch xe / sà lan',     nameEn: 'Truck / Barge Sched.',comingSoon: true },
    { key: 'warehouse-move',     nameVi: 'Dịch chuyển kho',      nameEn: 'Warehouse Movement',  odooPath: '/odoo/inventory' },
    { key: 'hse',                nameVi: 'Checklist HSE',        nameEn: 'HSE Checklist',       comingSoon: true },
    { key: 'stock-recon',        nameVi: 'Đối chiếu tồn',        nameEn: 'Stock Reconciliation',comingSoon: true },
    { key: 'dispatch',           nameVi: 'Kế hoạch điều phối',   nameEn: 'Dispatch Plan',       comingSoon: true },
  ],
  HR_ADMIN: [
    { key: 'directory',          nameVi: 'Danh bạ nhân sự',      nameEn: 'Employee Directory',  odooPath: '/odoo/employees' },
    { key: 'leave',              nameVi: 'Đăng ký nghỉ phép',    nameEn: 'Leave Request',       href: '/hr/leave' },
    { key: 'attendance',         nameVi: 'Chấm công',            nameEn: 'Attendance',          href: '/hr/attendance' },
    { key: 'policy',             nameVi: 'Trung tâm chính sách', nameEn: 'Policy Center',       href: '/hr/policies' },
    { key: 'recruitment',        nameVi: 'Tuyển dụng',           nameEn: 'Recruitment',         comingSoon: true },
    { key: 'training',           nameVi: 'Đào tạo',              nameEn: 'Training',            href: '/training' },
    { key: 'announce',           nameVi: 'Thông báo',            nameEn: 'Announcements',       href: '/announcements' },
  ],
  IT: [
    { key: 'users',              nameVi: 'Quản lý người dùng',   nameEn: 'User Management',     href: '/admin/users' },
    { key: 'roles',              nameVi: 'Vai trò & quyền',      nameEn: 'Role Permissions',    href: '/admin/roles' },
    { key: 'tickets',            nameVi: 'Helpdesk Tickets',     nameEn: 'Helpdesk Tickets',    href: '/admin/helpdesk' },
    { key: 'access-req',         nameVi: 'Yêu cầu cấp quyền',    nameEn: 'Access Requests',     href: '/admin/access-requests' },
    { key: 'audit',              nameVi: 'Nhật ký audit',        nameEn: 'Audit Logs',          href: '/admin/audit' },
    { key: 'settings',           nameVi: 'Cài đặt hệ thống',     nameEn: 'System Settings',     href: '/admin/settings' },
    { key: 'odoo-link',          nameVi: 'Quản lý link Odoo',    nameEn: 'Odoo Link Mgmt',      href: '/admin/content' },
  ],
  MANAGEMENT: [
    { key: 'kpi',                nameVi: 'KPI Executive',        nameEn: 'Executive KPI',       comingSoon: true },
    { key: 'dept-reports',       nameVi: 'Báo cáo phòng ban',    nameEn: 'Department Reports',  odooPath: '/odoo/reporting' },
    { key: 'approvals',          nameVi: 'Trung tâm phê duyệt',  nameEn: 'Approval Center',     odooPath: '/odoo/approvals' },
    { key: 'risk',               nameVi: 'Cảnh báo rủi ro',      nameEn: 'Risk Alerts',         comingSoon: true },
    { key: 'projects',           nameVi: 'Dự án chiến lược',     nameEn: 'Strategic Projects',  odooPath: '/odoo/project' },
    { key: 'fin-summary',        nameVi: 'Tổng quan tài chính',  nameEn: 'Finance Summary',     comingSoon: true },
    { key: 'sales-overview',     nameVi: 'Tổng quan kinh doanh', nameEn: 'Sales Overview',      comingSoon: true },
  ],
  BOARD: [
    { key: 'board-kpi',          nameVi: 'KPI Ban Lãnh đạo',     nameEn: 'Board KPIs',          comingSoon: true },
    { key: 'board-reports',      nameVi: 'Báo cáo Ban LĐ',       nameEn: 'Board Reports',       comingSoon: true },
  ],
};
