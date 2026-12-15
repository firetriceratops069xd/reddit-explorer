import './App.css';
import posts from './data/posts';
import Feed from './components/Feed/Feed';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import { useState } from 'react';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [votes, setVotes] = useState({});

  function handleVote(postId, voteType) {
    setVotes((previousVotes) => {
      const currentVote = previousVotes[postId] || 0;
      const newVote = currentVote === voteType ? 0 : voteType;

      return {
        ...previousVotes, 
        [postId]: newVote
      };
    });
  }

  const normalizedSearchTerm = searchTerm.toLowerCase();

  const filteredPosts = posts.filter((post) => {
    return ( 
      post.title.toLowerCase().includes(normalizedSearchTerm) ||
      post.content.toLowerCase().includes(normalizedSearchTerm) ||
      post.author.toLowerCase().includes(normalizedSearchTerm) ||
      post.subreddit.toLowerCase().includes(normalizedSearchTerm) 
    );
  });

  return (
    <div>
      <Header />
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <Feed 
        votes={votes}
        onVote={handleVote}
        posts={filteredPosts}  
      />
    </div>
  )
}

export default App
