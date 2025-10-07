import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import Store from './utils/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Redux toolkit store */}
    <Provider store={Store}>
      <App />
    </Provider>
  </StrictMode>
)

// files and their key functionality:

// App.jsx - App component rendering FeedbackForm and FeedbackList components

// components/FeedbackForm.jsx - Component for submitting feedback with form validation and state management using useActionState hook
// components/FeedbackList.jsx - Component for displaying list of feedbacks with filtering and sorting functionality
// components/FeedbackListItem.jsx - Singular feedback item
// components/ModelComponent.jsx - Confirmation dialog for feedback item deletion

// utils/store.js - Global state for this project
// utils/feedbackSlice.js - Part of 'redux store' to store feedback items and its respective functions as reducers
// utils/handleFormSubmit.js - Seperated logic to handle validation and form submittion
// utils/handleUpdatedFeedbacks.js - Seperated logic to handle filter and sort of list items

