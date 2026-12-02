import { render, screen } from '@testing-library/react';
import { expect, vi } from 'vitest';
import PostCard from './PostCard';
import userEvent from '@testing-library/user-event';

const mockPost = {
    id: 1,
    subreddit: 'r/programming',
    author: 'developer123',
    title: 'What are you currently learning?',
    content: 'I have been learning React lately.',
    upvotes: 245,
    comments: 38,
    time: '3 hours ago',
};

describe('PostCard', () => {
    it('renders the post title', () => {
        render(
            <PostCard 
                post={mockPost}
                currentVote={0}
                onVote={vi.fn()}
            />
        );

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: 'What are you currently learning?',
            })
        ).toBeInTheDocument();
    });

    it('renders the post description', () => {
        render(
            <PostCard 
                post={mockPost}
                currentVote={0}
                onVote={vi.fn()}
            />
        );

        expect(
            screen.getByText('I have been learning React lately.')
        ).toBeInTheDocument();
    });

    it('displays the correct vote score', () => {
        render(
            <PostCard 
                post={mockPost}
                currentVote={1}
                onVote={vi.fn()}
            />
        );

        expect(
            screen.getByText('246')
        ).toBeInTheDocument();
    });

    it('displays the correct vote score after a downvote', () => {
        render(
            <PostCard 
                post={mockPost}
                currentVote={-1}
                onVote={vi.fn()}
            />
        );

        expect(
            screen.getByText('244')
        ).toBeInTheDocument();
    });

    it('clicking the upvote button calls onVote', async () => {
        const user = userEvent.setup();
        const handleVote = vi.fn();

        render(
            <PostCard 
                onVote={handleVote} 
                currentVote={0}
                post={mockPost}
            />
        );

        const button = screen.getByRole('button', {name: '▲'});


        await user.click(button);

        expect(handleVote).toHaveBeenCalledWith(1,1);
    });

    it('clicking the downvote button calls onVote', async () => {
        const user = userEvent.setup();
        const handleVote = vi.fn();

        render(
            <PostCard 
                post={mockPost}
                currentVote={0}
                onVote={handleVote}
            />
        );

        const button = screen.getByRole('button', {name: '▼'});

        await user.click(button);

        expect(handleVote).toHaveBeenCalledWith(1, -1);
    });
});