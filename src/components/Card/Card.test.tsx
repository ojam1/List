import { render } from '@testing-library/react-native';

import { Card } from './Card';

const defaultProps = {
  name: 'The Ivy',
  address: {
    streetAddress: '1-5 West Street',
    addressLocality: 'London',
    postalCode: 'WC2H 9NQ',
  },
};

describe('Card', () => {
  it('renders the restaurant name', () => {
    const { getByText } = render(<Card {...defaultProps} />);
    expect(getByText('The Ivy')).toBeTruthy();
  });

  it('renders all three address lines', () => {
    const { getByText } = render(<Card {...defaultProps} />);
    expect(getByText('1-5 West Street')).toBeTruthy();
    expect(getByText('London')).toBeTruthy();
    expect(getByText('WC2H 9NQ')).toBeTruthy();
  });
});
