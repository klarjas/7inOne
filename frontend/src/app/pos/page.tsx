import PosTerminal from '../../components/pos-terminal';
import { platformConfig, platformProducts } from '../../lib/platform-config';
export const metadata={title:`${platformProducts.pos.name} | ${platformConfig.brandName}`,description:platformProducts.pos.description};
export default function PosPage(){return <PosTerminal/>;}
