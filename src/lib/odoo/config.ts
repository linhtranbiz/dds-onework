// Odoo connection config — read from environment, never expose to the client.
export const odooConfig = {
  baseUrl: process.env.ODOO_BASE_URL || 'https://odoo19.ddspetro.com',
  webUrl: process.env.ODOO_WEB_URL || 'https://odoo19.ddspetro.com/odoo',
  db: process.env.ODOO_DB || '',
  username: process.env.ODOO_USERNAME || '',
  password: process.env.ODOO_PASSWORD || '',
  apiKey: process.env.ODOO_API_KEY || '',
} as const;

export function isOdooConfigured() {
  return Boolean(odooConfig.db && (odooConfig.apiKey || (odooConfig.username && odooConfig.password)));
}
