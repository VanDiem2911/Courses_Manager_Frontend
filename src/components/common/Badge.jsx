import { COURSE_STATUS_LABEL, REGISTRATION_STATUS_LABEL } from '../../utils/constants';

const statusClasses = {
  OPEN: 'badge-open',
  FULL: 'badge-full',
  CLOSED: 'badge-closed',
  REGISTERED: 'badge-registered',
  CANCELED: 'badge-canceled',
};

export default function Badge({ status }) {
  const label = COURSE_STATUS_LABEL[status] || REGISTRATION_STATUS_LABEL[status] || status;
  const cls = statusClasses[status] || 'bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium';
  return <span className={cls}>{label}</span>;
}
