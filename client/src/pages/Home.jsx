import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Lock, Clock, ArrowRight, Loader2, Zap, Shield, Sparkles, Rainbow, Keyboard, Settings2 } from 'lucide-react';
import { createSnippet } from '../api';

export default function Home() {
    const [content, setContent] = useState('');
    const [password, setPassword] = useState('');
    const [expiry, setExpiry] = useState('');
    const [oneTime, setOneTime] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        try {
            const { data } = await createSnippet({
                content,
                password: password || null,
                expires_at: expiry ? new Date(Date.now() + parseInt(expiry) * 60000).toISOString() : null,
                one_time: oneTime
            });
            navigate(`/result/${data.id}`);
        } catch (error) {
            console.error(error);
            alert('Failed to create snippet');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 items-stretch min-h-[70vh]">
                
                {/* Left Side: Large Input Pane */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex-1 neo-glass p-12 flex flex-col relative group overflow-hidden"
                >
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full group-focus-within:bg-cyan-500/20 transition-all duration-700" />
                    
                    <div className="relative z-10 flex items-center justify-between mb-10">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white/5 rounded-[1.5rem] flex items-center justify-center border border-white/10 group-focus-within:border-cyan-500/30 transition-all">
                                <Keyboard className="w-7 h-7 text-cyan-400" />
                            </div>
                            <div className="flex flex-col">
                                <h2 className="text-3xl font-black tracking-tighter">Compose</h2>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Data Entry Terminal</span>
                            </div>
                        </div>
                        <div className="px-6 py-2 bg-black/40 rounded-full border border-white/5 text-[10px] font-black uppercase tracking-widest text-white/30">
                            {content.length} Blocks
                        </div>
                    </div>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Drop your thoughts, code, or data here..."
                        className="flex-1 w-full bg-transparent outline-none resize-none text-2xl font-bold text-white/90 placeholder:text-white/5 leading-snug relative z-10 scrollbar-hide"
                        required
                    />
                </motion.div>

                {/* Right Side: Control Center */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:w-[450px] space-y-8 flex flex-col justify-between"
                >
                    <div className="neo-glass p-10 space-y-10 tilt-card">
                        <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                            <Settings2 className="w-6 h-6 text-purple-400" />
                            <h3 className="text-xl font-black tracking-tighter uppercase">Parameters</h3>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 px-2">Access Key</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="input-neo w-full"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 px-2">Duration</label>
                                <select
                                    value={expiry}
                                    onChange={(e) => setExpiry(e.target.value)}
                                    className="input-neo w-full appearance-none cursor-pointer"
                                >
                                    <option value="">Indefinite</option>
                                    <option value="10">10 Minutes</option>
                                    <option value="60">1 Hour</option>
                                    <option value="1440">24 Hours</option>
                                </select>
                            </div>
                        </div>

                        <div 
                            onClick={() => setOneTime(!oneTime)}
                            className={`flex items-center justify-between p-6 rounded-[2rem] cursor-pointer transition-all ${oneTime ? 'bg-pink-500/10 border border-pink-500/30 shadow-[0_0_40px_rgba(236,72,153,0.1)]' : 'bg-white/5 border border-white/5 hover:border-white/10'}`}
                        >
                            <div className="flex flex-col gap-1">
                                <span className={`font-black uppercase text-xs tracking-widest ${oneTime ? 'text-pink-400' : 'text-white/40'}`}>Auto-Purge</span>
                                <span className="text-[10px] font-bold text-white/10 italic">One-time read mode</span>
                            </div>
                            <div className={`toggle-switch ${oneTime ? 'toggle-active' : ''}`}>
                                <div className="toggle-thumb" />
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={loading || !content.trim()}
                        className="group relative overflow-hidden h-28 rounded-[2.5rem] bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 p-px transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 animate-pulse opacity-20" />
                        <div className="relative h-full w-full bg-[#050505] rounded-[2.4rem] flex items-center justify-center gap-4 group-hover:bg-transparent transition-colors duration-500">
                            {loading ? (
                                <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                            ) : (
                                <>
                                    <span className="text-2xl font-black uppercase tracking-tighter italic">Execute Sync</span>
                                    <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform duration-500" />
                                </>
                            )}
                        </div>
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
