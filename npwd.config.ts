import App from './src/App';
import { NotificationIcon, PvpRanksIcon } from './icon';

export const path = '/npwd_stats';
export default () => ({
  id: 'npwd_stats',
  nameLocale: 'Stats',
  color: '#fff',
  backgroundColor: '#1b4cff',
  path,
  icon: PvpRanksIcon,
  app: App,
  notificationIcon: NotificationIcon,
});
