import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Activity, 
  Thermometer, 
  Zap, 
  Menu, 
  X, 
  ChevronRight, 
  Phone, 
  User, 
  MapPin, 
  Send,
  Circle,
  Globe,
  MessageCircle,
  Download,
  Settings
} from 'lucide-react';

// --- 数据源：基于 PDF 提取的参数 ---
const specsData = {
  '045': {
    title: 'ZNFT-045xx',
    cols: ['参数', '单位', '型号 - 8', '型号 - 13'],
    rows: [
      { name: '额定电流', unit: 'A', vals: ['5.9', '5.9'] },
      { name: '失速连续转矩 (温升105℃)', unit: 'Nm', vals: ['0.177', '0.288'] },
      { name: '额定转速', unit: 'rpm', vals: ['8000', '8000'] },
      { name: '电机常数', unit: 'Nm/√W', vals: ['0.0523', '0.0752'] },
      { name: '电机额定功率', unit: 'kW', vals: ['0.144', '0.233'] },
      { name: '定子外径', unit: 'mm', vals: ['45', '45'], highlight: true },
      { name: '转子内径', unit: 'mm', vals: ['22', '22'] },
      { name: '轴长 A', unit: 'mm', vals: ['16', '21'] },
      { name: '线电阻', unit: 'ohm', vals: ['0.44', '0.559'] },
      { name: '峰值转矩', unit: 'Nm', vals: ['0.52', '0.845'] },
    ]
  },
  '053': {
    title: 'ZNFT-053xx',
    cols: ['参数', '单位', '型号 - 8', '型号 - 13', '型号 - 24'],
    rows: [
      { name: '额定电流', unit: 'A', vals: ['9.4', '9.4', '9.4'] },
      { name: '失速连续转矩 (温升105℃)', unit: 'Nm', vals: ['0.27', '0.44', '0.81'] },
      { name: '额定转速', unit: 'rpm', vals: ['8000', '6400', '3800'] },
      { name: '电机常数', unit: 'Nm/√W', vals: ['0.064', '0.0943', '0.1452'] },
      { name: '电机额定功率', unit: 'kW', vals: ['0.226', '0.295', '0.322'] },
      { name: '定子外径', unit: 'mm', vals: ['53.5', '53.5', '53.5'], highlight: true },
      { name: '转子内径', unit: 'mm', vals: ['31.6', '31.6', '31.6'] },
      { name: '轴长 A', unit: 'mm', vals: ['16', '21', '32'] },
      { name: '线电阻', unit: 'ohm', vals: ['0.267', '0.329', '0.4652'] },
      { name: '峰值转矩', unit: 'Nm', vals: ['0.8', '1.3', '2.4'] },
    ]
  },
  '060': {
    title: 'ZNFT-060xx',
    cols: ['参数', '单位', '型号 - 8', '型号 - 13', '型号 - 24'],
    rows: [
      { name: '额定电流', unit: 'A', vals: ['12', '12', '12'] },
      { name: '失速连续转矩 (温升105℃)', unit: 'Nm', vals: ['0.402', '0.653', '1.2'] },
      { name: '额定转速', unit: 'rpm', vals: ['8000', '5400', '3000'] },
      { name: '电机常数', unit: 'Nm/√W', vals: ['0.089', '0.131', '0.195'] },
      { name: '电机额定功率', unit: 'kW', vals: ['0.336', '0.369', '0.376'] },
      { name: '定子外径', unit: 'mm', vals: ['60', '60', '60'], highlight: true },
      { name: '转子内径', unit: 'mm', vals: ['33', '33', '33'] },
      { name: '轴长 A', unit: 'mm', vals: ['16', '21', '32'] },
      { name: '线电阻', unit: 'ohm', vals: ['0.194', '0.2453', '0.358'] },
      { name: '峰值转矩', unit: 'Nm', vals: ['1.16', '1.9', '3.5'] },
    ]
  }
};

// --- 组件：导航栏 ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '首页', href: '#' },
    { name: '产品系列', href: '#products' },
    { name: '技术参数', href: '#specs' },
    { name: '关于我们', href: '#' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-white border-gray-200 shadow-sm py-2' : 'bg-white/95 border-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-700 rounded flex items-center justify-center text-white font-bold text-xl shadow-md">
              G
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-gray-900">智凝精控</span>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-red-700">Genius Control</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold text-gray-700 hover:text-red-700 transition-colors duration-300 uppercase tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-6 py-2 bg-red-700 text-white text-sm font-bold uppercase tracking-wider hover:bg-red-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 clip-path-button">
              联系报价
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 hover:text-red-700">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-red-100">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 border-l-4 border-transparent hover:border-red-600 text-base font-medium text-gray-700 hover:text-red-700 hover:bg-gray-50 transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- 组件：CSS 3D 电机模型 (红色工业版) ---
const MotorVisual = () => {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center perspective-1000">
      {/* Red Glow Effect */}
      <div className="absolute inset-0 bg-red-600 rounded-full blur-[80px] opacity-15 animate-pulse"></div>
      
      {/* Outer Stator Ring */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-[16px] border-gray-300 bg-slate-800 shadow-2xl flex items-center justify-center ring-4 ring-red-900/20 overflow-hidden">
        {/* Metallic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent rotate-45 pointer-events-none"></div>
        
        {/* Copper Windings (Darker industrial copper) */}
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-6 h-10 rounded-sm shadow-inner border border-yellow-900/30"
            style={{ 
              transform: `rotate(${i * 30}deg) translateY(-90px)`,
              background: 'linear-gradient(90deg, #854d0e 0%, #ca8a04 50%, #854d0e 100%)'
            }}
          />
        ))}

        {/* Inner Rotor (Spinning) */}
        <div className="w-40 h-40 bg-gray-100 rounded-full flex items-center justify-center border-[8px] border-gray-400 shadow-[inset_0_2px_10px_rgba(0,0,0,0.4)] animate-[spin_12s_linear_infinite]">
          <div className="w-32 h-32 bg-gray-200 rounded-full border-2 border-dashed border-gray-400 opacity-60"></div>
          {/* Rotor details */}
          <div className="absolute w-full h-1 bg-transparent flex justify-between px-2">
             <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
             <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
          </div>
          <div className="absolute h-full w-1 bg-transparent flex flex-col justify-between py-2">
             <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
             <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
          </div>
          <div className="absolute text-[10px] font-black text-slate-400 tracking-widest">ZNFT</div>
        </div>
      </div>

      {/* Floating Cards */}
      <div className="absolute top-8 right-0 animate-bounce" style={{ animationDuration: '3.5s' }}>
        <div className="bg-white/95 backdrop-blur border-l-4 border-red-600 px-4 py-2 shadow-lg flex items-center gap-2 text-slate-800 text-xs font-bold">
          <Thermometer size={14} className="text-red-600" /> 优异散热
        </div>
      </div>
      <div className="absolute bottom-10 left-0 animate-bounce" style={{ animationDuration: '4.5s' }}>
        <div className="bg-white/95 backdrop-blur border-l-4 border-red-600 px-4 py-2 shadow-lg flex items-center gap-2 text-slate-800 text-xs font-bold">
          <Zap size={14} className="text-red-600" /> 高转矩密度
        </div>
      </div>
    </div>
  );
};

// --- 组件：主页 ---
export default function App() {
  const [activeTab, setActiveTab] = useState('045');

  return (
    <div className="font-sans text-gray-900 bg-white scroll-smooth">
      <Navbar />

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 text-white">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-red-900/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center px-3 py-1 mb-6 text-xs font-bold tracking-widest uppercase bg-red-600/20 border border-red-500/50 text-red-400 rounded-sm">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
              GENIUS CONTROL 2025
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              无框力矩电机
              <span className="block text-gray-400 text-2xl md:text-3xl font-medium mt-2">ZNFT Series Frameless Torque Motor</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed border-l-4 border-red-700 pl-6">
              上万次的电机电磁方案迭代优化设计，更加正弦的气隙磁场。<br className="hidden md:block" />
              打造卓越的转矩密度与优异的散热性能。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#specs" className="px-8 py-4 bg-red-700 hover:bg-red-600 text-white font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-red-900/50 flex items-center justify-center gap-2">
                查看规格书 <ChevronRight size={18} />
              </a>
              <a href="#contact" className="px-8 py-4 bg-transparent border border-gray-600 hover:border-white text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-all flex items-center justify-center">
                定制咨询
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="flex-1 flex justify-center items-center">
            <MotorVisual />
          </div>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-red-700 font-black tracking-widest uppercase text-sm mb-3">核心优势 / CORE FEATURES</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">为什么选择智凝精控？</h3>
            <div className="w-16 h-1 bg-red-600 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Cpu className="w-8 h-8" />, title: '迭代优化设计', desc: '基于上万次的电机电磁方案迭代，确保结构与性能达到最优平衡。' },
              { icon: <Activity className="w-8 h-8" />, title: '正弦气隙磁场', desc: '更加正弦的气隙磁场设计，显著降低齿槽转矩，运行更平稳。' },
              { icon: <Thermometer className="w-8 h-8" />, title: '优异散热性能', desc: '优化的结构设计带来卓越的热传导效率，支持长时间高负载运行。' },
              { icon: <Zap className="w-8 h-8" />, title: '卓越转矩密度', desc: '小体积爆发大能量，在紧凑空间内提供同级领先的扭矩输出。' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-red-600 group">
                <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center text-gray-600 mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Product Showcase --- */}
      <section id="products" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 pb-6 border-b border-gray-100">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 border-l-4 border-red-600 pl-4">ZNFT 系列产品概览</h2>
              <p className="mt-2 pl-5 text-gray-500">满足不同应用场景的多样化尺寸选择</p>
            </div>
            <div className="hidden md:block mt-4 md:mt-0">
               <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium text-sm flex items-center gap-2 transition-colors">
                 <Download size={16} /> 下载产品手册
               </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['045xx', '053xx', '060xx', '076xx', '085xx', '105xx'].map((model, idx) => (
              <div key={idx} className="group relative bg-white border border-gray-200 hover:border-red-600 p-6 text-center transition-all duration-300 cursor-pointer overflow-hidden">
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] border-t-transparent border-r-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:text-red-600 transition-colors">
                  <Settings className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-red-700">ZNFT-{model}</h3>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">Frameless</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Technical Specs Tabs --- */}
      <section id="specs" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-4">
            <div className="w-2 h-10 bg-red-700"></div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">技术参数详情</h2>
              <p className="mt-1 text-gray-500 text-sm">ZNFT 系列典型规格参数表 (环境温度 25°C, 温升 105°C)</p>
            </div>
          </div>

          <div className="bg-white shadow-lg border-t-4 border-red-700">
            {/* Tab Headers */}
            <div className="flex border-b border-gray-200 bg-gray-50">
              {Object.keys(specsData).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`relative flex-1 py-5 px-4 text-center text-sm md:text-base font-bold transition-all whitespace-nowrap outline-none ${
                    activeTab === key
                      ? 'bg-white text-red-700 border-r border-l border-gray-200 -mb-px z-10'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {activeTab === key && <div className="absolute top-0 left-0 w-full h-1 bg-red-700"></div>}
                  {specsData[key].title}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-0 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {specsData[activeTab].cols.map((header, idx) => (
                      <th key={idx} className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider border-r border-gray-200 last:border-r-0">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {specsData[activeTab].rows.map((row, rIdx) => (
                    <tr key={rIdx} className={`hover:bg-red-50 transition-colors ${rIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-800 border-r border-gray-100">
                        {row.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono border-r border-gray-100">
                        {row.unit}
                      </td>
                      {row.vals.map((val, vIdx) => (
                        <td key={vIdx} className={`px-6 py-4 whitespace-nowrap text-sm font-mono border-r border-gray-100 ${row.highlight ? 'text-red-700 font-bold' : 'text-gray-700'}`}>
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="w-12 h-1 bg-red-600 mb-6"></div>
              <h2 className="text-4xl font-extrabold mb-6 leading-tight">
                联系我们<br />
                <span className="text-gray-400">获取定制化解决方案</span>
              </h2>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                无论是标准产品选型，还是特殊的定制化需求，我们的专家团队随时待命。请填写右侧表单或通过以下方式直接联系。
              </p>
              
              <div className="space-y-6 border-t border-gray-800 pt-8">
                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center flex-shrink-0 text-red-500 group-hover:bg-red-700 group-hover:text-white transition-all">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">联系人 / Contact</p>
                    <p className="text-xl font-bold text-white">唐女士</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center flex-shrink-0 text-red-500 group-hover:bg-red-700 group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">电话 / Tel</p>
                    <p className="text-xl font-bold font-mono tracking-wide text-white">138 2728 2491</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center flex-shrink-0 text-red-500 group-hover:bg-red-700 group-hover:text-white transition-all">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">展位 / Booth</p>
                    <p className="text-lg font-bold text-white">9号馆 9-A001展位</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded p-8 shadow-2xl text-gray-900 border-t-4 border-red-700">
              <h3 className="text-2xl font-bold mb-6">在线咨询</h3>
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("提交成功！我们将尽快联系您。"); }}>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">姓名</label>
                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-red-600 focus:ring-0 outline-none transition-all font-bold" placeholder="Name" />
                    </div>
                    <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">电话</label>
                    <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-red-600 focus:ring-0 outline-none transition-all font-bold" placeholder="Phone" />
                    </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">需求描述</label>
                  <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-red-600 focus:ring-0 outline-none transition-all resize-none" placeholder="请描述您的需求..."></textarea>
                </div>
                <button type="submit" className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 uppercase tracking-widest transition-all duration-300 flex justify-center items-center gap-2">
                  <Send size={18} /> 提交信息
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-black text-gray-500 py-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-700 rounded-sm flex items-center justify-center text-white font-bold text-sm">G</div>
            <div>
              <span className="text-lg font-bold text-white tracking-wider">智凝精控</span>
              <span className="ml-2 text-xs uppercase tracking-widest text-gray-600">Genius Control</span>
            </div>
          </div>
          <div className="text-sm">
            © 2025 智凝精控 Technology Co., Ltd. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><MessageCircle size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Globe size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
