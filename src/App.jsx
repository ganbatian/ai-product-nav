import React, { useState } from 'react'
import { Compass, Search, Star, ExternalLink, TrendingUp, Sparkles, Filter } from 'lucide-react'

const categories = [
  { id: 'all', name: '全部', icon: Compass },
  { id: 'chat', name: '对话助手', icon: Sparkles },
  { id: 'image', name: '图像生成', icon: '🎨' },
  { id: 'video', name: '视频生成', icon: '🎬' },
  { id: 'code', name: '编程工具', icon: '💻' },
  { id: 'writing', name: '写作工具', icon: '✍️' },
]

const products = [
  { name: 'ChatGPT', category: 'chat', desc: 'OpenAI 强大对话AI', url: 'https://chat.openai.com', hot: true },
  { name: 'Claude', category: 'chat', desc: 'Anthropic 专业写作助手', url: 'https://claude.ai', hot: true },
  { name: 'Kimi', category: 'chat', desc: '月之暗面长文本专家', url: 'https://kimi.moonshot.cn', hot: true },
  { name: 'DeepSeek', category: 'chat', desc: '国产开源大模型', url: 'https://deepseek.com', hot: true },
  { name: '豆包', category: 'chat', desc: '字节AI助手', url: 'https://doubao.com' },
  { name: 'Gemini', category: 'chat', desc: 'Google 多模态AI', url: 'https://gemini.google.com' },
  { name: 'Midjourney', category: 'image', desc: '专业AI绘图', url: 'https://midjourney.com', hot: true },
  { name: '即梦', category: 'image', desc: '中文文字出图', url: 'https://jimeng.jianying.com', hot: true },
  { name: 'DALL-E', category: 'image', desc: 'OpenAI 图像生成', url: 'https://openai.com/dall-e-3' },
  { name: 'Stable Diffusion', category: 'image', desc: '开源图像生成', url: 'https://stability.ai' },
  { name: '可灵', category: 'video', desc: '快手AI视频', url: 'https://klingai.com', hot: true },
  { name: 'Runway', category: 'video', desc: '专业视频生成', url: 'https://runwayml.com' },
  { name: 'Sora', category: 'video', desc: 'OpenAI 视频模型', url: 'https://openai.com/sora' },
  { name: 'Cursor', category: 'code', desc: 'AI代码编辑器', url: 'https://cursor.sh', hot: true },
  { name: 'Trae', category: 'code', desc: '字节AI编程', url: 'https://trae.ai' },
  { name: 'GitHub Copilot', category: 'code', desc: 'AI代码补全', url: 'https://github.com/features/copilot' },
  { name: 'Notion AI', category: 'writing', desc: '智能笔记', url: 'https://notion.so' },
  { name: 'Jasper', category: 'writing', desc: 'AI营销文案', url: 'https://jasper.ai' },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = products.filter(p => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory
    const matchSearch = !searchQuery || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.includes(searchQuery)
    return matchCategory && matchSearch
  })

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-gray-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Compass className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-bold">AI Product Nav</h1>
                <p className="text-sm text-white/50">AI产品导航</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl">
              <TrendingUp className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-white/70">{products.filter(p => p.hot).length} 款热门</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索AI产品..."
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none focus:border-orange-500 text-white placeholder-white/40"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {typeof cat.icon === 'string' ? cat.icon : <cat.icon className="w-4 h-4" />}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product, i) => (
            <a
              key={i}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-xl flex items-center justify-center text-xl font-bold">
                  {product.name[0]}
                </div>
                {product.hot && (
                  <span className="flex items-center gap-1 text-xs text-orange-400">
                    <Star className="w-3 h-3 fill-current" />
                    热门
                  </span>
                )}
              </div>
              <h3 className="font-semibold mb-1 group-hover:text-orange-400 transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-white/50">{product.desc}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-white/30 group-hover:text-orange-400 transition-colors">
                <ExternalLink className="w-3 h-3" />
                访问
              </div>
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 text-center text-white/30 text-sm">
          已收录 {products.length} 款AI产品 · 持续更新中
        </div>
      </div>
    </div>
  )
}

export default App
