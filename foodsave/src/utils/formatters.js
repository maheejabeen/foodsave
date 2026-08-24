export const formatWeight = (kg) => {
  if (typeof kg === 'string') return kg;
  if (!kg && kg !== 0) return '0 kg';
  if (kg >= 1000) return `${(kg / 1000).toFixed(1)}T`;
  return `${kg} kg`;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return dateStr;
  }
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
};

export const getStatusBadgeVariant = (status) => {
  const s = String(status || '').toUpperCase();
  if (['AVAILABLE', 'DELIVERED', 'COMPLETED', 'SUCCESS', 'ACTIVE', 'VERIFIED'].includes(s)) {
    return 'success';
  }
  if (['RESERVED', 'PENDING', 'IN_TRANSIT', 'IN TRANSIT', 'CLAIMED', 'PROCESSING'].includes(s)) {
    return 'warning';
  }
  if (['EXPIRED', 'CANCELLED', 'REJECTED', 'ERROR', 'SUSPENDED'].includes(s)) {
    return 'error';
  }
  if (['INFO', 'REQUESTED'].includes(s)) {
    return 'info';
  }
  return 'primary';
};
