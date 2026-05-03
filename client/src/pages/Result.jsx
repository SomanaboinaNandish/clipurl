import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, ExternalLink, ArrowLeft, Download, Wifi, WifiOff, Globe, Share2, Sparkles, Rainbow, Box, Zap } from 'lucide-react';
import { getInfo, getSnippet } from '../api';

export default function Result() {
    const { id } = useParams();
    const [copied, setCopied] = useState(false);
    const [serverInfo, setServerInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [snippetContent, setSnippetContent] = useState('');
    const [qrMode, setQrMode] = useState('link'); // 'link' or 'text'

    useEffect(() => {
        Promise.all([
            getInfo().then(res => setServerInfo(res.data)),
            getSnippet(id).then(res => setSnippetContent(res.data.content))
        ]).finally(() => setLoading(false));
    }, [id]);

    const shareUrl = `${window.location.origin}/v/${id}`;
    const qrValue = qrMode === 'link' ? shareUrl : snippetContent;

    const handleCopy = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const downloadQR = () => {
        const svg = document.querySelector("#qr-code-svg");
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = `clipurl-${id}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };
        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-40">
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-24 h-24 border-4 border-cyan-500/10 border-t-cyan-500 rounded-full mb-8"
                />
                <p className="text-cyan-400 font-black tracking-[0.6em] uppercase text-[10px]">Assembling Signal</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                
                {/* Left Side: QR Hub */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 text-center"
                >
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-500 blur-[150px] opacity-30 animate-pulse" />
                        <div className="relative neo-glass p-16 space-y-10 group-hover:scale-[1.02] transition-transform duration-700">
                            <div className="flex p-2 bg-black/40 rounded-full gap-2 border border-white/5 w-fit mx-auto">
                                <button 
                                    onClick={() => setQrMode('link')}
                                    className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${qrMode === 'link' ? 'bg-accent text-white shadow-xl shadow-accent/20' : 'text-white/20 hover:text-white/40'}`}
                                >
                                    Digital Link
                                </button>
                                <button 
                                    onClick={() => setQrMode('text')}
                                    className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${qrMode === 'text' ? 'bg-accent text-white shadow-xl shadow-accent/20' : 'text-white/20 hover:text-white/40'}`}
                                >
                                    Physical Data
                                </button>
                            </div>

                            <div className="bg-white p-8 rounded-[3.5rem] w-fit mx-auto shadow-[0_0_100px_rgba(255,255,255,0.1)] group-hover:rotate-3 transition-transform duration-1000">
                                <QRCodeSVG 
                                    id="qr-code-svg"
                                    value={qrValue} 
                                    size={280} 
                                    level="M" 
                                    includeMargin={false}
                                />
                            </div>

                            {qrMode === 'text' && (
                                <div className="text-cyan-400 font-black uppercase tracking-tighter text-sm flex items-center justify-center gap-2">
                                    <Zap className="w-4 h-4 fill-cyan-400" />
                                    Air-Gap Sync Enabled
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Deployment Info */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:w-[450px] space-y-10"
                >
                    <div className="space-y-4">
                        <div className="w-20 h-20 bg-green-500/10 rounded-[1.5rem] flex items-center justify-center border border-green-500/20">
                            <Check className="w-10 h-10 text-green-500" />
                        </div>
                        <h1 className="text-5xl font-black tracking-tighter">Sync <br /><span className="text-cyan-400">Complete.</span></h1>
                        <p className="text-white/30 font-medium text-lg leading-relaxed">
                            Your secure transmission is broadcasted across the local node. 
                            Choose your delivery method.
                        </p>
                    </div>

                    <div className="neo-glass p-8 space-y-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 px-2">Global Access Pointer</label>
                            <div className="flex gap-4">
                                <div className="input-neo flex-1 flex items-center text-sm font-mono text-cyan-400 truncate overflow-hidden bg-black/60 border-white/10">
                                    {shareUrl}
                                </div>
                                <button
                                    onClick={handleCopy}
                                    className="p-5 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors"
                                >
                                    {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                            <button
                                onClick={downloadQR}
                                className="flex items-center justify-center gap-3 p-5 bg-white/5 border border-white/10 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                            >
                                <Download className="w-5 h-5 text-cyan-400" />
                                Extract QR
                            </button>
                            <a
                                href={shareUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 p-5 bg-accent text-white rounded-3xl text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-accent/20 hover:scale-105 transition-all"
                            >
                                <ExternalLink className="w-5 h-5" />
                                Teleport
                            </a>
                        </div>
                    </div>

                    <Link to="/" className="inline-flex items-center gap-4 text-white/20 hover:text-white transition-all font-black uppercase tracking-[0.2em] text-[10px] group">
                        <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-all">
                            <ArrowLeft className="w-5 h-5" />
                        </div>
                        Reset Transmission
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
