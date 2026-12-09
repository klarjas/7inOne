import PosTerminal from '../../../components/pos-terminal';
import { platformConfig, platformProducts } from '../../../lib/platform-config';

export const metadata = {
  title: `POS Terminal | ${platformConfig.brandName}`,
  description: 'Point of sale terminal for your shop.',
};

export default function PosTerminalPage() {
  return <PosTerminal />;
}
