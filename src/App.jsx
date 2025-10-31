import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import HotNews from './pages/HotNews.jsx'
import Learn from './pages/Learn.jsx'
import Signup from './pages/Signup.jsx'
import ArticleDetail from './pages/ArticleDetail.jsx'
import { ArticlesProvider } from './context/ArticlesContext.jsx'

export default function App() {
  return (
    <ArticlesProvider>
      <Routes>
        <Route element={<MainLayout />}> 
          <Route path="/" element={<Home />} />
          <Route path="/hot-news" element={<HotNews />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
        </Route>
      </Routes>
    </ArticlesProvider>
  )
}


