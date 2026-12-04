import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect } from 'vitest';
import App from './App';

describe('App', () => {
    it('filters posts based on the search term', async () => {
        const user = userEvent.setup();

        render(<App />);

        const searchInput = screen.getByRole('textbox');

        await user.type(searchInput, 'useEffect');

        expect(
            screen.getByText('Understanding useEffect finally clicked')
        ).toBeInTheDocument();

        expect(
            screen.queryByText('What are you currently learning?')
        ).not.toBeInTheDocument();
    });

    it('displays an empty-state message when no posts match', async () => {
        const user = userEvent.setup();

        render(<App />);

        const searchInput = screen.getByRole('textbox');

        await user.type(searchInput, 'xyz123');

        expect(
            screen.getByText('No posts found. Try another search.')
        ).toBeInTheDocument();
    })

    it('tests if voting works correctly for the whole app', async () => {
        const user = userEvent.setup();

        render(<App />);

        const upvoteButtons = screen.getAllByRole('button', {
            name: '▲'
        });

        await user.click(upvoteButtons[0]);

        expect(
            screen.getByText('246')
        ).toBeInTheDocument();
    });
});