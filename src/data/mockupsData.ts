/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductMockup } from '../types';

export const PRODUCTS_MOCKUPS: ProductMockup[] = [
  {
    id: 'tshirt',
    name: 'Classic Mid-weight Tee',
    category: 'Apparel',
    imageUrl: '/src/assets/images/mockup_tshirt_1780033305743.png',
    lifestyleImageUrl: '/src/assets/images/mockup_tshirt_lifestyle_1780063283124.png',
    defaultPlacement: {
      x: 50,
      y: 45,
      width: 22,
      height: 22,
      rotation: 0,
      allowColorize: true
    },
    description: '100% organic cotton, standard relaxed cut. Features robust shoulder-to-shoulder taping.'
  },
  {
    id: 'mug',
    name: 'Ceramic Bistro Mug',
    category: 'Drinkware',
    imageUrl: '/src/assets/images/mockup_mug_1780033288386.png',
    lifestyleImageUrl: '/src/assets/images/mockup_mug_lifestyle_1780063266705.png',
    defaultPlacement: {
      x: 50,
      y: 50,
      width: 18,
      height: 18,
      rotation: 0,
      allowColorize: true
    },
    description: '11oz high-quality gloss finish ceramic. Dishwasher and microwave safe.'
  },
  {
    id: 'tote',
    name: 'Standard Cotton Canvas Tote',
    category: 'Accessories',
    imageUrl: '/src/assets/images/mockup_tote_1780033321287.png',
    lifestyleImageUrl: '/src/assets/images/mockup_tote_lifestyle_1780063300800.png',
    defaultPlacement: {
      x: 50,
      y: 58,
      width: 24,
      height: 24,
      rotation: 0,
      allowColorize: true
    },
    description: 'Heavyweight flat cotton canvas with long reinforced handles for comfortable over-the-shoulder carry.'
  },
  {
    id: 'hat',
    name: 'Athletic Curved Caps',
    category: 'Apparel',
    imageUrl: '/src/assets/images/mockup_hat_studio_1780063225241.png',
    lifestyleImageUrl: '/src/assets/images/mockup_hat_lifestyle_1780063357615.png',
    defaultPlacement: {
      x: 50,
      y: 48,
      width: 17,
      height: 17,
      rotation: 0,
      allowColorize: true
    },
    description: 'Classic 6-panel structure with adjustable strap and breathable brass eyelets.'
  },
  {
    id: 'phonecase',
    name: 'Armor Impact Phone Case',
    category: 'Accessories',
    imageUrl: '/src/assets/images/mockup_phonecase_studio_1780063246072.png',
    lifestyleImageUrl: '/src/assets/images/mockup_phonecase_lifestyle_1780063376679.png',
    defaultPlacement: {
      x: 50,
      y: 54,
      width: 22,
      height: 22,
      rotation: 0,
      allowColorize: true
    },
    description: 'Dual layer impact-absorbing shell, raised bezel guards, glossy shatterproof coat.'
  },
  {
    id: 'notebook',
    name: 'A5 Hardcover Journal',
    category: 'Stationery',
    imageUrl: '/src/assets/images/mockup_notebook_1780033336752.png',
    lifestyleImageUrl: '/src/assets/images/mockup_notebook_lifestyle_1780063330940.png',
    defaultPlacement: {
      x: 50,
      y: 50,
      width: 20,
      height: 20,
      rotation: 0,
      allowColorize: true
    },
    description: 'Sturdy hardcover book with ribbon bookmark, premium thread bound lay-flat structure.'
  }
];
