import './App.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import AboutUs from './pages/AboutUs'
import CategoryPage from './pages/CategoryPage'
import Bookmarks from './pages/Bookmarks'

import { Provider } from 'react-redux'
import { store } from './redux/store'

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path='/' element={<Home />} />
      <Route path='/about-us' element={<AboutUs />} />
      <Route path='/bookmarks' element={<Bookmarks />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="category/:slug" element={<CategoryPage />} />
    </>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)