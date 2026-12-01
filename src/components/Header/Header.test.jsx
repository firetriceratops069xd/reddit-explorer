import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header', () => {
    it('renders the application title', () => {
        render(<Header />);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: 'Reddit Explorer'
            })
        ).toBeInTheDocument();
    });

    it('renders the application subtitle', () => {
        render(<Header />);

        expect(
            screen.getByText('Explore communities and discussions')  
        ).toBeInTheDocument();
    });
});