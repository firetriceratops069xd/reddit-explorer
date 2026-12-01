import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, vi } from 'vitest';
import SearchBar from './SearchBar';
import { useState } from 'react';

function SearchBarWrapper({ onSearchChange }) {
    const [searchTerm, setSearchTerm] = useState('');

    function handleSearchChange(value) {
        onSearchChange(value);
        setSearchTerm(value);
    }

    return (
        <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
        />
    )
}

describe('SearchBar', () => {
    it('displays the initial search term', () => {
        const handleSearchChange = vi.fn();

        render(
            <SearchBar 
                searchTerm="React"
                onSearchChange={handleSearchChange}
            />
        );

        expect(screen.getByRole('textbox')).toHaveValue('React');
    });

    it('calls onSearchChange when the user types', async () => {
        const user = userEvent.setup();
        const handleSearchChange = vi.fn();

        render(
            <SearchBarWrapper onSearchChange={handleSearchChange} />
        );

        const input = screen.getByRole('textbox');

        await user.type(input, 'React');

        expect(handleSearchChange).toHaveBeenCalledTimes(5);
        expect(handleSearchChange).toHaveBeenCalledWith('React');
    });
});