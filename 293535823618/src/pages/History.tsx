import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { Link } from 'react-router-dom';

export default function History() {
  const { theme, toggleTheme, isDark } = useTheme();

  // 历史时间线数据
  const timelineData = [
    {
      year: "古代",
      title: "发现与命名",
      description: "排衙石因岩石排列如古代官员的仪仗队而得名，最早记录可追溯至宋代文献。",
      keyEvent: "《梦溪笔谈》中首次记录排衙石"
    },
    {
      year: "宋代",
      title: "文人游览兴起",
      description: "宋代文人开始频繁游览排衙石，并留下大量诗词作品，使其名声渐起。",
      keyEvent: "苏轼、王安石等文人题咏排衙石"
    },
    {
      year: "明清时期",
      title: "文化兴盛时期",
      description: "众多文人墨客游览排衙石，留下了大量诗词和题刻，使其成为杭州文化名胜。",
      keyEvent: "袁宏道、张岱等文学家撰写游记"
    },
    {
      year: "近现代",
      title: "保护与开发",
      description: "随着杭州旅游业的发展，排衙石得到了更好的保护和开发，成为重要旅游景点。",
      keyEvent: "1935年被列为杭州重点保护文物"
    },
    {
      year: "当代",
      title: "文化传承",
      description: "排衙石作为杭州历史文化的重要组成部分，被列入重点文物保护单位，受到广泛关注。",
      keyEvent: "2001年被列为省级文物保护单位"
    }
  ];

  // 地质历史数据
  const geologicalHistory = [
    {
      period: "古生代二叠纪",
      millionYears: "约2.5亿年前",
      event: "沉积岩形成，当时这里是一片广阔的浅海",
      detail: "在二叠纪时期，杭州地区还是一片海洋，大量的沉积物在这里堆积，经过压实和胶结作用，逐渐形成了厚厚的沉积岩层。"
    },
    {
      period: "中生代侏罗纪",
      millionYears: "约1.8亿年前",
      event: "地壳运动使岩石抬升，形成陆地",
      detail: "侏罗纪时期的地壳运动（燕山运动）使这片区域逐渐抬升，海水退去，原本在海底的沉积岩暴露在地表。"
    },
    {
      period: "新生代第三纪",
      millionYears: "约6500万年前",
      event: "岩石开始遭受风化侵蚀",
      detail: "在第三纪时期，地壳相对稳定，长期的风化和流水侵蚀作用开始塑造岩石的形态。"
    },
    {
      period: "新生代第四纪",
      millionYears: "约200万年前至今",
      event: "现代地貌形成",
      detail: "在第四纪时期，尤其是最近几十万年，风化和侵蚀作用进一步加剧，最终形成了我们今天看到的排衙石奇特景观。"
    }
  ];

  // 历史人物与排衙石的故事
  const historicalFigures = [
    {
      name: "苏轼",
      era: "北宋",
      contribution: "创作多首诗词赞美排衙石",
      story: "据史书记载，苏轼任杭州通判期间，曾多次游览排衙石，并留下了'石如排衙列，势若千军陈'的著名诗句。传说他还曾在一块巨石上题字，可惜历经岁月沧桑，字迹已不可见。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chinese%20ancient%20scholar%20Su%20Shi%20visiting%20Paiya%20Rock%2C%20traditional%20Chinese%20painting%20style&sign=8e3bb32c74dc03a1bd39ab5ef5574c91"
    },
    {
      name: "袁宏道",
      era: "明代",
      contribution: "撰写《排衙石记》详细记录景观特色",
      story: "明代文学家袁宏道在万历年间游览杭州时，被排衙石的奇特景观所吸引，写下了著名的《排衙石记》，其中详细描述了排衙石的形态特征和游览感受，为后人研究排衙石提供了重要资料。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chinese%20ancient%20scholar%20Yuan%20Hongdao%20writing%20about%20Paiya%20Rock%2C%20traditional%20Chinese%20painting%20style&sign=87f6f4f4f513990a9e3e715358b0df90"
    },
    {
      name: "张岱",
      era: "明末清初",
      contribution: "在《西湖梦寻》中记载排衙石",
      story: "张岱在其著名的《西湖梦寻》一书中，对排衙石有详细的记载，描述了当时排衙石的景观和周边环境，为我们了解明末清初时期的排衙石提供了宝贵的历史资料。",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chinese%20ancient%20scholar%20Zhang%20Dai%20recording%20Paiya%20Rock%2C%20traditional%20Chinese%20painting%20style&sign=f9e6b5fab5bea28c14d662819e84d366"
    }
  ];

  // 民间传说
  const folklores = [
    {
      title: "神仙点化说",
      content: "传说在很久以前，杭州地区遭遇了一场大旱，百姓生活苦不堪言。天上的一位神仙看到后，于心不忍，于是用仙术将一群石头点化成官员模样，排列成仪仗队，为百姓祈雨。没想到这些石头竟然真的感动了上苍，降下了甘霖。从此，这些石头就一直保持着官员排列的形态，被人们称为排衙石。"
    },
    {
      title: "古代战场说",
      content: "另一种传说是，排衙石所在的地方曾经是古代的一个战场。在一次激烈的战斗中，一位将军带领士兵们奋勇作战，但最终寡不敌众，全部战死沙场。上天被他们的忠勇所感动，将他们的身体化成了石头，永远排列在这里，形成了今天的排衙石景观。"
    },
    {
      title: "御林军传说",
      content: "还有一种说法是，这些石头原本是古代某位皇帝的御林军，跟随皇帝来到杭州游玩。当他们看到这里的美景时，被深深吸引，不愿离去。皇帝于是将他们点化成石头，永远留在了这里，守护着这片美丽的土地。"
    }
  ];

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
          <h1 className="text-3xl md:text-4xl font-bold mb-4">排衙石的历史与文化</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            探索这片神奇岩石背后的历史故事和文化内涵
          </p>
        </motion.section>

        {/* 主要介绍 */}
        <motion.section 
          className={`mb-12 p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-4">历史渊源</h2>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2">
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mb-4`}>
                排衙石位于杭州西湖区，是杭州著名的自然景观之一。这些奇特的岩石排列有序，宛如古代官员排列的仪仗队，因此得名"排衙石"。
                据史料记载，排衙石的名称最早出现在宋代沈括的《梦溪笔谈》中，距今已有近千年的历史。
              </p>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                在漫长的历史岁月中，排衙石不仅以其独特的自然景观吸引了无数游客，更因其深厚的文化底蕴成为文人墨客争相题咏的对象。
                许多著名诗人、文学家都曾游览排衙石，并留下了大量传世佳作，使排衙石成为杭州重要的文化符号之一。
              </p>
            </div>
            <div className="md:w-1/2 rounded-xl overflow-hidden shadow-md">
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Historical%20painting%20style%20Hangzhou%20Paiya%20Rock%2C%20ancient%20Chinese%20literati%20gathering%2C%20traditional%20ink%20painting&sign=721c91c7d96e62696fa0ef03d5708734" 
                alt="古代文人游览排衙石" 
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </motion.section>

        {/* 地质历史 */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">地质演化历程</h2>
          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {geologicalHistory.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-750 border border-gray-700' : 'bg-blue-50 border border-blue-100'
                  }`}
                >
                  <h3 className="text-lg font-bold mb-1">{item.period}</h3>
                  <div className={`inline-block px-3 py-1 rounded-full text-xs mb-3 ${
                    isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {item.millionYears}
                  </div>
                  <p className={`font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>{item.event}</p>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 历史时间线 */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">历史发展时间线</h2>
          <div className="relative">
            {/* 中间线 */}
            <div className={`absolute left-0 md:left-1/2 h-full w-1 transform ${isDark ? 'bg-gray-700' : 'bg-gray-200'} md:-translate-x-1/2`}></div>
            
            {/* 时间线项目 */}
            {timelineData.map((item, index) => (
              <motion.div 
                key={index}
                className="relative mb-8 md:mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
              >
                <div className="flex flex-col md:flex-row">
                  {/* 年份 - 移动端在顶部，桌面端在左侧 */}
                  <div className={`mb-2 md:mb-0 md:w-1/2 ${index % 2 === 1 ? 'md:order-3 md:text-left md:pl-8' : 'md:pr-8 md:text-right'}`}>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      isDark ? 'bg-gray-800 text-blue-400' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {item.year}
                    </div>
                  </div>
                  
                  {/* 中心点 */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-blue-500 transform -translate-y-1/2 md:-translate-x-1/2 mt-3 md:mt-0"></div>
                  
                  {/* 内容 - 移动端在底部，桌面端在右侧 */}
                  <div className={`md:w-1/2 ${index % 2 === 1 ? 'md:order-2 md:pl-8' : 'md:pr-8'}`}>
                    <div className={`p-4 rounded-lg ${
                      isDark ? 'bg-gray-800' : 'bg-white'
                    } shadow-md`}>
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>{item.description}</p>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs ${
                        isDark ? 'bg-gray-700 text-yellow-400' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {item.keyEvent}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 历史人物与故事 */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">历史人物与排衙石</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {historicalFigures.map((figure, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className={`rounded-xl overflow-hidden shadow-lg ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={figure.image} 
                    alt={figure.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-bold">{figure.name}</h3>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs ${
                      isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {figure.era}
                    </div>
                  </div>
                  <p className={`font-medium mb-3 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{figure.contribution}</p>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{figure.story}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 文化意义 */}
        <motion.section 
          className={`mb-12 p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h2 className="text-2xl font-bold mb-4">文化意义</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-4 rounded-lg ${
              isDark ? 'bg-gray-750' : 'bg-blue-50'
            }`}>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <i className="fa-solid fa-pen-fancy text-blue-500"></i>
                文学价值
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                排衙石激发了无数文人墨客的创作灵感，留下了大量诗词歌赋，丰富了中国文学宝库。从宋代到明清，众多文学家都曾为排衙石写下优美的诗篇，形成了独特的排衙石文学现象。
              </p>
            </div>
            <div className={`p-4 rounded-lg ${
              isDark ? 'bg-gray-750' : 'bg-green-50'
            }`}>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <i className="fa-solid fa-camera text-green-500"></i>
                艺术价值
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                排衙石奇特的形态和排列方式，成为绘画、摄影等艺术创作的重要题材。许多画家都曾以排衙石为主题创作作品，这些艺术作品不仅展现了排衙石的自然之美，也赋予了它更多的人文内涵。
              </p>
            </div>
            <div className={`p-4 rounded-lg ${
              isDark ? 'bg-gray-750' : 'bg-yellow-50'
            }`}>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <i className="fa-solid fa-landmark text-yellow-500"></i>
                历史价值
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                排衙石作为杭州历史的见证者，承载着丰富的历史信息，对于研究杭州地方史具有重要价值。它不仅记录了杭州地区的地质变迁，也反映了不同历史时期的社会文化状况和人们的审美观念。
              </p>
            </div>
          </div>
        </motion.section>

        {/* 民间传说 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">民间传说故事</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {folklores.map((folklore, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                className={`p-6 rounded-xl ${
                  isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
                } shadow-lg`}
              >
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fa-solid fa-book-open text-purple-500 mr-2"></i>
                  {folklore.title}
                </h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {folklore.content}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 文人题咏 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">文人题咏</h2>
          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
          } shadow-lg relative overflow-hidden`}>
            {/* 装饰元素 */}
            <div className="absolute top-0 right-0 opacity-10">
              <i className="fa-solid fa-book-open text-9xl text-blue-500"></i>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-2">《游排衙石》</h3>
              <p className="italic text-lg mb-2">宋代·苏轼</p>
              <div className={`p-4 rounded-lg mb-4 ${
                isDark ? 'bg-gray-750' : 'bg-blue-50'
              }`}>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  石如排衙列，势若千军陈。<br />
                  天工巧布置，鬼斧斫嶙峋。<br />
                  风云生袖底，星斗落衣襟。<br />
                  欲问前朝事，山僧笑不言。
                </p>
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-2">《排衙石记》</h3>
              <p className="italic text-lg mb-2">明代·袁宏道</p>
              <div className={`p-4 rounded-lg mb-4 ${
                isDark ? 'bg-gray-750' : 'bg-green-50'
              }`}>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  "杭之西有石焉，列如衙署之班，故名排衙。其形怪伟，其势崚嶒，望之如千丈之城，
                  又如万马之屯。余每过其下，未尝不徘徊瞻眺，叹造物之神奇也。"
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">《西湖梦寻·排衙石》</h3>
              <p className="italic text-lg mb-2">明末清初·张岱</p>
              <div className={`p-4 rounded-lg ${
                isDark ? 'bg-gray-750' : 'bg-purple-50'
              }`}>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  "排衙石在西湖北岸，石皆秀拔，排列如衙。石间多古木，蟠根屈节，与石相抱。
                  夏日浓阴，行人休憩其下，忘却溽暑。秋来红叶，与石相辉映，尤为奇绝。"
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* 页脚 */}
      <footer className={`mt-16 py-6 ${isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>杭州排衙石历史文化研究</p>
          <p className="text-sm mt-1">探索千年历史，感受文化魅力</p>
        </div>
      </footer>
    </div>
  );
}