import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Copy, Check, FileText, AlertCircle, Loader2, Calendar, EyeOff, ShieldCheck, ArrowLeft, Terminal, Zap, ShieldAlert } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { getSnippet, verifySnippet } from '../api';

export default function View() {
    const { id } = useParams();
    const [snippet, setSnippet] = useState(null);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [verifying, setVerifying] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        fetchSnippet();
    }, [id]);

    const fetchSnippet = async () => {
        try {
            const { data } = await getSnippet(id);
            setSnippet(data);
        } catch (err) {
            setError(err.response?.data?.error || 'Transmission Corrupted');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setVerifying(true);
        setError('');
        try {
            const { data } = await verifySnippet(id, password);
            setSnippet(prev => ({ ...prev, content: data.content }));
        } catch (err) {
            setError('Access Key Invalid');
        } finally {
            setVerifying(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(snippet.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-56">
                <div className="w-24 h-24 border-8 border-purple-500/10 border-t-purple-500 rounded-full animate-spin mb-10" />
                <p className="text-purple-400 font-black tracking-[0.6em] uppercase text-[10px]">Filtering Pulse</p>
            </div>
        );
    }

    if (error && !snippet) {
        return (
            <div className="max-w-md mx-auto text-center py-32">
                <div className="w-32 h-32 bg-red-500/10 text-red-500 rounded-[3rem] flex items-center justify-center mx-auto mb-12 border border-red-500/20 shadow-2xl shadow-red-500/20 transform -rotate-6">
                    <ShieldAlert className="w-16 h-16" />
                </div>
                <h2 className="text-5xl font-black mb-6 tracking-tighter text-white">Signal Lost</h2>
                <p className="text-white/30 mb-12 text-xl font-bold leading-relaxed uppercase tracking-widest">{error}</p>
                <Link to="/" className="btn-primary inline-flex items-center gap-4 text-sm px-10">
                    <ArrowLeft className="w-6 h-6" />
                    Reset System
                </Link>
            </div>
        );
    }

    const isLocked = snippet.hasPassword && !snippet.content;

    return (
        <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
                {isLocked ? (
                    <motion.div
                        key="locked"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        className="max-w-xl mx-auto glass glass-tint-purple p-16 text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
                        <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-10 border border-white/10 shadow-2xl shadow-purple-500/40">
                            <Lock className="w-12 h-12" />
                        </div>
                        <h2 className="text-4xl font-black mb-4 tracking-tighter">Signal Locked</h2>
                        <p className="text-white/30 mb-12 font-bold uppercase tracking-widest text-xs">Encryption Layer Alpha Active</p>
                        
                        <form onSubmit={handleVerify} className="space-y-8">
                            <div className="relative group">
                                <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/10 group-focus-within:text-cyan-400 transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="input-field w-full pl-16 text-2xl font-black tracking-[0.5em] text-center"
                                    required
                                    autoFocus
                                />
                            </div>
                            {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 font-black uppercase tracking-widest text-xs">{error}</motion.p>}
                            <button
                                type="submit"
                                disabled={verifying}
                                className="btn-primary w-full h-20 flex items-center justify-center gap-4 text-xl uppercase tracking-tighter"
                            >
                                {verifying ? <Loader2 className="w-8 h-8 animate-spin" /> : <>
                                    <Zap className="w-6 h-6" />
                                    <span>Decrypt Now</span>
                                </>}
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-12 mb-12">
                            <div className="space-y-4">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-[1.5rem] bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center border border-white/10 shadow-2xl shadow-cyan-500/20">
                                        <FileText className="w-7 h-7 text-white" />
                                    </div>
                                    <h1 className="text-6xl font-black tracking-tighter">Transmission</h1>
                                </div>
                                <div className="flex flex-wrap items-center gap-8">
                                    <div className="flex items-center gap-3 text-white/30 text-xs font-black uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/5">
                                        <Calendar className="w-4 h-4 text-cyan-400" />
                                        Captured: {new Date(snippet.created_at).toLocaleString()}
                                    </div>
                                    {snippet.one_time && (
                                        <div className="flex items-center gap-3 text-pink-400 text-xs font-black uppercase tracking-widest bg-pink-500/10 px-4 py-2 rounded-full border border-pink-500/20">
                                            <EyeOff className="w-4 h-4" />
                                            Volatile Pulse Active
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex gap-6 w-full xl:w-auto">
                                <button
                                    onClick={handleCopy}
                                    className="flex-1 xl:flex-none btn-primary flex items-center justify-center gap-4 py-5 px-10 text-lg uppercase tracking-tighter shadow-2xl"
                                >
                                    {copied ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                                    {copied ? 'Captured' : 'Grab Data'}
                                </button>
                                <Link to="/" className="p-5 bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center group hover:bg-white/10 hover:border-cyan-500/30 transition-all shadow-xl">
                                    <Terminal className="w-8 h-8 text-white/20 group-hover:text-cyan-400 transition-colors" />
                                </Link>
                            </div>
                        </div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="glass glass-tint-blue p-12 relative group markdown-body shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)]"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Rainbow className="w-32 h-32 text-white" />
                            </div>
                            <ReactMarkdown
                                components={{
                                    code({ node, inline, className, children, ...props }) {
                                        const match = /language-(\w+)/.exec(className || '');
                                        return !inline && match ? (
                                            <SyntaxHighlighter
                                                style={atomDark}
                                                language={match[1]}
                                                PreTag="div"
                                                {...props}
                                            >
                                                {String(children).replace(/\n$/, '')}
                                            </SyntaxHighlighter>
                                        ) : (
                                            <code className={className} {...props}>
                                                {children}
                                            </code>
                                        );
                                    }
                                }}
                            >
                                {snippet.content}
                            </ReactMarkdown>
                        </motion.div>

                        <div className="mt-20 flex flex-col items-center">
                            <div className="text-[10px] font-black text-white/10 uppercase tracking-[0.5em] mb-10">Neural Path Verification</div>
                            <div className="flex gap-3">
                                {[...Array(12)].map((_, i) => (
                                    <motion.div 
                                        key={i} 
                                        animate={{ 
                                            opacity: [0.1, 0.4, 0.1],
                                            scale: [1, 1.2, 1]
                                        }}
                                        transition={{ 
                                            duration: 2, 
                                            delay: i * 0.1, 
                                            repeat: Infinity 
                                        }}
                                        className={`w-3 h-3 rounded-full ${i % 3 === 0 ? 'bg-cyan-500' : i % 3 === 1 ? 'bg-purple-500' : 'bg-pink-500'} blur-[1px]`} 
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
