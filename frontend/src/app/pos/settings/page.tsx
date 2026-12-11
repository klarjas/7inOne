import PosSettingsFrame from '../../../components/pos-settings-frame';
import { platformConfig } from '../../../lib/platform-config';

export const metadata = {
  title: `POS Settings | ${platformConfig.brandName}`,
  description: 'Manage your shop identity, POS categories and register display.',
};

export default function PosSettingsPage() {
  return <PosSettingsFrame />;
}
