// 定义 SpeechRecognition 接口
interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: any) => void;
  onend: () => void;
  onerror: (event: any) => void;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

export default function AIAssistant() {const { theme, toggleTheme, isDark } = useTheme();
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
    {
      text: "你好！我是排衙石AI助手，很高兴为你提供关于杭州排衙石的信息。请问有什么可以帮助你的吗？",
      isUser: false
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 初始化语音识别
  useEffect(() => {
    // 检查浏览器是否支持语音识别
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'zh-CN';
      
      recognitionInstance.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        setInputText(speechResult);
      };
      
      recognitionInstance.onend = () => {
        setIsRecording(false);
      };
      
      recognitionInstance.onerror = (event) => {
        console.error('语音识别错误:', event.error);
        setIsRecording(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, []);

  // 预设的AI回答
  const getAIResponse = (userMessage: string): string => {
    // 将用户消息转换为小写以便匹配
    const lowerMessage = userMessage.toLowerCase();
    
    // 基于关键词的简单匹配
    if (lowerMessage.includes('历史') || lowerMessage.includes('由来') || lowerMessage.includes('命名')) {
      return '排衙石因岩石排列如古代官员的仪仗队而得名，最早记录可追溯至宋代文献。在漫长的历史岁月中，许多文人墨客都曾游览此处并留下了大量诗词佳作。';
    }
    
    if (lowerMessage.includes('旅游') || lowerMessage.includes('路线') || lowerMessage.includes('计划')) {
      return '排衙石景区提供多种游览路线，包括经典路线（约3小时）、深度探索（约5小时）和休闲路线（约2小时）。春季（3-5月）和秋季（9-11月）是游览的最佳时节。';
    }
    
    if (lowerMessage.includes('岩石') || lowerMessage.includes('形成') || lowerMessage.includes('地质')) {
      return '排衙石主要由沉积岩构成，形成于数百万年前的地质运动。长期的风化和流水侵蚀作用塑造了今天我们看到的奇特形态。这里的岩石类型包括沉积岩（约65%）、变质岩（约20%）和岩浆岩（约15%）。';
    }
    
    if (lowerMessage.includes('门票') || lowerMessage.includes('价格') || lowerMessage.includes('费用')) {
      return '排衙石景区门票价格为：成人票80元/人，学生票和老人票（凭证）40元/人，1.2米以下儿童免费。开放时间为：周一至周五8:00-17:30，周末及节假日7:30-18:30。';
    }
    
    if (lowerMessage.includes('交通') || lowerMessage.includes('怎么去') || lowerMessage.includes('路线')) {
      return '前往排衙石可以乘坐101、102、301路公交车到排衙石站下车，或乘坐地铁2号线到西湖站下车后转乘101路公交车。自驾游客可以导航至排衙石景区停车场。';
    }
    
    if (lowerMessage.includes('文化') || lowerMessage.includes('诗词') || lowerMessage.includes('文人')) {
      return '历史上许多著名文人都曾游览排衙石，如宋代的苏轼、明代的袁宏道等，他们留下了大量关于排衙石的诗词和文章。这些文学作品不仅赞美了排衙石的自然美景，也为其增添了深厚的文化底蕴。';
    }
    
    // 默认回复
    return '感谢你的提问！关于排衙石，我可以为你提供历史文化、旅游路线、地质知识等方面的信息。你可以问我"排衙石的历史由来是什么？"、"最佳游览时间是什么时候？"或者"怎么去排衙石？"等问题。';
  };

  // 发送消息
  const sendMessage = () => {
    if (inputText.trim() === '') return;
    
    // 添加用户消息
    const userMessage = { text: inputText.trim(), isUser: true };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    
    // 清空输入框
    setInputText('');
    
    // 模拟AI思考和回复
    setTimeout(() => {
      const aiResponse = { text: getAIResponse(inputText.trim()), isUser: false };
      setMessages(prevMessages => [...prevMessages, aiResponse]);
    }, 800);
  };

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 切换语音识别
  const toggleRecording = () => {
    if (!recognition) {
      alert('您的浏览器不支持语音识别功能，请尝试使用其他浏览器或手动输入文字。');
      return;
    }
    
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      recognition.start();
      setIsRecording(true);
    }
  };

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
          className="mb-6 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">排衙石AI助手</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            随时为您解答关于排衙石的各种问题
          </p>
        </motion.section>

        {/* 聊天窗口 */}
        <motion.div 
          className={`mb-8 rounded-xl overflow-hidden shadow-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* 聊天头部 */}
          <div className={`p-4 border-b ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center mr-3">
                <i className="fa-solid fa-robot text-white text-xl"></i>
              </div>
              <div>
                <h2 className="font-bold">AI助手</h2>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>在线 · 正在聆听您的问题</p>
              </div>
            </div>
          </div>
          
          {/* 聊天内容 */}
          <div className="p-4 h-[500px] overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%] ${
                    message.isUser 
                      ? (isDark ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white')
                      : (isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800')
                  } p-4 rounded-lg`}>
                    <p>{message.text}</p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* 输入区域 */}
          <div className={`p-4 border-t ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
            <div className="flex gap-3">
              <div className="flex-grow">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="请输入您的问题..."
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 ${
                    isDark 
                      ? 'bg-gray-700 border border-gray-600 text-white focus:ring-blue-500' 
                      : 'bg-white border border-gray-300 text-gray-800 focus:ring-blue-500'
                  }`}
                />
              </div>
              <button
                onClick={toggleRecording}
                className={`p-3 rounded-full ${
                  isRecording
                    ? 'bg-red-500 text-white'
                    : (isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')
                } transition-colors`}
                aria-label={isRecording ? "停止录音" : "开始录音"}
              >
                <i className={`fa-solid ${isRecording ? 'fa-microphone-lines' : 'fa-microphone'}`}></i>
              </button>
              <button
                onClick={sendMessage}
                disabled={inputText.trim() === ''}
                className={`px-4 py-3 rounded-lg font-medium flex items-center gap-2 ${
                  inputText.trim() === ''
                    ? (isDark ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-200 text-gray-500 cursor-not-allowed')
                    : 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:opacity-90'
                } transition-opacity`}
              >
                <span>发送</span>
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 常见问题 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-4">常见问题</h2>
          <div className={`p-4 rounded-xl ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "排衙石的历史由来是什么？",
                "最佳游览时间是什么时候？",
                "排衙石有哪些独特的地质特征？",
                "门票价格是多少？",
                "怎么去排衙石最方便？",
                "有哪些推荐的游览路线？"
              ].map((question, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setInputText(question)}
                  className={`p-3 text-left rounded-lg ${
                    isDark ? 'bg-gray-700 hover:bg-gray-750' : 'bg-gray-50 hover:bg-gray-100'
                  } transition-colors`}
                >
                  <i className="fa-solid fa-question-circle text-blue-500 mr-2"></i>
                  {question}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* 页脚 */}
      <footer className={`mt-16 py-6 ${isDark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>排衙石AI助手 | 智能问答系统</p>
          <p className="text-sm mt-1">
            <i className="fa-solid fa-circle-info mr-1"></i>
            提示：语音输入功能需要浏览器支持并获取麦克风权限
          </p>
        </div>
      </footer>
    </div>
  );
}