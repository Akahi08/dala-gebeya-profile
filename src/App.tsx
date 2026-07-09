import { DalaHero } from "@/components/DalaHero";
import { DalaFeatures } from "@/components/DalaFeatures";
import { DalaMission } from "@/components/DalaMission";
import { DalaFAQ } from "@/components/DalaFAQ";
import { DalaProcess } from "@/components/DalaProcess";
import { Toaster } from "@/components/ui/sonner";
import { Sparkles, Mail, Github, Twitter } from "lucide-react";
import { toast } from "sonner";

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-10 rounded-xl bg-orange-500 flex items-center justify-center">
              <Sparkles className="size-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">DALA <span className="text-orange-500">GEBEYA</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#mission" className="hover:text-white transition-colors">Mission</a>
            <button 
              onClick={() => toast.success("Opening Dala Studio Beta soon!")}
              className="px-5 py-2.5 rounded-xl bg-white text-black font-bold hover:bg-orange-500 hover:text-white transition-all"
            >
              Get Access
            </button>
          </div>
        </div>
      </nav>

      <main>
        <DalaHero />
        <div id="features"><DalaFeatures /></div>
        <div id="process"><DalaProcess /></div>
        <div id="mission"><DalaMission /></div>
        <DalaFAQ />
      </main>

      {/* Footer */}
      <footer className="py-20 bg-zinc-950 border-t border-zinc-900 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <span className="text-xl font-black tracking-tighter">DALA <span className="text-orange-500">GEBEYA</span></span>
              <p className="text-zinc-500 mt-2 text-sm max-w-xs">Empowering the next generation of African tech entrepreneurs through AI.</p>
            </div>
            <div className="flex items-center gap-6">
              <Twitter className="size-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
              <Github className="size-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
              <Mail className="size-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
            </div>
            <p className="text-zinc-500 text-xs">© {new Date().getFullYear()} Gebeya Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      <Toaster position="bottom-right" theme="dark" closeButton />
    </div>
  );
}

export default App;
