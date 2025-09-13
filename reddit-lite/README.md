# Reddit Lite - Complete Step-by-Step Build Guide

> **Independent React + Redux Project** 🚀  
> A comprehensive guide to building a Reddit-like app using Vite, React, Redux, and CSS Modules

## Project Overview

You'll build a Reddit clone that allows users to:
- Browse the Reddit home page or specific subreddits
- Search and filter posts
- View post details and comments
- Navigate between different subreddits

**Tech Stack:** Vite + React + Redux Toolkit + CSS Modules + Reddit JSON API

---

## Phase 1: Project Setup & Foundation (Steps 1-15)

### Step 1: Create Your Vite React Project ✅
- [ ] Open your terminal
- [ ] Run: `npm create vite@latest reddit-clone-app -- --template react`
- [ ] Navigate into the project: `cd reddit-clone-app`
- [ ] Install dependencies: `npm install`

### Step 2: Install Redux Dependencies ✅
- [ ] Install Redux Toolkit: `npm install @reduxjs/toolkit react-redux`
- [ ] Install additional utilities: `npm install axios`

### Step 3: Clean Up Default Vite Files ✅
- [ ] Delete `src/App.css`
- [ ] Delete `src/index.css` content (keep the file but empty it)
- [ ] Remove all content from `src/App.jsx` except the basic component structure

### Step 4: Create Project Folder Structure ✅
Create these folders inside `src/`:
- [ ] `src/components/` - For reusable UI components
- [ ] `src/features/` - For feature-specific components and logic
- [ ] `src/store/` - For Redux store configuration
- [ ] `src/styles/` - For shared CSS module styles
- [ ] `src/utils/` - For utility functions
- [ ] `src/services/` - For API calls

### Step 5: Set Up CSS Modules Structure ✅
Create these CSS module files:
- [ ] `src/styles/App.module.css`
- [ ] `src/styles/globals.module.css`
- [ ] `src/components/Header/Header.module.css` (create Header folder first)

### Step 6: Configure Redux Store ✅
- [ ] Create `src/store/index.js`
- [ ] Set up the store using `configureStore` from Redux Toolkit
- [ ] Import and configure the store to accept multiple reducers

### Step 7: Create Redux Slices Structure ✅
Create these slice files:
- [ ] `src/features/posts/postsSlice.js`
- [ ] `src/features/subreddits/subredditsSlice.js` 
- [ ] `src/features/comments/commentsSlice.js`

### Step 8: Set Up Redux Provider ✅
- [ ] Go to `src/main.jsx`
- [ ] Import `Provider` from react-redux and your store
- [ ] Wrap your `<App />` component with the Provider

### Step 9: Create Basic App Structure ✅
- [ ] In `src/App.jsx`, create a basic layout with header and main content area
- [ ] Import and apply CSS modules styling
- [ ] Set up basic routing structure (without React Router for now)

### Step 10: Edit Header Component ✅
- [ ] Create `src/components/Header/Header.jsx`
- [ ] Create `src/components/Header/Header.module.css`
- [ ] Include Reddit logo area, search bar, and navigation elements

### Step 11: Create SearchBar Component 
- [ ] Create `src/components/SearchBar/SearchBar.jsx`
- [ ] Create `src/components/SearchBar/SearchBar.module.css`
- [ ] Set up controlled input with useState

### Step 12: Create SubredditsList Component
- [ ] Create `src/components/SubredditsList/SubredditsList.jsx`
- [ ] Create `src/components/SubredditsList/SubredditsList.module.css`
- [ ] Set up basic list structure for displaying subreddits

### Step 13: Create PostsList Component
- [ ] Create `src/components/PostsList/PostsList.jsx`
- [ ] Create `src/components/PostsList/PostsList.module.css`
- [ ] Set up basic structure for displaying posts

### Step 14: Create Individual Post Component
- [ ] Create `src/components/Post/Post.jsx`
- [ ] Create `src/components/Post/Post.module.css`
- [ ] Include areas for title, content preview, vote buttons, and comment count

### Step 15: Test Your Basic Setup
- [ ] Run `npm run dev`
- [ ] Ensure all components render without errors
- [ ] Check that CSS modules are working properly

---

## Phase 2: Redux State Management (Steps 16-30)

### Step 16: Design Posts State Structure
In `src/features/posts/postsSlice.js`:
- [ ] Create initial state with posts array, loading status, and error handling
- [ ] Structure: `{ posts: [], isLoading: false, error: null, searchTerm: '' }`

### Step 17: Create Posts Action Creators
- [ ] Create async thunk for fetching posts using `createAsyncThunk`
- [ ] Name it `fetchPosts` 
- [ ] Plan to accept subreddit parameter (default to 'popular')

### Step 18: Build Posts Reducers
- [ ] Handle pending, fulfilled, and rejected states for `fetchPosts`
- [ ] Create reducer for updating search term
- [ ] Create reducer for clearing posts

### Step 19: Design Subreddits State Structure
In `src/features/subreddits/subredditsSlice.js`:
- [ ] Create initial state: `{ subreddits: [], isLoading: false, error: null, selectedSubreddit: 'popular' }`

### Step 20: Create Subreddits Actions and Reducers
- [ ] Create `fetchSubreddits` async thunk
- [ ] Create reducer for setting selected subreddit
- [ ] Handle loading states

### Step 21: Design Comments State Structure
In `src/features/comments/commentsSlice.js`:
- [ ] Create state: `{ commentsByPostId: {}, isLoading: false, error: null }`
- [ ] Comments will be organized by post ID

### Step 22: Create Comments Actions and Reducers
- [ ] Create `fetchComments` async thunk
- [ ] Accept post ID as parameter
- [ ] Handle nested comment structure

### Step 23: Connect Store to All Slices
- [ ] In `src/store/index.js`, import all slice reducers
- [ ] Add them to your store configuration
- [ ] Export the store

### Step 24: Create Redux Selectors
Create `src/store/selectors.js`:
- [ ] Create selector for getting all posts
- [ ] Create selector for getting filtered posts (based on search)
- [ ] Create selector for getting current subreddit
- [ ] Create selector for getting loading states

### Step 25: Test Redux DevTools
- [ ] Install Redux DevTools browser extension
- [ ] Verify your store shows up in DevTools
- [ ] Check that initial state is properly structured

### Step 26: Connect PostsList to Redux
- [ ] In PostsList component, use `useSelector` to get posts from store
- [ ] Use `useDispatch` to dispatch actions
- [ ] Set up `useEffect` to fetch posts on component mount

### Step 27: Connect SubredditsList to Redux
- [ ] Use `useSelector` to get subreddits and selected subreddit
- [ ] Use `useDispatch` for selecting different subreddits
- [ ] Handle click events to change selected subreddit

### Step 28: Connect SearchBar to Redux
- [ ] Use `useSelector` to get current search term
- [ ] Use `useDispatch` to update search term
- [ ] Implement search functionality with debouncing (use setTimeout)

### Step 29: Add Loading and Error States
- [ ] Create loading spinner component in `src/components/LoadingSpinner/`
- [ ] Create error message component in `src/components/ErrorMessage/`
- [ ] Use these in your main components

### Step 30: Test Redux Connections
- [ ] Verify that state updates properly in Redux DevTools
- [ ] Test that components re-render when state changes
- [ ] Debug any connection issues

---

## Phase 3: Reddit API Integration (Steps 31-50)

### Step 31: Research Reddit JSON Endpoints
- [ ] Understand that Reddit provides JSON data by appending `.json` to URLs
- [ ] Test these URLs in your browser:
  - `https://www.reddit.com/r/popular.json`
  - `https://www.reddit.com/r/reactjs.json`

### Step 32: Create API Service Functions
Create `src/services/redditAPI.js`:
- [ ] Create `fetchPostsFromSubreddit(subreddit)` function
- [ ] Create `fetchCommentsForPost(subreddit, postId)` function
- [ ] Use axios for HTTP requests

### Step 33: Handle CORS Issues - Method 1: Direct Fetch
- [ ] Try direct fetch to Reddit JSON endpoints
- [ ] If CORS errors occur, note them for later solutions

### Step 34: Implement Posts API Call
- [ ] In your `fetchPosts` thunk, call the Reddit API
- [ ] Handle the response data structure (Reddit's JSON is nested)
- [ ] Extract the posts array from `data.children`

### Step 35: Parse Reddit Post Data
- [ ] Create utility function `src/utils/parseRedditData.js`
- [ ] Extract: id, title, author, score, num_comments, url, selftext
- [ ] Handle different post types (text, image, link)

### Step 36: Test API Integration
- [ ] Dispatch fetchPosts action and check Redux DevTools
- [ ] Verify that real Reddit data appears in your store
- [ ] Debug any data parsing issues

### Step 37: Implement Subreddits API Call
- [ ] Create function to fetch popular subreddits
- [ ] Use endpoint like `https://www.reddit.com/subreddits/popular.json`
- [ ] Parse subreddit data (name, display_name, subscribers)

### Step 38: Implement Comments API Call
- [ ] Comments URL structure: `https://www.reddit.com/r/{subreddit}/comments/{postId}.json`
- [ ] Handle nested comment structure
- [ ] Create recursive function to flatten comments if needed

### Step 39: Add Error Handling for API Calls
- [ ] Wrap API calls in try-catch blocks
- [ ] Handle network errors, 404s, rate limiting
- [ ] Display user-friendly error messages

### Step 40: Handle CORS Issues - Method 2: Proxy Setup
If CORS issues persist:
- [ ] Create `vite.config.js` proxy configuration
- [ ] Set up proxy to redirect API calls
- [ ] Test that proxy resolves CORS issues

### Step 41: Handle CORS Issues - Method 3: CORS Proxy Service
Alternative solution:
- [ ] Research public CORS proxy services
- [ ] Implement fallback using a CORS proxy
- [ ] Add environment variable for proxy URL

### Step 42: Implement Data Caching
- [ ] Add timestamp to API responses
- [ ] Check if data is fresh before making new API calls
- [ ] Implement simple caching in Redux state

### Step 43: Add Pagination Support
- [ ] Handle Reddit's `after` parameter for pagination
- [ ] Add "Load More" functionality
- [ ] Update Redux state to append new posts

### Step 44: Handle Different Post Types
- [ ] Detect image posts, text posts, and link posts
- [ ] Create different rendering for each type
- [ ] Handle video posts if present

### Step 45: Implement Real-time Updates
- [ ] Add refresh button to fetch latest posts
- [ ] Consider auto-refresh functionality
- [ ] Update timestamps to show "time ago"

### Step 46: Add API Rate Limiting Respect
- [ ] Implement delays between API calls
- [ ] Handle Reddit's rate limiting headers
- [ ] Queue multiple requests if needed

### Step 47: Test All API Endpoints
- [ ] Test fetching posts from different subreddits
- [ ] Test comment fetching for various posts
- [ ] Test error scenarios (invalid subreddit, network issues)

### Step 48: Optimize API Performance
- [ ] Minimize unnecessary API calls
- [ ] Implement loading states during API calls
- [ ] Cancel pending requests when user navigates away

### Step 49: Add Search Functionality
- [ ] Implement search within fetched posts (client-side)
- [ ] Consider implementing Reddit search API if needed
- [ ] Filter posts based on title and content

### Step 50: Validate Data Integrity
- [ ] Add data validation for API responses
- [ ] Handle cases where expected data is missing
- [ ] Create fallback values for missing data

---

## Phase 4: UI Components Development (Steps 51-70)

### Step 51: Style the Header Component
- [ ] Design a Reddit-like header with logo area
- [ ] Style search bar with proper spacing
- [ ] Add responsive design for mobile screens
- [ ] Use CSS modules for scoped styling

### Step 52: Create Vote Buttons Component
- [ ] Create `src/components/VoteButtons/VoteButtons.jsx`
- [ ] Include upvote arrow, score display, downvote arrow
- [ ] Style with CSS modules (`VoteButtons.module.css`)
- [ ] Note: Voting won't work (read-only), but display the UI

### Step 53: Design Individual Post Cards
- [ ] Style post containers with borders and spacing
- [ ] Create layout: vote buttons, content area, action buttons
- [ ] Handle different content types (text vs image vs link)
- [ ] Add hover effects

### Step 54: Create Comment Button Component  
- [ ] Create `src/components/CommentButton/CommentButton.jsx`
- [ ] Display comment icon and comment count
- [ ] Add click handler to expand/collapse comments
- [ ] Style with CSS modules

### Step 55: Style Subreddits List
- [ ] Create sidebar-style layout for subreddits
- [ ] Highlight currently selected subreddit
- [ ] Add hover effects and cursor pointer
- [ ] Make it collapsible on mobile

### Step 56: Implement Responsive Design
- [ ] Add mobile breakpoints in CSS modules
- [ ] Stack subreddit list under posts on mobile
- [ ] Adjust header layout for smaller screens
- [ ] Test on different screen sizes

### Step 57: Create Loading States UI
- [ ] Design skeleton loading for posts
- [ ] Create loading spinner component
- [ ] Add loading states for comments
- [ ] Style with CSS animations

### Step 58: Style Comments Section
- [ ] Create nested comment layout
- [ ] Add indentation for comment replies
- [ ] Style comment metadata (author, time, score)
- [ ] Handle long comment threads

### Step 59: Add Post Content Preview
- [ ] Truncate long text posts with "Read more"
- [ ] Display image thumbnails for image posts
- [ ] Show link previews for link posts
- [ ] Add expand/collapse functionality

### Step 60: Create Search Results Highlighting
- [ ] Highlight search terms in post titles
- [ ] Show "No results" state for empty searches
- [ ] Style search input with clear button
- [ ] Add search suggestions if possible

### Step 61: Style Error States
- [ ] Design error message component
- [ ] Add retry button for failed API calls
- [ ] Create different error messages for different scenarios
- [ ] Style with appropriate colors and icons

### Step 62: Add Post Metadata Display
- [ ] Show post author, subreddit, and time posted
- [ ] Display post flair if available
- [ ] Add links to original Reddit posts
- [ ] Style metadata with subtle colors

### Step 63: Implement Infinite Scroll or Pagination
- [ ] Add "Load More" button at bottom of posts
- [ ] Style loading state for additional posts
- [ ] Handle scroll position when new posts load
- [ ] Add smooth transitions

### Step 64: Create Modal for Post Details
- [ ] Create modal component for expanded post view
- [ ] Include full post content and comments
- [ ] Add close button and backdrop click to close
- [ ] Style with CSS modules and z-index management

### Step 65: Add Dark/Light Theme Toggle
- [ ] Create theme context or Redux state
- [ ] Define CSS custom properties for colors
- [ ] Add toggle button in header
- [ ] Persist theme preference in localStorage (remember: not in artifacts)

### Step 66: Style Form Elements
- [ ] Style search input with consistent design
- [ ] Add focus states and transitions
- [ ] Create button styles for consistent look
- [ ] Add disabled states for loading

### Step 67: Add Animations and Transitions
- [ ] Add fade-in animation for posts loading
- [ ] Animate subreddit selection
- [ ] Add hover transitions for interactive elements
- [ ] Keep animations subtle and performant

### Step 68: Create Breadcrumb Navigation
- [ ] Show current subreddit path
- [ ] Add link back to home/popular
- [ ] Style with arrow separators
- [ ] Update breadcrumbs when subreddit changes

### Step 69: Add Post Actions UI
- [ ] Create share button (non-functional)
- [ ] Add save post button (non-functional)
- [ ] Style action buttons consistently
- [ ] Add tooltips for button explanations

### Step 70: Final UI Polish
- [ ] Review all components for consistency
- [ ] Test UI on different browsers
- [ ] Ensure all hover states work properly
- [ ] Verify responsive design works well

---

## Phase 5: Advanced Features & Polish (Steps 71-85)

### Step 71: Add URL Routing with React Router
- [ ] Install React Router: `npm install react-router-dom`
- [ ] Set up BrowserRouter in main.jsx
- [ ] Create routes for home, subreddit, and post detail
- [ ] Update navigation to use Link components

### Step 72: Implement Deep Linking
- [ ] Make URLs reflect current subreddit: `/r/reactjs`
- [ ] Add URL parameters for post details
- [ ] Handle browser back/forward buttons
- [ ] Update document title based on current page

### Step 73: Add Search URL Parameters
- [ ] Reflect search term in URL: `?search=react`
- [ ] Persist search when navigating
- [ ] Handle direct navigation to search URLs
- [ ] Clear search parameter when search is cleared

### Step 74: Implement Local Storage for Preferences
- [ ] Save selected subreddit preference
- [ ] Remember theme preference (if implemented)
- [ ] Cache recently viewed subreddits
- [ ] Handle localStorage availability gracefully

### Step 75: Add Keyboard Navigation
- [ ] Add keyboard shortcuts for search (focus on '/')
- [ ] Arrow key navigation for posts
- [ ] Enter key to select posts
- [ ] Escape key to clear search

### Step 76: Implement Post Sorting
- [ ] Add sort options: Hot, New, Top, Rising
- [ ] Update Redux state to handle sort preference
- [ ] Add UI controls for changing sort
- [ ] Fetch data with appropriate sort parameter

### Step 77: Add Time-based Post Filtering
- [ ] Add time filters: Hour, Day, Week, Month, Year, All
- [ ] Combine with sorting options
- [ ] Update API calls to include time parameters
- [ ] Save filter preferences

### Step 78: Create Favorites/Bookmarks Feature
- [ ] Add bookmark button to posts
- [ ] Store bookmarked posts in Redux state
- [ ] Create bookmarks view/section
- [ ] Persist bookmarks in localStorage

### Step 79: Add Post Statistics Dashboard
- [ ] Create component showing subreddit statistics
- [ ] Display total posts, average scores, etc.
- [ ] Add charts if desired (consider lightweight charting library)
- [ ] Update statistics based on current view

### Step 80: Implement Advanced Search
- [ ] Search within specific subreddits
- [ ] Search by author, flair, or time period
- [ ] Add search history
- [ ] Create advanced search UI

### Step 81: Add Accessibility Features
- [ ] Add proper ARIA labels to all interactive elements
- [ ] Ensure keyboard navigation works completely
- [ ] Add alt text for images
- [ ] Test with screen reader tools

### Step 82: Implement Performance Optimizations
- [ ] Use React.memo for components that don't need frequent re-renders
- [ ] Implement virtualization for long lists if needed
- [ ] Optimize image loading (lazy loading)
- [ ] Minimize Redux store updates

### Step 83: Add Progressive Web App Features
- [ ] Create manifest.json for installability
- [ ] Add service worker for basic caching
- [ ] Make app work offline (show cached data)
- [ ] Add "Add to Home Screen" prompt

### Step 84: Create Comprehensive Error Boundaries
- [ ] Implement React Error Boundary component
- [ ] Add error boundary around main app sections
- [ ] Log errors for debugging
- [ ] Provide recovery options in error states

### Step 85: Add Analytics and Monitoring
- [ ] Add basic usage tracking (which subreddits viewed)
- [ ] Monitor API success/failure rates
- [ ] Track user engagement metrics
- [ ] Create simple dashboard for statistics

---

## Phase 6: Testing & Deployment (Steps 86-100)

### Step 86: Set Up Testing Framework
- [ ] Install testing dependencies: `npm install --save-dev @testing-library/react @testing-library/jest-dom vitest jsdom`
- [ ] Configure Vitest in vite.config.js
- [ ] Create test setup file
- [ ] Write your first basic test

### Step 87: Write Component Tests
- [ ] Test Header component rendering
- [ ] Test SearchBar input handling
- [ ] Test Post component with different props
- [ ] Test SubredditsList selection

### Step 88: Write Redux Tests
- [ ] Test posts slice reducers
- [ ] Test async thunks with mock data
- [ ] Test selectors return correct data
- [ ] Test store configuration

### Step 89: Write Integration Tests
- [ ] Test complete user workflows
- [ ] Test subreddit switching flow
- [ ] Test search functionality
- [ ] Test comment loading

### Step 90: Write API Tests
- [ ] Mock Reddit API responses
- [ ] Test error handling scenarios
- [ ] Test data parsing functions
- [ ] Test CORS solutions work

### Step 91: Performance Testing
- [ ] Test app with large amounts of data
- [ ] Check for memory leaks
- [ ] Test loading performance
- [ ] Verify responsive design performance

### Step 92: Cross-browser Testing
- [ ] Test in Chrome, Firefox, Safari, Edge
- [ ] Check mobile browsers
- [ ] Verify all features work consistently
- [ ] Fix any browser-specific issues

### Step 93: Accessibility Testing
- [ ] Use axe-core or similar tool for automated testing
- [ ] Test with keyboard-only navigation
- [ ] Verify screen reader compatibility
- [ ] Check color contrast ratios

### Step 94: Prepare for Deployment
- [ ] Update README with project description
- [ ] Create build script: `npm run build`
- [ ] Test production build locally
- [ ] Optimize bundle size if needed

### Step 95: Set Up Environment Variables
- [ ] Create .env files for different environments
- [ ] Configure API endpoints
- [ ] Set up environment-specific configurations
- [ ] Add .env to .gitignore

### Step 96: Choose Deployment Platform
- [ ] Consider Netlify, Vercel, or GitHub Pages
- [ ] Set up deployment pipeline
- [ ] Configure build settings
- [ ] Test deployed version

### Step 97: Set Up Continuous Integration
- [ ] Create GitHub Actions workflow (if using GitHub)
- [ ] Run tests on every pull request
- [ ] Automate deployment on successful builds
- [ ] Set up branch protection rules

### Step 98: Document Your Project
- [ ] Update README with setup instructions
- [ ] Document API endpoints used
- [ ] Add screenshots of the application
- [ ] Create contribution guidelines

### Step 99: Final Review and Bug Fixes
- [ ] Go through entire application systematically
- [ ] Test all features one final time
- [ ] Fix any remaining bugs
- [ ] Optimize any performance issues

### Step 100: Launch and Share
- [ ] Deploy to production
- [ ] Share with friends and get feedback
- [ ] Write about your learning experience
- [ ] Plan future improvements

---

## Quick Reference

### Essential File Structure
```
src/
├── components/           # Reusable UI components
├── features/            # Redux slices and feature logic
├── services/           # API calls
├── store/              # Redux store configuration
├── styles/             # CSS modules
└── utils/              # Utility functions
```

### Key Dependencies
- `@reduxjs/toolkit` - State management
- `react-redux` - React-Redux bindings
- `axios` - HTTP client
- `react-router-dom` - Routing

### Common Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run tests

### Useful Reddit Endpoints
- `https://www.reddit.com/r/{subreddit}.json` - Get posts
- `https://www.reddit.com/r/{subreddit}/comments/{id}.json` - Get comments

---

## 🎉 Congratulations!

You've just built your first independent React + Redux project! This Reddit clone covers fundamental concepts like:

- ✅ Component architecture
- ✅ State management with Redux
- ✅ API integration
- ✅ CSS Modules styling  
- ✅ Error handling
- ✅ Testing
- ✅ Deployment

Keep building and learning! Your next project will be even better! 🚀

---

*Remember: This is a learning project. The goal is to understand React and Redux patterns, not to replicate Reddit exactly. Focus on the concepts and don't worry if everything isn't perfect!*