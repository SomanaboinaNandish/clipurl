import { Link } from 'react-router-dom';
import { Share2, Terminal, ShieldCheck, Zap, Sparkles, Orbit } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen flex flex-col relative">
            {/* Animated Aurora Layers */}
            <div className="mesh-bg" />
            <div className="aurora">
                <div className="blob" style={{ top: '-10%', left: '-10%', background: 'linear-gradient(to right, #06b6d4, #3b82f6)' }} />
                <div className="blob" style={{ bottom: '-10%', right: '-10%', background: 'linear-gradient(to right, #a855f7, #ec4899)', animationDelay: '-5s' }} />
            </div>
            
            <div className="fixed top-8 left-0 w-full z-50 px-6">
                <div className="max-w-6xl mx-auto flex justify-center">
                    <header className="floating-capsule flex items-center gap-12">
                        <Link to="/" className="flex items-center gap-3 group">
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/20"
                            >
                                <Share2 className="text-white w-5 h-5" />
                            </motion.div>
                            <span className="text-xl font-black tracking-tighter">CLIP<span className="text-cyan-400">URL</span></span>
                        </Link>

                        <div className="h-6 w-px bg-white/10 hidden md:block" />

                        <nav className="hidden md:flex items-center gap-8">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                                Secure Lane
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                                <Orbit className="w-4 h-4 text-purple-400" />
                                P2P Mode
                            </div>
                        </nav>

                        <div className="h-6 w-px bg-white/10 hidden md:block" />

                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Ready</span>
                        </div>
                    </header>
                </div>
            </div>

            <main className="flex-1 relative z-10 pt-40 pb-24">
                <div className="max-w-7xl mx-auto px-6">
                    {children}
                </div>
            </main>

            <footer className="relative z-10 py-16 px-6">
                <div className="max-w-6xl mx-auto neo-glass p-12 flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="space-y-4 text-center md:text-left">
                        <h3 className="text-2xl font-black tracking-tighter italic">Think Offline. Share Local.</h3>
                        <p className="text-white/30 text-sm max-w-sm font-medium">
                            The definitive platform for secure, high-speed text sharing across local boundaries. No external servers, no footprints.
                        </p>
                    </div>
                    
                    <div className="flex gap-16">
                        <div className="flex flex-col gap-4">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">Architecture</span>
                            <div className="flex flex-col gap-2 text-sm font-bold text-white/20">
                                <span className="hover:text-white transition-colors cursor-default">Vite Fusion</span>
                                <span className="hover:text-white transition-colors cursor-default">SQLite Core</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-400">Security</span>
                            <div className="flex flex-col gap-2 text-sm font-bold text-white/20">
                                <span className="hover:text-white transition-colors cursor-default">Local-Only</span>
                                <span className="hover:text-white transition-colors cursor-default">Zero Log</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center mt-12 text-[10px] font-black uppercase tracking-[0.5em] text-white/10">
                    ClipURL Protocol v3.14 — Obsidian Edition
                </div>
            </footer>
        </div>
    );
}
