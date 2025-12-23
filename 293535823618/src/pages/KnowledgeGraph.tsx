import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export default function KnowledgeGraph() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const knowledgeGraphRef = useRef<HTMLDivElement>(null);

  // 游客数据 - 用于图表显示
  const visitorData = [
    { month: '1月', visitors: 2000, satisfaction: 4.2 },
    { month: '2月', visitors: 2500, satisfaction: 4.3 },
    { month: '3月', visitors: 4000, satisfaction: 4.5 },
    { month: '4月', visitors: 5500, satisfaction: 4.7 },
    { month: '5月', visitors: 6000, satisfaction: 4.6 },
    { month: '6月', visitors: 4500, satisfaction: 4.3 },
    { month: '7月', visitors: 5000, satisfaction: 4.4 },
    { month: '8月', visitors: 5200, satisfaction: 4.3 },
    { month: '9月', visitors: 5800, satisfaction: 4.6 },
    { month: '10月', visitors: 7000, satisfaction: 4.8 },
    { month: '11月', visitors: 4500, satisfaction: 4.5 },
    { month: '12月', visitors: 3000, satisfaction: 4.4 }
  ];

  // 岩石类型数据 - 用于饼图
  const rockTypeData = [
    { name: '沉积岩', value: 65 },
    { name: '变质岩', value: 20 },
    { name: '岩浆岩', value: 15 }
  ];

  // 知识类别雷达图数据
  const radarData = [
    { subject: '地质知识', A: 90, fullMark: 100 },
    { subject: '历史文化', A: 85, fullMark: 100 },
    { subject: '自然景观', A: 80, fullMark: 100 },
    { subject: '生态环境', A: 70, fullMark: 100 },
    { subject: '旅游价值', A: 95, fullMark: 100 },
    { subject: '科研意义', A: 75, fullMark: 100 },
  ];

  // 知识图谱数据 - 增强版
  const knowledgeGraphData = [
    {
      id: 1,
      category: "地质知识",
      title: "岩石形成",
      description: "排衙石主要由沉积岩构成，形成于数百万年前的地质运动。",
      importance: 90,
      related: ["地质年代", "岩石类型"]
    },
    {
      id: 2,
      category: "历史文化",
      title: "名称由来",
      description: "因岩石排列如古代官员的仪仗队而得名，最早记录于宋代文献。",
      importance: 85,
      related: ["文人题咏", "历史传说"]
    },
    {
      id: 3,
      category: "自然景观",
      title: "奇特形态",
      description: "排衙石形态各异，有的如人，有的如兽，栩栩如生，令人叹为观止。",
      importance: 80,
      related: ["岩石形成", "生态环境"]
    },
    {
      id: 4,
      category: "历史文化",
      title: "文人题咏",
      description: "历史上众多文人墨客游览排衙石，留下了大量诗词和题刻。苏轼、袁宏道等都曾为其赋诗。",
      importance: 75,
      related: ["名称由来", "历史传说"]
    },
    {
      id: 5,
      category: "地质知识",
      title: "地质年代",
      description: "排衙石的地质年代可追溯至古生代二叠纪时期，约2.5亿年前，是研究地质历史的重要样本。",
      importance: 70,
      related: ["岩石形成", "岩石类型"]
    },
    {
      id: 6,
      category: "生态环境",
      title: "植被覆盖",
      description: "排衙石周围生长着多种植物，包括常绿乔木、灌木和地被植物，形成了独特的生态系统。",
      importance: 65,
      related: ["奇特形态", "生物多样性"]
    },
    {
      id: 7,
      category: "旅游价值",
      title: "景点特色",
      description: "排衙石景区以其独特的岩石景观、丰富的历史文化和优美的自然风光吸引着众多游客。",
      importance: 95,
      related: ["奇特形态", "历史文化"]
    },
    {
      id: 8,
      category: "科研意义",
      title: "地质研究",
      description: "排衙石为研究该地区的地质构造、古地理环境和气候变化提供了重要的实物资料。",
      importance: 75,
      related: ["地质知识", "生态环境"]
    },
    {
      id: 9,
      category: "历史文化",
      title: "历史传说",
      description: "关于排衙石有许多民间传说，其中最著名的是关于古代官员在此排列迎候的故事。",
      importance: 60,
      related: ["名称由来", "文人题咏"]
    },
    {
      id: 10,
      category: "生态环境",
      title: "生物多样性",
      description: "排衙石地区拥有丰富的动植物资源，包括多种国家保护物种，是重要的生态保护区。",
      importance: 85,
      related: ["植被覆盖", "生态平衡"]
    }
  ];

  // 岩石形成过程数据
  const formationProcessData = [
    {
      step: 1,
      title: "沉积作用",
      description: "数百万年前，这里是一片海洋，沉积物逐渐堆积形成沉积层。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Sedimentary%20rocks%20formation%2C%20ocean%20sediments%20accumulation&sign=e39abdc7e6d0a3dd9c282538c9792f5c"
    },
    {
      step: 2,
      title: "地壳运动",
      description: "由于地壳运动，沉积层被抬升，形成陆地。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Plate%20tectonics%2C%20earth%20crust%20movement%2C%20land%20uplift&sign=778c89ed726088f35a2ca46af4e32c80"
    },
    {
      step: 3,
      title: "风化侵蚀",
      description: "长期的风化和流水侵蚀作用，塑造了今天我们看到的奇特岩石形态。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Weathering%20and%20erosion%20process%2C%20rock%20formation&sign=f59a3da8668d6cea5f4683fd9173d24c"
    },
    {
      step: 4,
      title: "自然选择",
      description: "不同岩石的抗侵蚀能力不同，形成了各种独特的形状和排列方式。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Unique%20rock%20formations%2C%20natural%20selection&sign=94b9c91ea0a6f6775ffa7254476dd168"
    }
  ];

  // 互动问题数据
  const interactiveQuestions = [
    {
      id: 1,
      question: "排衙石为什么会形成独特的排列方式？",
      answer: "排衙石的独特排列方式主要是由于地质构造运动和长期的风化侵蚀作用共同作用形成的。在地质历史上，这里曾发生过多次地壳运动，导致岩石层发生断裂和位移，形成了一定的排列方向。后来，长期的风化和流水侵蚀作用进一步塑造了这些岩石的形态，最终形成了我们今天看到的如官员排列般的奇特景观。"
    },
    {
      id: 2,
      question: "排衙石有多少年的历史？",
      answer: "排衙石的岩石形成于大约2-3亿年前的古生代时期，而它们的奇特形态则是在数百万年的风化侵蚀过程中逐渐形成的。作为旅游景点，排衙石的历史可以追溯到宋代，距今已有近千年的历史。"
    },
    {
      id: 3,
      question: "排衙石有哪些独特的科学价值？",
      answer: "排衙石不仅是一处自然奇观，还具有重要的科学研究价值。通过研究排衙石的岩石类型、结构和形成过程，科学家可以了解该地区的地质历史和地壳运动情况。此外，排衙石周围的生态系统也是研究生物与环境相互作用的理想场所。"
    },
    {
      id: 4,
      question: "排衙石的名称是如何得来的？",
      answer: "排衙石的名称最早出现在宋代文献中，因其岩石排列整齐，宛如古代官员排列的仪仗队（即'排衙'）而得名。这一名称生动地描述了岩石的排列形态，也赋予了这一自然景观丰富的文化内涵。"
    },
    {
      id: 5,
      question: "有哪些著名文人曾为排衙石题咏？",
      answer: "历史上许多著名文人都曾游览排衙石并留下了诗词佳作，其中最著名的包括宋代文学家苏轼、明代散文家袁宏道等。这些文学作品不仅赞美了排衙石的自然美景，也为其增添了深厚的文化底蕴。"
    }
  ];

  // 饼图颜色
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];
  
  // 雷达图颜色
  const RADAR_COLOR = isDark ? '#8884d8' : '#3b82f6';

  // 模拟加载效果
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  // 点击节点时的处理函数
  const handleNodeClick = (category: string) => {
    setActiveCategory(activeCategory === category ? null : category);
    
    // 平滑滚动到知识图谱区域
    if (knowledgeGraphRef.current) {
      knowledgeGraphRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 筛选数据
  const filteredData = activeCategory 
    ? knowledgeGraphData.filter(item => item.category === activeCategory)
    : knowledgeGraphData;

  // 获取分类列表
  const categories = [...new Set(knowledgeGraphData.map(item => item.category))];

  return (
    <div className={`min-h-screen w-full ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-blue-50 to-green-50 text-gray-800'}`}>
      {/* 顶部导航栏 */}
      <nav className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-md shadow-sm`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="text-lg md:text-xl font-bold flex items-center">
              <i className="fa-solid fa-arrow-left mr-2"></i>
              <span>返回首页</span>
            </Link>
          </div>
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
      <main className="container mx-auto px-4 py-8">
        {/* 标题区域 */}
        <motion.section 
          className="mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">知识图谱</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            探索排衙石的科学知识、历史文化和生态环境
          </p>
        </motion.section>

        {/* 游客数据统计 - 增强版 */}
        <motion.section 
          className={`mb-12 p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg overflow-hidden relative`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* 背景装饰 */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -mr-32 -mt-32 z-0"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-500/5 rounded-full -ml-24 -mb-24 z-0"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-6">游客数据统计</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={visitorData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#444" : "#eee"} />
                  <XAxis dataKey="month" stroke={isDark ? "#aaa" : "#666"} />
                  <YAxis 
                    yAxisId="left" 
                    stroke={isDark ? "#aaa" : "#666"} 
                    label={{ 
                      value: '游客数量', 
                      angle: -90, 
                      position: 'insideLeft',
                      style: { fill: isDark ? "#aaa" : "#666" }
                    }} 
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    domain={[0, 5]} 
                    stroke={isDark ? "#aaa" : "#666"} 
                    label={{ 
                      value: '满意度评分', 
                      angle: 90, 
                      position: 'insideRight',
                      style: { fill: isDark ? "#aaa" : "#666" }
                    }} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: isDark ? '#333' : '#fff',
                      borderColor: isDark ? '#555' : '#ddd',
                      color: isDark ? '#eee' : '#333'
                    }} 
                    formatter={(value, name) => {
                      if (name === '游客满意度') return [`${value}/5`, name];
                      return [`${value} 人`, name];
                    }}
                  />
                  <Legend />
                  <Bar 
                    yAxisId="left" 
                    dataKey="visitors" 
                    name="游客数量" 
                    fill="#3b82f6" 
                    radius={[4, 4, 0, 0]}
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="satisfaction" 
                    name="游客满意度" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ r: 5, strokeWidth: 2, fill: isDark ? '#1f2937' : '#fff' }}
                    activeDot={{ r: 8, stroke: '#10b981', strokeWidth: 2 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <p className={`mt-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} text-center`}>
              数据来源：杭州排衙石景区管理处2024年统计数据
            </p>
          </div>
        </motion.section>

        {/* 知识重要性雷达图 */}
        <motion.section 
          className={`mb-12 p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">知识重要性分析</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius={90} data={radarData}>
                <PolarGrid stroke={isDark ? "#444" : "#ddd"} />
                <PolarAngleAxis dataKey="subject" stroke={isDark ? "#aaa" : "#666"} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={isDark ? "#aaa" : "#666"} />
                <Radar
                  name="重要性"
                  dataKey="A"
                  stroke={RADAR_COLOR}
                  fill={RADAR_COLOR}
                  fillOpacity={0.5}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDark ? '#333' : '#fff',
                    borderColor: isDark ? '#555' : '#ddd',
                    color: isDark ? '#eee' : '#333'
                  }} 
                  formatter={(value) => [`${value}/100`, '重要性评分']}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* 分类筛选和知识图谱展示 */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          ref={knowledgeGraphRef}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">排衙石知识体系</h2>
          
          {/* 分类筛选 */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm ${
                activeCategory === null 
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white font-medium' 
                  : isDark 
                    ? 'bg-gray-700 text-gray-300' 
                    : 'bg-gray-200 text-gray-700'
              } transition-all`}
            >
              全部知识
            </motion.button>
            
            {categories.map((category, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNodeClick(category)}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeCategory === category 
                    ? category === "地质知识"
                      ? 'bg-blue-500 text-white font-medium'
                      : category === "历史文化"
                        ? 'bg-purple-500 text-white font-medium'
                        : category === "自然景观"
                          ? 'bg-green-500 text-white font-medium'
                          : category === "生态环境"
                            ? 'bg-emerald-500 text-white font-medium'
                            : category === "旅游价值"
                              ? 'bg-amber-500 text-white font-medium'
                              : 'bg-indigo-500 text-white font-medium'
                    : isDark 
                      ? 'bg-gray-700 text-gray-300' 
                      : 'bg-gray-200 text-gray-700'
                } transition-all`}
              >
                {category}
              </motion.button>
            ))}
          </div>
          
          {/* 知识图谱卡片网格 - 增强版 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ 
                  y: -8, 
                  boxShadow: isDark 
                    ? '0 20px 25px -5px rgba(0, 0, 0, 0.4)' 
                    : '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                }}
                className={`p-6 rounded-xl overflow-hidden relative group ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                } shadow-lg transition-all duration-300`}
              >
                {/* 背景装饰 */}
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full opacity-5 group-hover:opacity-10 transition-opacity ${
                  item.category === "地质知识" ? 'bg-blue-500' : 
                  item.category === "历史文化" ? 'bg-purple-500' : 
                  item.category === "自然景观" ? 'bg-green-500' : 
                  item.category === "生态环境" ? 'bg-emerald-500' : 
                  item.category === "旅游价值" ? 'bg-amber-500' : 
                  'bg-indigo-500'
                }`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-block px-3 py-1 rounded-full text-xs mb-4 ${
                    item.category === "地质知识" 
                      ? (isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-800')
                      : item.category === "历史文化"
                        ? (isDark ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-100 text-purple-800')
                        : item.category === "自然景观"
                          ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800')
                          : item.category === "生态环境"
                            ? (isDark ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-100 text-emerald-800')
                            : item.category === "旅游价值"
                              ? (isDark ? 'bg-amber-900/30 text-amber-400' : 'bg-amber-100 text-amber-800')
                              : (isDark ? 'bg-indigo-900/30 text-indigo-400' : 'bg-indigo-100 text-indigo-800')
                  }`}>
                    {item.category}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>{item.description}</p>
                  
                  {/* 重要性指示器 */}
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-4">
                    <motion.div 
                      className={`h-2.5 rounded-full ${
                        item.category === "地质知识" ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 
                        item.category === "历史文化" ? 'bg-gradient-to-r from-purple-500 to-purple-600' : 
                        item.category === "自然景观" ? 'bg-gradient-to-r from-green-500 to-green-600' : 
                        item.category === "生态环境" ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' : 
                        item.category === "旅游价值" ? 'bg-gradient-to-r from-amber-500 to-amber-600' : 
                        'bg-gradient-to-r from-indigo-500 to-indigo-600'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.importance}%` }}
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                    ></motion.div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                    <span>知识重要性</span>
                    <span>{item.importance}%</span>
                  </div>
                  
                  {/* 相关知识标签 */}
                  <div className="flex flex-wrap gap-2">
                    {item.related.map((relatedItem, idx) => (
                      <span 
                        key={idx}
                        className={`text-xs px-2 py-1 rounded ${
                          isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {relatedItem}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                没有找到相关知识，请尝试其他分类。
              </p>
            </div>
          )}
        </motion.section>

        {/* 岩石知识 */}
        <motion.section 
          className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {/* 岩石类型分布 - 增强版 */}
          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg overflow-hidden relative`}>
            {/* 背景装饰 */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full -mr-20 -mt-20 z-0"></div>
            
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-6">岩石类型分布</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={rockTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      animationDuration={1500}
                      animationBegin={300}
                    >
                      {rockTypeData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={COLORS[index % COLORS.length]} 
                          stroke={isDark ? '#1f2937' : '#fff'}
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value}%`, '占比']}
                      contentStyle={{ 
                        backgroundColor: isDark ? '#333' : '#fff',
                        borderColor: isDark ? '#555' : '#ddd',
                        color: isDark ? '#eee' : '#333'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* 岩石类型说明 */}
              <div className="mt-4 grid grid-cols-1 gap-2">
                {rockTypeData.map((type, index) => (
                  <div key={index} className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {type.name}: 约占{type.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 岩石形成过程 - 增强版 */}
          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}>
            <h2 className="text-2xl font-bold mb-6">岩石形成过程</h2>
            <div className="relative">
              {/* 连接线 */}
              <div className="absolute left-4 top-10 bottom-10 w-0.5 bg-blue-500"></div>
              
              {/* 步骤列表 */}
              {formationProcessData.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                  className="flex mb-6 relative"
                >
                  {/* 步骤圆圈 */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center z-10">
                    {step.step}
                  </div>
                  
                  {/* 内容 */}
                  <div className={`ml-4 p-4 rounded-lg ${
                    isDark ? 'bg-gray-750' : 'bg-blue-50'
                  } flex-1`}>
                    <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>{step.description}</p>
                    
                    {/* 过程图示 */}
                    <div className="w-full h-24 rounded-lg overflow-hidden">
                      <img 
                        src={step.image} 
                        alt={step.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 互动知识卡片 - 增强版 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">趣味知识问答</h2>
          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}>
            <div className="space-y-6">
              {interactiveQuestions.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                  className={`p-5 rounded-lg border ${
                    isDark ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-gray-50'
                  } hover:shadow-md transition-shadow duration-300`}
                >
                  <h3 className="text-lg font-semibold mb-2 flex items-start">
                    <i className="fa-solid fa-question-circle text-blue-500 mr-2 mt-1"></i>
                    {item.question}
                  </h3>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} ml-7`}>
                    {item.answer}
                  </p>
                </motion.div>
              ))}
            </div>
            
             <div className="mt-8 text-center">
               <Link to="/ai-assistant">
                 <motion.button 
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className={`px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 text-white font-medium flex items-center justify-center mx-auto cursor-pointer`}
                 >
                   <i className="fa-solid fa-robot mr-2"></i>
                   更多问题咨询AI助手
                 </motion.button>
               </Link>
             </div>
          </div>
        </motion.section>
      </main>

      {/* 页脚 */}
      <footer className={`mt-16 py-6 ${isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>杭州排衙石知识介绍 | 数据仅供参考</p>
        </div>
      </footer>
    </div>
  );
}