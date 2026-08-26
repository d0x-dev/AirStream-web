import { useEffect, useState } from 'react';
import { Download, Code, Shield, FastForward, Palette, Moon, ArrowDownToLine, Headphones, Star, BadgeCheck, Smartphone, Monitor, FileText, History, Ban, X, Send, Languages, LifeBuoy } from 'lucide-react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [releaseInfo, setReleaseInfo] = useState({
    version: 'v1.0.0',
    date: 'Aug 26, 2026',
    downloadUrl: 'https://github.com/d0x-dev/AirStream/releases/download/v1.0.0/AirStream_v1.0.0_signed.apk',
    body: 'Loading latest release notes...'
  });

  useEffect(() => {
    fetch('https://api.github.com/repos/d0x-dev/AirStream/releases/latest')
      .then(res => res.json())
      .then(data => {
        if (data.tag_name) {
          const apkAsset = data.assets?.find((a: any) => a.name.endsWith('.apk'));
          setReleaseInfo({
            version: data.tag_name,
            date: new Date(data.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            downloadUrl: apkAsset ? apkAsset.browser_download_url : data.html_url,
            body: data.body || 'No release notes provided.'
          });
        }
      })
      .catch(err => console.error("Failed to fetch release info:", err));
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden bg-gray-50">
      
      {/* Top Header/Hero Wrapper with Brand Color */}
      <div className="bg-brand text-white rounded-b-[4rem] lg:rounded-b-[8rem] pb-24 lg:pb-32 relative">
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-6 md:px-12 xl:px-20 py-6 flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <img src="./logo.png" alt="AirStream Logo" className="w-10 h-10 object-contain drop-shadow-md" />
            <span className="text-2xl font-bold tracking-tight drop-shadow-sm">AirStream</span>
          </div>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#" className="hover:text-white/80 transition">Home</a>
            <a href="#features" className="hover:text-white/80 transition">Features</a>
            <a href="#preview" className="hover:text-white/80 transition">Preview</a>
            <a href="#developers" className="hover:text-white/80 transition">Team</a>
            <a href="https://github.com/d0x-dev/AirStream" className="hover:text-white/80 transition">GitHub</a>
          </div>

          <a 
            href={releaseInfo.downloadUrl}
            className="hidden md:inline-flex border border-white px-6 py-2 rounded-md font-medium hover:bg-white hover:text-brand transition"
          >
            Get It Now
          </a>
        </motion.nav>

        <main className="container mx-auto px-6 mt-8 md:mt-12 lg:flex lg:items-center relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInLeft}
            className="lg:w-1/2 z-10 relative flex flex-col items-start text-left lg:-mt-16 lg:ml-8 xl:ml-16"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
              A Beautiful, Private<br />YouTube Client.
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-10 max-w-lg leading-relaxed">
              AirStream delivers an entirely ad-free, deeply polished video viewing experience. Built with privacy in mind and utilizing the Piped API, it completely eliminates tracking and ads while offering a beautiful, modern, iOS-style interface.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href={releaseInfo.downloadUrl}
                className="bg-white text-brand px-8 py-4 rounded-md font-bold flex items-center justify-center hover:bg-gray-100 transition shadow-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download APK
              </a>
              <a 
                href="https://github.com/d0x-dev/AirStream"
                className="border border-white text-white px-8 py-4 rounded-md font-bold flex items-center justify-center hover:bg-white/10 transition"
              >
                <Code className="w-5 h-5 mr-2" />
                View Source
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInRight}
            transition={{ delay: 0.2 }}
            className="lg:w-1/2 relative flex justify-center lg:justify-center lg:pl-12 mt-12 lg:mt-0"
          >
            <img 
              src="./hero.png" 
              alt="AirStream App Preview" 
              className="w-full max-w-2xl xl:max-w-3xl object-contain drop-shadow-2xl -mt-8 lg:-mt-24 lg:-mr-16"
            />
          </motion.div>
        </main>
      </div>

      {/* Features Section */}
      <section id="features" className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Everything You Need. <br/><span className="text-brand">Nothing You Don't.</span></h2>
            <p className="text-lg text-gray-600">AirStream was built from the ground up to provide the ultimate viewing experience. We stripped away the bloat and added the features that matter.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Zero Ads & Tracking", desc: "Enjoy uninterrupted playback. No YouTube ads, no tracking scripts, no bloat. Total privacy." },
              { icon: FastForward, title: "SponsorBlock", desc: "Automatically skip sponsor segments, intros, and outros so you only watch the content you want." },
              { icon: Palette, title: "Stunning UI/UX", desc: "A massive design overhaul featuring gorgeous iOS-style grouped cards and smooth animations." },
              { icon: Headphones, title: "Background Play", desc: "Listen to music and podcasts with your screen off, effortlessly saving your battery life." },
              { icon: ArrowDownToLine, title: "Offline Downloads", desc: "Save your favorite videos and audio locally directly to your device for offline listening anytime." },
              { icon: Moon, title: "Dynamic Theming", desc: "Full support for beautiful Dark, Light, and Pitch Black modes, adapting perfectly to your system." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
                className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100"
              >
                <div className="w-16 h-16 bg-orange-100 text-brand rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Previews Section */}
      <section id="preview" className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">A Flawless Interface</h2>
            <p className="text-lg text-gray-600">Take a peek inside. AirStream is built with a card-based interface tailored for absolute visual perfection.</p>
          </motion.div>
          
          <div className="flex flex-col lg:flex-row justify-center gap-8 items-center">
            {[
              "https://github.com/user-attachments/assets/f667b7d6-28f4-4a13-8815-a41a8a75b1a6",
              "https://github.com/user-attachments/assets/fb1a6c51-c922-4b3c-84c3-af087ac85cdc",
              "https://github.com/user-attachments/assets/57be9c28-dae7-46f6-9c1d-a622d822e147"
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 50 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15, type: "spring" } }
                }}
                className="bg-white p-2 md:p-3 rounded-[2rem] shadow-xl overflow-hidden transform hover:-translate-y-2 transition duration-300 h-[20rem] lg:h-[24rem] xl:h-[28rem] max-w-full"
              >
                <img src={img} alt="App Screen" className="w-auto max-w-full h-full object-contain rounded-2xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Open Source & Developer Card */}
      <section id="developers" className="py-24 bg-gray-50 flex justify-center overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Section Header */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Meet the Developers</h2>
            <p className="text-lg text-gray-600">The passionate team behind AirStream working hard to bring you the best open-source media experience.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
            className="bg-brand rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between shadow-2xl"
          >
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
              className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12"
            >
              <div className="bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full inline-block mb-6 uppercase tracking-wider">
                Community Driven
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Open Source at its Heart</h2>
              <p className="text-white/90 text-lg leading-relaxed mb-10 max-w-lg">
                AirStream is built by privacy lovers for privacy lovers. Contribute, customize, and help us build the best open-source YouTube client for Android.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a href="https://github.com/d0x-dev/AirStream" className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center hover:bg-gray-200 transition">
                  <Star className="w-5 h-5 mr-2" /> Star on GitHub
                </a>
                <a href="https://github.com/d0x-dev/AirStream/blob/main/LICENSE" className="border border-white/40 text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition">
                  GPL-3.0
                </a>
              </div>
            </motion.div>

            <div className="lg:w-[45%] flex flex-col space-y-4">
              <motion.a 
                href="https://github.com/d0x-dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-black/20 rounded-[1.5rem] p-4 flex items-center hover:bg-black/30 transition border border-transparent hover:border-white/10 group cursor-pointer"
              >
                <img src="https://avatars.githubusercontent.com/u/218248866" alt="Darkboy" className="w-14 h-14 rounded-full object-cover mr-4" />
                <div>
                  <div className="flex items-center text-white font-bold text-lg mb-0.5 group-hover:text-brand transition">
                    Darkboy <BadgeCheck className="w-5 h-5 ml-1.5 text-[#FFD700]" />
                  </div>
                  <div className="text-white/70 text-sm font-medium">Lead Developer</div>
                </div>
              </motion.a>

              <motion.a 
                href="https://github.com/drkvenom786" 
                target="_blank" 
                rel="noopener noreferrer" 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-black/20 rounded-[1.5rem] p-4 flex items-center hover:bg-black/30 transition border border-transparent hover:border-white/10 group cursor-pointer"
              >
                <img src="https://avatars.githubusercontent.com/u/241423835" alt="Venom" className="w-14 h-14 rounded-full object-cover mr-4" />
                <div>
                  <div className="flex items-center text-white font-bold text-lg mb-0.5 group-hover:text-brand transition">
                    VENOM <BadgeCheck className="w-5 h-5 ml-1.5 text-[#FFD700]" />
                  </div>
                  <div className="text-white/70 text-sm font-medium">UI/UX Specialist</div>
                </div>
              </motion.a>

              <motion.a 
                href="https://github.com/d0x-dev/AirStream/releases/latest" 
                target="_blank" 
                rel="noopener noreferrer" 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-black/20 rounded-[1.5rem] p-4 flex items-center hover:bg-black/30 transition border border-transparent hover:border-white/10 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center mr-4">
                  <BadgeCheck className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center text-white font-bold text-lg mb-0.5">
                    Latest Stable Version
                  </div>
                  <div className="text-white/70 text-sm font-medium">{releaseInfo.version} (Latest Release)</div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Downloads Section */}
      <section id="downloads" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Downloads</h2>
            <p className="text-gray-600 text-lg">Download the latest official release of AirStream for your operating system.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Android Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand rounded-[2rem] p-8 md:p-10 border border-transparent shadow-[0_20px_50px_rgba(255,100,109,0.2)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start mb-6">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white mr-5 flex-shrink-0">
                    <Smartphone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">Android</h3>
                    <p className="text-white/80">Download the latest stable Android build.</p>
                  </div>
                </div>

                <div className="flex space-x-3 mb-8">
                  <div className="bg-white/20 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">
                    Stable Build
                  </div>
                  <div className="bg-black/20 text-white/90 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">
                    {releaseInfo.version}
                  </div>
                </div>

                <div className="flex space-x-6 mb-10 text-sm font-medium">
                  <button onClick={() => setIsChangelogOpen(true)} className="flex items-center text-white/90 hover:text-white transition cursor-pointer"><FileText className="w-4 h-4 mr-2" /> View Changelog</button>
                  <button onClick={() => setIsModalOpen(true)} className="flex items-center text-white/90 hover:text-white transition cursor-pointer">
                    <History className="w-4 h-4 mr-2" /> Previous Versions
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center">
                <a href={releaseInfo.downloadUrl} className="bg-white text-brand px-8 py-3.5 rounded-xl font-bold flex items-center justify-center hover:bg-gray-50 transition w-full sm:w-auto shadow-lg">
                  <Download className="w-5 h-5 mr-2" /> Download APK
                </a>
                <span className="text-white/70 text-sm mt-4 sm:mt-0 sm:ml-5 text-center sm:text-left font-medium">Requires Android 6.0+</span>
              </div>
            </motion.div>

            {/* Windows Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand/90 rounded-[2rem] p-8 md:p-10 border border-transparent shadow-[0_20px_50px_rgba(255,100,109,0.15)] flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 2px, transparent 2px, transparent 12px)' }}></div>
              
              <div className="relative z-10">
                <div className="flex items-start mb-6 opacity-80">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-white/70 mr-5 flex-shrink-0">
                    <Monitor className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white/80 mb-1">Windows</h3>
                    <p className="text-white/60">Development is currently closed.</p>
                  </div>
                </div>

                <div className="flex space-x-3 mb-8 opacity-80">
                  <div className="bg-black/10 text-white/60 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">
                    Closed
                  </div>
                  <div className="bg-black/10 text-white/60 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">
                    Not Available
                  </div>
                </div>

                <div className="flex space-x-6 mb-10 text-sm font-medium opacity-60">
                  <span className="flex items-center text-white/50 cursor-not-allowed">
                    <FileText className="w-4 h-4 mr-2" /> View Changelog
                  </span>
                  <span className="flex items-center text-white/50 cursor-not-allowed">
                    <History className="w-4 h-4 mr-2" /> Previous Versions
                  </span>
                </div>
              </div>

              <div className="relative z-10 w-full">
                <div className="bg-black/10 text-white/50 w-full rounded-xl py-3.5 flex items-center justify-center font-bold cursor-not-allowed">
                  <Ban className="w-5 h-5 mr-2" /> Not Available
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

            {/* Changelog Modal */}
      {isChangelogOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-[#1a1b1e] border border-gray-800 rounded-[2rem] w-full max-w-3xl p-6 lg:p-8 relative shadow-2xl flex flex-col max-h-[85vh]"
          >
            <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
              <div className="text-white font-medium text-lg">
                Changelog
              </div>
              <button onClick={() => setIsChangelogOpen(false)} className="text-gray-400 hover:text-white transition border border-gray-700 p-1.5 rounded-full hover:bg-gray-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto pr-4 custom-scrollbar flex-1 text-gray-300 text-sm leading-relaxed">
              <div className="text-gray-300 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:text-white [&>h1]:mb-6 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-8 [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:text-white [&>h3]:mt-6 [&>h3]:mb-3 [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-6 [&>ul>li]:mb-2 [&>hr]:border-gray-800 [&>hr]:my-6 [&>strong]:text-white [&>em]:text-gray-400">
                <ReactMarkdown>{releaseInfo.body}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Previous Versions Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-[#1a1b1e] border border-gray-800 rounded-3xl w-full max-w-2xl p-6 lg:p-8 relative shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
              <div className="flex items-center text-white font-bold text-lg">
                <Smartphone className="w-5 h-5 mr-3 text-gray-400" />
                Previous Versions for Android (.apk)
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition bg-[#25262b] p-2 rounded-full hover:bg-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              <div className="bg-[#25262b] rounded-2xl p-5 border border-gray-800/50">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="bg-gray-700/50 text-gray-200 px-3 py-1 rounded-full text-xs font-bold tracking-wide">{releaseInfo.version}</span>
                    <span className="text-gray-400 text-sm font-medium">{releaseInfo.date}</span>
                  </div>
                  <span className="text-gray-500 text-sm font-medium">Latest Release</span>
                </div>
                
                <p className="text-gray-300 text-sm mb-6 line-clamp-2">{releaseInfo.body.split('\n')[0].replace('# ', '')}</p>
                
                <div className="flex flex-wrap gap-3">
                  <a href={releaseInfo.downloadUrl} className="bg-orange-400/90 hover:bg-orange-400 text-black px-4 py-2 rounded-full font-bold text-sm flex items-center transition">
                    <Download className="w-4 h-4 mr-2" />
                    Download APK
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#111215] text-gray-400 py-16 border-t border-gray-800/50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12">
            
            {/* Left Side */}
            <div className="mb-8 lg:mb-0">
              <h2 className="text-2xl font-black text-white mb-2">AirStream</h2>
              <p className="text-sm font-medium text-gray-500 mb-1">
                &copy; {new Date().getFullYear()} <span className="text-gray-300">DarkBoy</span> & <span className="text-gray-300">VENOM</span>. All Rights Reserved.
              </p>
              <p className="text-sm font-medium text-gray-500">
                Designed by <a href="https://darkxvenom.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-brand transition underline decoration-gray-700 underline-offset-4">DXV Studios</a>
              </p>
            </div>

            {/* Right Side - Pills */}
            <div className="flex flex-wrap gap-3">
              <a href="https://github.com/d0x-dev" target="_blank" className="bg-[#1c1d22] hover:bg-[#25262b] text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center transition border border-gray-800/50">
                <Smartphone className="w-4 h-4 mr-2" /> Dev
              </a>
              <a href="https://github.com/d0x-dev/AirStream" target="_blank" className="bg-[#1c1d22] hover:bg-[#25262b] text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center transition border border-gray-800/50">
                <Code className="w-4 h-4 mr-2" /> Source Code
              </a>
              <a href="https://github.com/d0x-dev/AirStream/blob/main/LICENSE" target="_blank" className="bg-[#1c1d22] hover:bg-[#25262b] text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center transition border border-gray-800/50">
                <FileText className="w-4 h-4 mr-2" /> License
              </a>
              <a href="#" className="bg-[#1c1d22] hover:bg-[#25262b] text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center transition border border-gray-800/50">
                <Send className="w-4 h-4 mr-2" /> Telegram
              </a>
              <a href="#" className="bg-[#1c1d22] hover:bg-[#25262b] text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center transition border border-gray-800/50">
                <Languages className="w-4 h-4 mr-2" /> Crowdin
              </a>
              <a href="#" className="bg-[#1c1d22] hover:bg-[#25262b] text-gray-300 px-4 py-2 rounded-full text-sm font-medium flex items-center transition border border-gray-800/50">
                <LifeBuoy className="w-4 h-4 mr-2" /> Support
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800/60 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium">
            <p className="text-gray-500 mb-4 md:mb-0">
              Licensed under GNU General Public License v3.0 Open Source License.
            </p>
            <div className="flex space-x-6">
              <a href="#features" className="text-gray-500 hover:text-gray-300 transition">Features</a>
              <a href="#downloads" className="text-gray-500 hover:text-gray-300 transition">Downloads</a>
              <a href="https://github.com/d0x-dev/AirStream" className="text-gray-500 hover:text-gray-300 transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;