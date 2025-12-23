import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';

export default function Home() {
  const { theme, toggleTheme, isDark } = useTheme();

  // 动画变体
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  const features = [
    {
      title: "历史介绍",
      description: "探索排衙石的悠久历史和文化底蕴",
      icon: "fa-landmark",
      route: "/history"
    },
    {
      title: "旅游计划",
      description: "获取详细的游览路线和实用旅游指南",
      icon: "fa-map-location-dot",
      route: "/tourism"
    },
  {
      title: "知识介绍",
      description: "全面了解排衙石的相关知识体系",
      icon: "fa-book-open",
      route: "/knowledge"
    },
    {
      title: "AI助手",
      description: "智能问答和语音交互，解答您的疑问",
      icon: "fa-robot",
      route: "/ai-assistant"
    }
  ];

  return (
    <div className={`min-h-screen w-full ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-blue-50 to-green-50 text-gray-800'}`}>
      {/* 顶部导航栏 */}
      <nav className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-md shadow-sm`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-mountain"></i>
            <span>杭州排衙石</span>
          </h1>
          <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full ${isDark ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-700'}`}
            aria-label="切换主题"
          >
            <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
        </div>
      </nav>

      {/* 主内容 */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* 英雄区域 */}
        <section className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-green-600">
              探索杭州排衙石
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
              一处融合自然奇观与历史文化的旅游胜地
            </p>
          </motion.div>

          <motion.div 
            className="mt-8 rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hangzhou%20Paiya%20Rock%20natural%20scenery%2C%20mountains%20with%20unique%20rock%20formations%2C%20beautiful%20landscape%2C%20clear%20sky&sign=cf95c504e5b7783ed7b936323a472d66" 
              alt="杭州排衙石风光" 
              className="w-full h-64 md:h-80 object-cover"
            />
          </motion.div>
        </section>

        {/* 功能卡片区域 */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: isDark ? '0 20px 25px -5px rgba(0, 0, 0, 0.2)' : '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link 
                to={feature.route}
                className={`block h-full rounded-xl p-6 flex flex-col ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-750 border border-gray-700' 
                    : 'bg-white hover:bg-blue-50 border border-gray-100'
                } transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-gradient-to-br from-blue-500 to-green-500 text-white`}>
                  <i className={`fa-solid ${feature.icon} text-xl`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4 flex-grow`}>{feature.description}</p>
                <div className="flex items-center text-blue-600 font-medium">
                  <span>了解更多</span>
                  <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.section>

        {/* 简介区域 */}
        <motion.section 
          className={`mt-16 p-6 md:p-8 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">排衙石简介</h2>
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
            杭州排衙石位于杭州市西湖区，是一处以奇特岩石景观著称的自然胜地。这些岩石排列有序，形如古代官员排列的仪仗队，因此得名"排衙石"。
            排衙石不仅拥有独特的自然景观，还蕴含着丰富的历史文化内涵，是杭州重要的旅游景点之一。通过本App，您可以深入了解排衙石的历史、文化和旅游信息，
            制定完美的游览计划。
          </p>
        </motion.section>
      </main>

      {/* 页脚 */}
      <footer className={`mt-16 py-8 ${isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} 杭州排衙石旅游指南 App</p>
          <div className="mt-4 flex justify-center space-x-4">
            <a href="#" className="hover:text-blue-500 transition-colors">
              <i className="fa-brands fa-weixin text-xl"></i>
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors">
              <i className="fa-brands fa-weibo text-xl"></i>
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors">
              <i className="fa-solid fa-share-nodes text-xl"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}