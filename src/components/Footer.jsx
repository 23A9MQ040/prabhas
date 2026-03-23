import { FiGithub, FiHeart, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20" style={{background:'rgba(10,10,15,0.9)',borderTop:'1px solid rgba(255,255,255,0.06)'}}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>P</div>
              <span className="text-xl font-bold neon-text">PRABHAS</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">The ultimate fan platform for Rebel Star Prabhas. Explore movies, scripts, OTT availability & more.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[{to:'/movies',l:'Movies'},{to:'/guest-appearances',l:'Cameos'},{to:'/news',l:'News'},{to:'/events',l:'Events'}].map(({to,l})=>(
                <Link key={to} to={to} className="block text-sm text-gray-500 hover:text-purple-400 transition-colors">{l}</Link>
              ))}
            </div>
          </div>

          {/* More */}
          <div>
            <h4 className="font-semibold text-white mb-4">More</h4>
            <div className="space-y-2">
              {[{to:'/gallery',l:'Gallery'},{to:'/fan-zone',l:'Fan Zone'},{to:'/login',l:'Login'}].map(({to,l})=>(
                <Link key={to} to={to} className="block text-sm text-gray-500 hover:text-purple-400 transition-colors">{l}</Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow</h4>
            <div className="flex gap-3">
              {[FiInstagram, FiTwitter, FiYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-500 hover:text-white transition-all" style={{background:'rgba(255,255,255,0.05)'}}>
                  <Icon size={18}/>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">© 2024 Prabhas Fan Platform. Made with <FiHeart className="inline text-red-500 mx-1"/> for fans.</p>
          <p className="text-xs text-gray-600">Powered by Spring Boot + React</p>
        </div>
      </div>
    </footer>
  );
}
