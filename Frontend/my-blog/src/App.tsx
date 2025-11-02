import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './auth/ProtectedRoute';

const Home = lazy(() => import('./pages/Home'));
const PostsList = lazy(() => import('./pages/PostsList'));
const PostDetails = lazy(() => import('./pages/PostDetails'));
const PostForm = lazy(() => import('./pages/PostForm'));
const Login = lazy(() => import('./pages/Login'));

export default function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div style={{textAlign:'center'}}>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<PostsList />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/edit/:id" element={<PostForm />} />

          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <PostForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute>
                <PostForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}
