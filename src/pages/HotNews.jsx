import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'

export default function HotNews() {
  const { hotNews } = useArticles()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Hot News</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {hotNews.map(a => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </div>
  )
}


