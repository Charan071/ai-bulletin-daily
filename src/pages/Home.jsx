import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Section from '../components/Section.jsx'

export default function Home() {
  const { latest, hotNews } = useArticles()

  const trending = [...latest]
    .sort((a,b) => (b.likes + b.comments) - (a.likes + a.comments))
    .slice(0, 3)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-10">
        {latest.length === 0 && (
          <p className="text-gray-400 italic text-center py-6">
            No articles available yet. Check back soon!
          </p>
        )}
        <Section title="Latest Articles" description="Fresh updates from the AI world">
          <div className="grid sm:grid-cols-2 gap-5">
            {latest.slice(0,6).map(a => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </Section>

        <Section title="Hot News" description="Featured and breaking stories">
          <div className="grid sm:grid-cols-2 gap-5">
            {hotNews.slice(0,4).map(a => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </Section>

        <Section title="Trending Topics" description="Most discussed this week">
          <div className="grid sm:grid-cols-2 gap-5">
            {trending.map(a => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </Section>
      </div>

      <div className="lg:col-span-1">
        <Sidebar />
      </div>
    </div>
  )
}


