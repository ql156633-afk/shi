import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Tourism() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('route');
  const [activeAttraction, setActiveAttraction] = useState(0);

  // 旅游路线数据
  const routes = [
    {
      name: "经典路线",
      duration: "约3小时",
      description: "游览排衙石的主要景点，适合初次参观者。",
      steps: [
        "入口广场 - 了解排衙石概况",
        "主景区 - 欣赏奇特岩石景观",
        "观景台 - 俯瞰全景",
        "文化长廊 - 了解历史文化",
        "纪念品商店 - 购买特色商品"
      ],
      highlights: ["体验排衙石的壮观景象", "了解历史文化背景", "适合家庭出游"]
    },
    {
      name: "深度探索",
      duration: "约5小时",
      description: "包含所有景点，并有专业讲解，适合文化爱好者。",
      steps: [
        "入口广场 - 导览介绍",
        "主景区 - 详细解说岩石形成过程",
        "观景台 - 摄影指导",
        "文化长廊 - 历史故事详解",
        "周边景点 - 扩展游览",
        "茶室休息 - 品尝当地茶点"
      ],
      highlights: ["深入了解地质知识", "专业讲解历史文化", "适合摄影爱好者"]
    },
    {
      name: "休闲路线",
      duration: "约2小时",
      description: "轻松游览，适合家庭和老年游客。",
      steps: [
        "入口广场 - 简要介绍",
        "主景区 - 主要景点参观",
        "休息区 - 休息放松",
        "出口广场 - 结束行程"
      ],
      highlights: ["轻松舒适的游览体验", "适合老人和儿童", "无障碍设施完善"]
    }
  ];

  // 景点介绍
  const attractions = [
    {
      name: "排衙石林",
      description: "排衙石的核心景观，由数十块排列整齐的巨大岩石组成，宛如古代官员的仪仗队。每块岩石形态各异，有的如人，有的如兽，栩栩如生。",
      features: ["奇特的岩石排列", "丰富的象形石", "壮观的自然景观"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Hangzhou%20Paiya%20Rock%20stone%20forest%2C%20unique%20rock%20formation%2C%20natural%20wonder&sign=b3655fdc648b17e4d868318b21b6a56b"
    },
    {
      name: "观石亭",
      description: "位于景区最高点的观景亭，是欣赏排衙石全景的最佳位置。从这里可以俯瞰整个排衙石景区，感受大自然的鬼斧神工。",
      features: ["最佳观景位置", "休息纳凉", "拍照留念"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Pavilion%20viewing%20Paiya%20Rock%2C%20ancient%20Chinese%20architecture%2C%20scenic%20viewpoint&sign=6b4df345aac65ae9ade0241851a56e9a"
    },
    {
      name: "文化长廊",
      description: "展示排衙石历史文化的长廊，陈列着历代文人墨客的诗词碑刻和相关历史资料，让游客在欣赏自然景观的同时，了解排衙石的文化内涵。",
      features: ["历史文化展示", "诗词碑刻", "休息场所"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Cultural%20corridor%20with%20ancient%20poetry%20and%20calligraphy%2C%20traditional%20Chinese%20architecture&sign=c8c41d452dc9cf90d262737a06d1ceda"},
    {
      name: "奇石园",
      description: "收集了排衙石景区内各种奇特石头的专题园区，每块石头都有其独特的形态和故事，是了解排衙石地质特征的好去处。",
      features: ["奇特石头展示", "地质知识学习", "互动体验"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Garden%20of%20unique%20stones%2C%20various%20shapes%20and%20sizes%2C%20natural%20beauty&sign=99e88800a7c77f3ac252b6b1271f6aa2"
    }
  ];

  // 最佳游览时间
  const bestTimeData = [
    { 
      season: "春季", 
      months: "3-5月", 
      description: "春暖花开，万物复苏，排衙石周围的花草树木开始绽放，景色宜人，气温适中，是游览的最佳季节。", 
      rating: 5,
      highlights: ["樱花盛开", "气温适宜", "游客适中"],
      tips: "春季是旅游旺季，建议提前规划行程，避开周末和节假日的人流高峰。"
    },
    { 
      season: "夏季", 
      months: "6-8月", 
      description: "夏季的排衙石绿意盎然，树木茂密，是避暑的好去处。但夏季气温较高，建议清晨或傍晚游览，避开中午的烈日。", 
      rating: 3,
      highlights: ["避暑胜地", "瀑布水流充沛", "绿意盎然"],
      tips: "夏季游览请做好防晒措施，携带足够的饮用水，并穿着透气轻便的衣物。"
    },
    { 
      season: "秋季", 
      months: "9-11月", 
      description: "秋高气爽，天空湛蓝，排衙石周围的树木开始变色，呈现出五彩斑斓的景象，是摄影的好时机。", 
      rating: 4,
      highlights: ["秋高气爽", "红叶似火", "适合摄影"],
      tips: "秋季昼夜温差较大，建议携带薄外套，早晚注意保暖。"
    },
    { 
      season: "冬季", 
      months: "12-2月", 
      description: "冬季的排衙石银装素裹，别有一番风味。虽然气温较低，但游客较少，可以安静地欣赏排衙石的美景。", 
      rating: 2,
      highlights: ["雪景独特", "游客稀少", "宁静氛围"],
      tips: "冬季游览请注意保暖，穿防滑鞋，景区部分路段可能结冰，行走时请注意安全。"
    }
  ];

  // 交通信息
  const transportationInfo = [
    {
      type: "公交车",
      routes: "乘坐101、102、301路公交车到排衙石站下车",
      icon: "fa-bus",
      fare: "2-4元/人",
      frequency: "10-15分钟一班"
    },
    {
      type: "地铁",
      routes: "乘坐地铁2号线到西湖站下车，转乘101路公交车到排衙石站",
      icon: "fa-train",
      fare: "地铁3-6元/人，公交2元/人",
      frequency: "地铁5-8分钟一班"
    },
    {
      type: "出租车",
      routes: "从杭州市区乘坐出租车直达，车程约20分钟",
      icon: "fa-taxi",
      fare: "约30-50元",
      tips: "可使用滴滴、高德等打车软件预约"
    },
    {
      type: "自驾",
      routes: "导航至排衙石景区停车场，景区提供收费停车位",
      icon: "fa-car",
      parkingFee: "小型车10元/次，大型车20元/次",
      tips: "节假日期间停车位紧张，建议提前到达"
    }
  ];

  // 旅游小贴士
  const tips = [
    "穿着舒适的鞋子，景区内有较多步行路段",
    "夏季游览请做好防晒措施，携带足够的饮用水",
    "景区内禁止攀爬岩石和乱丢垃圾",
    "节假日游客较多，建议提前到达或错峰出行",
    "可在景区入口处租赁导览设备，了解更多历史文化信息",
    "景区内设有多个休息区和洗手间，分布合理",
    "宠物需 leash牵引，部分区域禁止宠物进入",
    "拍照时请注意安全，不要站在危险的地方",
    "景区内有免费WiFi覆盖，可随时分享美景",
    "景区内禁止使用无人机，需提前申请许可"
  ];

  // 当地美食
  const localFood = [
    {
      name: "西湖醋鱼",
      description: "杭州传统名菜，鱼肉鲜嫩，酸甜可口，色泽红亮，是到杭州必尝的美食之一。",
      recommended: "知味观、楼外楼",
      price: "88-128元/份"
    },
    {
      name: "龙井虾仁",
      description: "选用新鲜虾仁和西湖龙井茶叶烹制而成，茶香浓郁，虾仁滑嫩，是杭州的特色名菜。",
      recommended: "楼外楼、山外山",
      price: "98-158元/份"
    },
    {
      name: "叫花鸡",
      description: "用泥土包裹鸡肉烤制而成，肉质鲜嫩多汁，香气扑鼻，是杭州的传统美食。",
      recommended: "知味观、知味小馆",
      price: "68-108元/只"
    },
    {
      name: "东坡肉",
      description: "由北宋文学家苏东坡发明的一道名菜，肉质肥而不腻，入口即化，香气四溢。",
      recommended: "楼外楼、知味观",
      price: "58-88元/份"
    },
    {
      name: "西湖藕粉",
      description: "杭州传统小吃，用西湖莲藕制成，口感细腻，香甜可口，具有清热润肺的功效。",
      recommended: "各大超市、特产店",
      price: "20-40元/盒"
    }
  ];

  // 附近住宿
  const accommodations = [
    {
      name: "排衙石度假酒店",
      type: "高档酒店",
      price: "880-1680元/晚",
      distance: "距离景区500米",
      features: ["豪华客房", "温泉SPA", "餐厅"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Luxury%20hotel%20near%20Paiya%20Rock%2C%20elegant%20exterior%2C%20mountain%20view&sign=c6b09164a47bfe5d576522f458816615"
    },
    {
      name: "西湖民宿",
      type: "特色民宿",
      price: "380-680元/晚",
      distance: "距离景区1.2公里",
      features: ["江南风格", "庭院设计", "亲切服务"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Traditional%20Chinese%20homestay%20near%20West%20Lake%2C%20courtyard%20style%2C%20cultural%20atmosphere&sign=052fc5bbb60838cbba06fda289f26dfd"
    },
    {
      name: "城市便捷酒店",
      type: "经济型酒店",
      price: "180-280元/晚",
      distance: "距离景区2公里",
      features: ["价格实惠", "干净整洁", "交通便利"],
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Budget%20hotel%20exterior%2C%20clean%20and%20modern%2C%20city%20view&sign=e53f63925dca1c91b34dc5293860b216"
    }
  ];

  // 特色购物
  const shoppingGuide = [
    {
      category: "茶叶",
      products: ["西湖龙井", "径山毛峰", "杭白菊"],
      description: "杭州是著名的茶乡，西湖龙井更是中国十大名茶之一，具有浓郁的香气和醇厚的口感。",
      places: "清河坊、龙井村、各大超市"
    },
    {
      category: "丝绸",
      products: ["丝绸围巾", "丝绸服装", "丝绸画"],
      description: "杭州丝绸历史悠久，质地柔软光滑，色彩鲜艳，是馈赠亲友的佳品。",
      places: "杭州丝绸城、清河坊、西湖文化广场"
    },
    {
      category: "工艺品",
      products: ["西湖绸伞", "黑陶", "竹编"],
      description: "杭州的传统工艺品制作精细，具有浓厚的地方特色，是收藏和送礼的好选择。",
      places: "清河坊、西湖景区各商店"
    },
    {
      category: "食品",
      products: ["西湖藕粉", "临安山核桃", "杭州酱鸭"],
      description: "杭州的特色食品种类繁多，口味独特，便于携带，是旅行必备的伴手礼。",
      places: "各大超市、特产店、景区商店"
    }
  ];

  // 季节性活动
  const seasonalEvents = [
    {
      season: "夏季",
      event: "排衙石避暑节",
      time: "7月至8月",
      description: "夏季，排衙石景区会举办避暑节，推出各种避暑活动和优惠措施，让游客在炎炎夏日感受清凉。",
      highlights: ["清凉体验", "夜间游览", "亲子活动"]
    },
    {
      season: "春季",
      event: "排衙石春季赏花节",
      time: "3月下旬至4月下旬",
      description: "春季，排衙石景区内百花齐放，樱花、桃花、杜鹃花等争相开放，景区会举办赏花节，吸引众多游客前来观赏。",
      highlights: ["樱花盛开", "春日野餐", "摄影活动"]
    },
    {
      season: "秋季",
      event: "排衙石红叶节",
      time: "10月中旬至11月中旬",
      description: "秋季，排衙石周围的树叶开始变红，景区会举办红叶节，吸引众多摄影爱好者前来拍摄。",
      highlights: ["红叶观赏", "摄影比赛", "文化讲座"]
    },
    {
      season: "冬季",
      event: "排衙石冬趣节",
      time: "12月下旬至次年2月上旬",
      description: "冬季，排衙石景区会举办冬趣节，推出各种冬季特色活动，让游客感受冬日的乐趣。",
      highlights: ["冰雪活动", "温泉体验", "新年祈福"]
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
          <h1 className="text-3xl md:text-4xl font-bold mb-4">旅游计划指南</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            精心规划您的排衙石之旅，获取最实用的旅游信息
          </p>
        </motion.section>

        {/* 图片展示 */}
        <motion.section 
          className="mb-12 rounded-xl overflow-hidden shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img 
            src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hangzhou%20Paiya%20Rock%20tourist%20attraction%2C%20beautiful%20scenery%2C%20tourists%20visiting%2C%20sunny%20day&sign=633aba5d46ed9d0ebf89880761f3ff64" 
            alt="排衙石旅游景区" 
            className="w-full h-64 md:h-80 object-cover"
          />
        </motion.section>

        {/* 景点介绍轮播 */}
        <motion.section 
          className={`mb-12 p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">景点介绍</h2>
          
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2">
              <div className="rounded-xl overflow-hidden shadow-md h-64 md:h-80">
                <motion.img 
                  key={activeAttraction}
                  src={attractions[activeAttraction].image} 
                  alt={attractions[activeAttraction].name} 
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
            
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold mb-2">{attractions[activeAttraction].name}</h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                {attractions[activeAttraction].description}
              </p>
              
              <h4 className="font-semibold mb-2 flex items-center">
                <i className="fa-solid fa-star text-yellow-500 mr-2"></i>
                景点特色
              </h4>
              <ul className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {attractions[activeAttraction].features.map((feature, index) => (
                  <li key={index} className="flex items-center mb-1">
                    <i className="fa-solid fa-check-circle text-green-500 mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="flex gap-2">
                {attractions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveAttraction(index)}
                    className={`w-3 h-3 rounded-full ${
                      activeAttraction === index 
                        ? 'bg-blue-500' 
                        : isDark ? 'bg-gray-600' : 'bg-gray-300'
                    }`}
                    aria-label={`查看${attractions[index].name}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 选项卡导航 */}
        <motion.div 
          className="flex overflow-x-auto mb-8 border-b border-gray-200 dark:border-gray-700 no-scrollbar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {['route', 'time', 'transport', 'food', 'accommodation', 'shopping', 'events', 'tips'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 whitespace-nowrap font-medium transition-colors ${
                activeTab === tab 
                  ? isDark 
                    ? 'text-blue-400 border-b-2 border-blue-400' 
                    : 'text-blue-600 border-b-2 border-blue-600'
                  : isDark 
                    ? 'text-gray-400 hover:text-gray-300' 
                    : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'route' && '旅游路线'}
              {tab === 'time' && '最佳时间'}
              {tab === 'transport' && '交通信息'}
              {tab === 'food' && '当地美食'}
              {tab === 'accommodation' && '住宿推荐'}
              {tab === 'shopping' && '特色购物'}
              {tab === 'events' && '季节活动'}
              {tab === 'tips' && '旅游贴士'}
            </button>
          ))}
        </motion.div>

        {/* 选项卡内容 */}
        <div className="mb-12">
          {/* 旅游路线 */}
          {activeTab === 'route' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {routes.map((route, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className={`rounded-xl overflow-hidden shadow-lg ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  }`}
                >
                  <div className={`h-3 ${
                    index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{route.name}</h3>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm mb-4 ${
                      isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {route.duration}
                    </div>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>{route.description}</p>
                    
                    <h4 className="font-semibold mb-2">路线步骤</h4>
                    <ul className={`space-y-2 mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {route.steps.map((step, i) => (
                        <li key={i} className="flex items-start">
                          <i className={`fa-solid ${
                            index === 0 ? 'fa-route text-blue-500' : 
                            index === 1 ? 'fa-compass-drafting text-green-500' : 
                            'fa-walking text-yellow-500'
                          } mr-2 mt-1`}></i>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <h4 className="font-semibold mb-2">推荐理由</h4>
                    <ul className={`space-y-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {route.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center text-sm">
                          <i className={`fa-solid fa-thumbs-up text-${
                            index === 0 ? 'blue' : index === 1 ? 'green' : 'yellow'
                          }-500 mr-2`}></i>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* 最佳游览时间 */}
          {activeTab === 'time' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bestTimeData.map((season, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`p-6 rounded-xl ${
                      isDark ? 'bg-gray-800' : 'bg-white'
                    } shadow-lg`}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold">{season.season}</h3>
                      <div className={`inline-block px-3 py-1 rounded-full text-sm ${
                        isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {season.months}
                      </div>
                    </div>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>{season.description}</p>
                    
                    <h4 className="font-semibold mb-2">季节特色</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {season.highlights.map((highlight, i) => (
                        <span 
                          key={i}
                          className={`inline-block px-3 py-1 rounded-full text-xs ${
                            isDark ? 'bg-gray-700 text-blue-300' : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                     
  <div className="flex items-center mb-3">
    <span className="mr-2">推荐指数：</span>
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <i 
          key={i} 
          className={`fa-solid fa-star ${
            i < season.rating 
              ? (isDark ? 'text-yellow-400' : 'text-yellow-500') 
              : (isDark ? 'text-gray-600' : 'text-gray-300')
          }`}
          aria-hidden="true"
        ></i>
      ))}
    </div>
  </div>
                    
                    <div className={`p-3 rounded-lg ${
                      isDark ? 'bg-gray-750' : 'bg-yellow-50'
                    }`}>
                      <p className={`text-sm flex items-center ${
                        isDark ? 'text-yellow-300' : 'text-yellow-800'
                      }`}>
                        <i className="fa-solid fa-lightbulb mr-2"></i>
                        {season.tips}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 交通信息 */}
          {activeTab === 'transport' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {transportationInfo.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  } shadow-lg flex items-start gap-4`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-500 to-green-500 text-white`}>
                    <i className={`fa-solid ${item.icon} text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.type}</h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>{item.routes}</p>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {item.fare && (
                        <div className={`p-2 rounded-lg ${
                          isDark ? 'bg-gray-750' : 'bg-blue-50'
                        }`}>
                          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>票价</p>
                          <p className="font-medium">{item.fare}</p>
                        </div>
                      )}
                      
                      {item.frequency && (
                        <div className={`p-2 rounded-lg ${
                          isDark ? 'bg-gray-750' : 'bg-blue-50'
                        }`}>
                          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>发车间隔</p>
                          <p className="font-medium">{item.frequency}</p>
                        </div>
                      )}
                      
                      {item.parkingFee && (
                        <div className={`p-2 rounded-lg ${
                          isDark ? 'bg-gray-750' : 'bg-blue-50'
                        }`}>
                          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>停车费</p>
                          <p className="font-medium">{item.parkingFee}</p>
                        </div>
                      )}
                    </div>
                    
                    {item.tips && (
                      <div className={`mt-3 p-2 rounded-lg text-xs ${
                        isDark ? 'bg-gray-750 text-blue-300' : 'bg-blue-50 text-blue-700'
                      }`}>
                        <i className="fa-solid fa-info-circle mr-1"></i>
                        {item.tips}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`p-6 rounded-xl ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                } shadow-lg md:col-span-2`}
              >
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fa-solid fa-map-location-dot text-blue-500 mr-2"></i>
                  景区地图
                </h3>
                <div className="relative h-64 md:h-80 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tourist%20map%20of%20Paiya%20Rock%20scenic%20area%2C%20detailed%20map%20with%20paths%20and%20attractions&sign=860df9817eb66750fadb57d3433cb301" 
                    alt="排衙石景区地图" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* 当地美食 */}
          {activeTab === 'food' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {localFood.map((food, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-xl overflow-hidden shadow-lg ${
                      isDark ? 'bg-gray-800' : 'bg-white'
                    }`}
                  >
                    <div className="h-3 bg-gradient-to-r from-red-500 to-orange-500"></div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold mb-2">{food.name}</h3>
                      <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                        {food.description}
                      </p>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>推荐餐厅</span>
                          <span className="font-medium">{food.recommended}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>参考价格</span>
                          <span className="font-medium">{food.price}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`mt-6 p-4 rounded-lg ${
                  isDark ? 'bg-gray-800 border border-gray-700' : 'bg-yellow-50 border border-yellow-100'
                }`}
              >
                <p className={`flex items-center ${isDark ? 'text-yellow-400' : 'text-yellow-800'}`}>
                  <i className="fa-solid fa-circle-info mr-2"></i>
                  <span>杭州菜以清淡、鲜嫩著称，注重食材的原味和烹饪的技巧。建议游客可以选择在楼外楼、知味观等老字号餐厅品尝正宗的杭州美食。</span>
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* 住宿推荐 */}
          {activeTab === 'accommodation' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {accommodations.map((hotel, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  whileHover={{ y: -5 }}
                  className={`rounded-xl overflow-hidden shadow-lg ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  }`}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={hotel.image} 
                      alt={hotel.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-1">{hotel.name}</h3>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs mb-3 ${
                      isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {hotel.type}
                    </div>
                    
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex justify-between">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>价格区间</span>
                        <span className="font-medium">{hotel.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>距离景区</span>
                        <span className="font-medium">{hotel.distance}</span>
                      </div>
                    </div>
                    
                    <h4 className="font-semibold mb-2 text-sm">酒店设施</h4>
                    <div className="flex flex-wrap gap-1">
                      {hotel.features.map((feature, i) => (
                        <span 
                          key={i}
                          className={`inline-block px-2 py-1 rounded-full text-xs ${
                            isDark ? 'bg-gray-700 text-blue-300' : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* 特色购物 */}
          {activeTab === 'shopping' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {shoppingGuide.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  } shadow-lg`}
                >
                  <h3 className="text-xl font-bold mb-3">{item.category}</h3>
                  
                  <h4 className="font-medium mb-2">推荐产品</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.products.map((product, i) => (
                      <span 
                        key={i}
                        className={`inline-block px-3 py-1 rounded-full text-sm ${
                          isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                  
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                    {item.description}
                  </p>
                  
                  <div className="flex items-center text-sm">
                    <i className="fa-solid fa-map-marker-alt text-red-500 mr-2"></i>
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      购买地点: {item.places}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* 季节活动 */}
          {activeTab === 'events' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {seasonalEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  } shadow-lg`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-bold">{event.event}</h3>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm ${
                      isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {event.season}
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm mb-4">
                    <i className="fa-solid fa-calendar text-green-500 mr-2"></i>
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      活动时间: {event.time}
                    </span>
                  </div>
                  
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                    {event.description}
                  </p>
                  
                  <h4 className="font-semibold mb-2">活动亮点</h4>
                  <div className="flex flex-wrap gap-2">
                    {event.highlights.map((highlight, i) => (
                      <span 
                        key={i}
                        className={`inline-block px-3 py-1 rounded-full text-sm ${
                          isDark ? 'bg-gray-700 text-yellow-400' : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* 旅游贴士 */}
          {activeTab === 'tips' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-gray-800' : 'bg-white'
              } shadow-lg mb-6`}>
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fa-solid fa-lightbulb text-yellow-500 mr-2"></i>
                  实用旅游小贴士
                </h3>
                <ul className="space-y-3">
                  {tips.map((tip, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      className={`flex items-start p-3 rounded-lg ${
                        isDark ? 'bg-gray-750' : 'bg-gray-50'
                      }`}
                    >
                      <i className={`fa-solid fa-check-circle text-green-500 mr-3 mt-0.5 flex-shrink-0`}></i>
                      <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  } shadow-lg`}
                >
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <i className="fa-solid fa-clock text-blue-500 mr-2"></i>
                    开放时间
                  </h3>
                  <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li className="flex justify-between">
                      <span>周一至周五</span>
                      <span>8:00 - 17:30</span>
                    </li>
                    <li className="flex justify-between">
                      <span>周六至周日</span>
                      <span>7:30 - 18:00</span>
                    </li>
                    <li className="flex justify-between">
                      <span>法定节假日</span>
                      <span>7:30 - 18:30</span>
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className={`p-6 rounded-xl ${
                    isDark ? 'bg-gray-800' : 'bg-white'
                  } shadow-lg`}
                >
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <i className="fa-solid fa-ticket text-purple-500 mr-2"></i>
                    门票信息
                  </h3>
                  <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li className="flex justify-between">
                      <span>成人票</span>
                      <span>80元/人</span>
                    </li>
                    <li className="flex justify-between">
                      <span>学生票（凭学生证）</span>
                      <span>40元/人</span>
                    </li>
                    <li className="flex justify-between">
                      <span>老人票（60岁以上凭证）</span>
                      <span>40元/人</span>
                    </li>
                    <li className="flex justify-between">
                      <span>儿童票（1.2米以下）</span>
                      <span>免费</span>
                    </li>
                    <li className="flex justify-between">
                      <span>年卡</span>
                      <span>280元/人</span>
                    </li>
                  </ul>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className={`mt-6 p-6 rounded-xl ${
                  isDark ? 'bg-gray-800 border border-gray-700' : 'bg-blue-50 border border-blue-100'
                }`}
              >
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <i className="fa-solid fa-user-shield text-red-500 mr-2"></i>
                  安全提示
                </h3>
                <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li className="flex items-start">
                    <i className="fa-solid fa-exclamation-triangle text-yellow-500 mr-3 mt-1"></i>
                    <span>景区内部分路段可能湿滑，行走时请注意安全，特别是雨天和冬季。</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fa-solid fa-exclamation-triangle text-yellow-500 mr-3 mt-1"></i>
                    <span>请遵守景区规定，不要攀爬岩石、进入未开放区域或做出其他危险行为。</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fa-solid fa-exclamation-triangle text-yellow-500 mr-3 mt-1"></i>
                    <span>保管好个人财物，尤其是在游客较多的地方，注意防范小偷。</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fa-solid fa-exclamation-triangle text-yellow-500 mr-3 mt-1"></i>
                    <span>如遇到紧急情况，请拨打景区救援电话：0571-XXXXXXX。</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* 行程规划工具 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className={`p-6 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg mb-12`}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">行程规划工具</h2>
          
          <div className={`p-5 rounded-lg mb-6 ${
            isDark ? 'bg-gray-750' : 'bg-blue-50'
          }`}>
            <h3 className="text-xl font-semibold mb-4">一日游行程建议</h3>
            <div className="space-y-3">
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">08:30</div>
                <div>抵达景区，购票入园</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">08:45</div>
                <div>参观排衙石林，了解奇特岩石景观</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">10:30</div>
                <div>前往观石亭，俯瞰全景，拍照留念</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">12:00</div>
                <div>在景区餐厅或附近餐馆用午餐</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">13:30</div>
                <div>参观文化长廊，了解历史文化</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">15:00</div>
                <div>游览奇石园，欣赏各种奇特石头</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">16:30</div>
                <div>在纪念品商店购买特色商品</div>
              </div>
              <div className="flex">
                <div className="w-20 flex-shrink-0 font-medium">17:00</div>
                <div>结束愉快的行程，离开景区</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-5 rounded-lg ${
              isDark ? 'bg-gray-750' : 'bg-green-50'
            }`}>
              <h3 className="text-xl font-semibold mb-4">旅游预算参考</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>门票费用</span>
                  <span>80元/人</span>
                </li>
                <li className="flex justify-between">
                  <span>交通费用</span>
                  <span>20-50元/人</span>
                </li>
                <li className="flex justify-between">
                  <span>餐饮费用</span>
                  <span>60-120元/人</span>
                </li>
                <li className="flex justify-between">
                  <span>购物费用</span>
                  <span>100-300元/人（可选）</span>
                </li>
                <li className="flex justify-between font-semibold pt-2 border-t border-gray-700 dark:border-gray-600">
                  <span>总计</span>
                  <span>260-550元/人</span>
                </li>
              </ul>
            </div>
            
            <div className={`p-5 rounded-lg ${
              isDark ? 'bg-gray-750' : 'bg-purple-50'
            }`}>
              <h3 className="text-xl font-semibold mb-4">联系方式</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <i className="fa-solid fa-phone-alt text-blue-500 w-6 mr-3"></i>
                  <span>景区咨询电话：0571-XXXXXXX</span>
                </li>
                <li className="flex items-center">
                  <i className="fa-solid fa-envelope text-blue-500 w-6 mr-3"></i>
                  <span>电子邮箱：info@paiyashi.com</span>
                </li>
                <li className="flex items-center">
                  <i className="fa-solid fa-map-marker-alt text-blue-500 w-6 mr-3"></i>
                  <span>地址：杭州市西湖区排衙石路1号</span>
                </li>
                <li className="flex items-center">
                  <i className="fa-solid fa-clock text-blue-500 w-6 mr-3"></i>
                  <span>服务时间：8:00-18:00</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>
      </main>

      {/* 页脚 */}
      <footer className={`mt-16 py-6 ${isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>杭州排衙石旅游服务指南</p>
          <p className="text-sm mt-1">祝您旅途愉快！</p>
        </div>
      </footer>
    </div>
  );
}