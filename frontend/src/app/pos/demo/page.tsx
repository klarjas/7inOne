import PosTerminal from '../../../components/pos-terminal';
import { platformConfig, platformProducts } from '../../../lib/platform-config';
export const metadata={title:`${platformProducts.pos.name} Demo | ${platformConfig.brandName}`,description:'Isolated sample POS environment.'};
export default function PosDemoPage(){return <PosTerminal demo/>;}
