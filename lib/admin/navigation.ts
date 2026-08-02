export function safeAdminNextPath(value: string | null): string {
  if (!value || !value.startsWith('/admin') || value.startsWith('/admin/login') || value.startsWith('//'))
    return '/admin';
  return value;
}
