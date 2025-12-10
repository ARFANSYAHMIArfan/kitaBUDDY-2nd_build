import React, { useState, useEffect } from 'react';
import { AppView, MenuItem } from './types';
import Button from './components/Button';
import MenuCard from './components/MenuCard';
import Layout from './components/Layout';
import { generateBudiResponse } from './services/geminiService';
import { 
  BookOpen, Tv, ShieldCheck, Music, Gamepad2, Image as ImageIcon, 
  Smile, Globe, Share2, MessageCircle, Gavel, Phone, LogOut, Heart,
  FileText, Users, Send, ThumbsUp, AlertTriangle
} from 'lucide-react';

// --- Sub-components ---

const LandingPage = ({ onStart }: { onStart: () => void }) => (
  <div className="min-h-screen flex items-center justify-center p-4">
    <div className="bg-paper w-full max-w-md p-8 rounded-sm shadow-xl relative rotate-1 border border-stone-200">
       {/* Tape */}
      <div className="absolute -top-4 left-4 w-32 h-10 bg-cork/60 shadow-md -rotate-6 backdrop-blur-sm z-10"></div>
      
      {/* Content */}
      <div className="border-b border-stone-300 pb-2 mb-6 flex justify-between items-end">
        <div className="w-16 h-16 bg-white rounded-full border-2 border-stone-800 flex items-center justify-center overflow-hidden">
           <span className="font-hand font-bold text-2xl text-wood">KITA</span>
        </div>
        <div className="font-hand text-stone-400">#001</div>
      </div>

      <h1 className="font-sans text-4xl font-black text-coffee mb-2">KITABUDDY:</h1>
      <h2 className="font-sans text-3xl font-black text-coffee mb-6 border-b-4 border-wood inline-block">#JOMCEGAHBULI</h2>

      <div className="space-y-4 text-center">
        <div className="bg-[#f0efeb] p-4 rounded-lg transform -rotate-2 shadow-md border-l-4 border-wood my-8">
           <div className="w-4 h-4 rounded-full bg-red-300 absolute -top-2 left-1/2 -translate-x-1/2 shadow-sm"></div>
           <p className="font-hand text-2xl font-bold text-wood">
             AYUH! PENCEGAHAN BULI BERMULA DI SINI!
           </p>
        </div>

        <div className="flex flex-col items-center gap-2 mt-8">
          <div className="bg-wood px-6 py-2 rounded-t-xl w-32 mx-auto -mb-2 z-0 opacity-80"></div>
          <Button onClick={onStart} className="w-full z-10 text-2xl py-4 bg-school-yellow border-coffee text-coffee">
             Mari Mulakan
          </Button>
          <span className="font-hand text-lg text-stone-500 rotate-6 ml-24">Klik Di Sini ! ⤶</span>
        </div>
      </div>
    </div>
  </div>
);

const LoginPage = ({ onLogin }: { onLogin: () => void }) => (
  <div className="min-h-screen flex items-center justify-center p-4">
     <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-2xl relative border-8 border-paper">
        {/* Ring binder holes */}
        <div className="absolute -top-6 left-0 w-full flex justify-around px-8">
            {[1,2,3,4,5,6].map(i => (
                <div key={i} className="w-6 h-6 bg-stone-800 rounded-full shadow-inner border-b-2 border-stone-600"></div>
            ))}
        </div>

        <div className="flex justify-center mb-8 mt-4">
             <div className="w-24 h-24 bg-white rounded-full border-4 border-wood flex items-center justify-center shadow-lg">
                <div className="text-center font-black leading-none">
                    <div className="text-wood text-xl">KITA</div>
                    <div className="text-coffee text-lg">BUDDY</div>
                </div>
            </div>
        </div>

        <div className="text-center space-y-8">
            <h2 className="font-sans text-2xl font-bold text-coffee">Untuk Meneruskan,<br/>Mari Log Masuk !</h2>
            
            <div className="relative group">
                <Button onClick={onLogin} className="w-full text-xl py-6 hover:scale-105 transition-transform bg-kraft text-coffee border-coffee">
                    Tekan untuk <br/> Log Masuk
                </Button>
            </div>

            <div className="h-0.5 w-full bg-stone-200"></div>
            <p className="font-hand text-stone-400 text-sm">Aplikasi Pendidikan Sekolah</p>
        </div>
     </div>
  </div>
);

// --- Content Components ---

const ReportPage = () => {
    const [submitted, setSubmitted] = useState(false);
    
    if (submitted) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center border-4 border-green-500">
                    <ShieldCheck size={48} className="text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-coffee">Laporan Diterima</h3>
                <p className="font-hand text-xl text-stone-600">Terima kasih kerana berani melaporkan. Pihak sekolah akan mengambil tindakan segera.</p>
                <Button onClick={() => setSubmitted(false)} variant="secondary">Buat Laporan Lain</Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
             <div className="bg-[#faedcd] p-4 rounded-lg border-l-4 border-wood shadow-sm">
                <h3 className="font-bold text-coffee flex items-center gap-2">
                    <AlertTriangle size={20} />
                    Lapor Salah Laku Buli
                </h3>
                <p className="text-sm text-stone-600 mt-1">Identiti anda akan dirahsiakan jika perlu.</p>
             </div>

             <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div>
                    <label className="block font-hand text-lg text-coffee mb-1">Nama Anda (Pilihan)</label>
                    <input type="text" className="w-full p-3 rounded-xl border-2 border-kraft bg-white focus:border-wood outline-none" placeholder="Biarkan kosong jika ingin 'Anonymous'" />
                </div>
                <div>
                    <label className="block font-hand text-lg text-coffee mb-1">Kelas</label>
                    <input type="text" required className="w-full p-3 rounded-xl border-2 border-kraft bg-white focus:border-wood outline-none" placeholder="Contoh: 3 Cemerlang" />
                </div>
                <div>
                    <label className="block font-hand text-lg text-coffee mb-1">Jenis Buli</label>
                    <select className="w-full p-3 rounded-xl border-2 border-kraft bg-white focus:border-wood outline-none">
                        <option>Buli Fizikal (Pukul/Tendang)</option>
                        <option>Buli Lisan (Ejek/Maki)</option>
                        <option>Buli Siber (Online)</option>
                        <option>Buli Sosial (Pulau)</option>
                    </select>
                </div>
                <div>
                    <label className="block font-hand text-lg text-coffee mb-1">Butiran Kejadian</label>
                    <textarea required rows={4} className="w-full p-3 rounded-xl border-2 border-kraft bg-white focus:border-wood outline-none" placeholder="Ceritakan apa yang berlaku..."></textarea>
                </div>
                <Button type="submit" className="w-full mt-4 bg-wood text-white">Hantar Laporan</Button>
             </form>
        </div>
    );
};

const ForumPage = () => {
    const [posts, setPosts] = useState([
        { id: 1, user: 'Pelajar_A', text: 'Hari ini saya tolong kawan yang kena ejek. Rasa lega sangat dapat bantu.', likes: 5 },
        { id: 2, user: 'Anonymous', text: 'Kadang-kadang saya rasa takut nak ke sekolah, tapi video Buli tu bagi saya semangat.', likes: 12 },
    ]);
    const [newPost, setNewPost] = useState('');

    const addPost = () => {
        if (!newPost.trim()) return;
        setPosts([{ id: Date.now(), user: 'Anda', text: newPost, likes: 0 }, ...posts]);
        setNewPost('');
    };

    return (
        <div className="space-y-6">
            <div className="bg-kraft/30 p-4 rounded-xl text-center border-2 border-dashed border-coffee/30">
                <h3 className="font-hand text-xl font-bold text-coffee">Ruang Komuniti KitaBUDDY</h3>
                <p className="text-xs text-stone-500">Berkongsi pengalaman positif dan sokongan.</p>
            </div>

            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder="Kongsikan sesuatu yang positif..."
                    className="flex-1 p-3 rounded-xl border-2 border-kraft bg-white focus:border-wood outline-none"
                />
                <button onClick={addPost} className="bg-school-yellow p-3 rounded-xl text-coffee border-2 border-coffee hover:bg-wood hover:text-white transition-colors">
                    <Send size={20} />
                </button>
            </div>

            <div className="space-y-4">
                {posts.map(post => (
                    <div key={post.id} className="bg-paper p-4 rounded-xl shadow-[2px_2px_0px_0px_rgba(74,59,50,0.1)] border border-kraft relative">
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-400 rounded-full shadow-sm border border-red-600"></div>
                        <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-wood text-sm">{post.user}</span>
                            <span className="text-xs text-stone-400">Baru tadi</span>
                        </div>
                        <p className="font-hand text-lg text-coffee mb-3">{post.text}</p>
                        <div className="flex items-center gap-2 text-stone-500 text-sm">
                            <ThumbsUp size={16} /> {post.likes}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AwarenessVideoPage = () => (
    <div className="space-y-6">
        <div className="bg-wood text-white p-4 rounded-xl shadow-lg transform -rotate-1 text-center">
            <h2 className="font-sans font-bold text-xl">Video Kesedaran Buli</h2>
            <p className="font-hand opacity-90">Tonton dan fahami impaknya.</p>
        </div>
        
        <div className="bg-black/80 w-full aspect-video rounded-xl flex items-center justify-center relative overflow-hidden shadow-2xl border-4 border-white">
             {/* Placeholder for video */}
             <div className="text-center text-white/50">
                 <Tv size={48} className="mx-auto mb-2" />
                 <p>Video Player (Placeholder)</p>
             </div>
             {/* You would embed youtube here e.g., <iframe ... ></iframe> */}
        </div>

        <div className="bg-[#fef3c7] p-4 rounded-lg border-l-4 border-orange-400 shadow-sm">
            <h3 className="font-bold text-coffee mb-2">Refleksi:</h3>
            <p className="font-hand text-lg text-stone-700">"Setiap perkataan yang kita ucapkan boleh menjadi bunga atau duri kepada orang lain."</p>
        </div>
    </div>
);

const DefinitionPage = () => (
    <div className="space-y-6">
        <div className="bg-[#f0efeb] p-6 rounded-xl shadow-md rotate-1 border border-stone-200 relative">
             <div className="w-8 h-8 rounded-full border-2 border-wood absolute -top-4 left-1/2 -translate-x-1/2 bg-[#f0efeb]"></div>
            <h2 className="font-sans text-2xl font-bold text-coffee mb-4 text-center underline decoration-wavy decoration-wood">Apa Itu Buli?</h2>
            <p className="font-hand text-xl leading-relaxed text-stone-700 text-justify">
                Buli merujuk kepada tingkah laku agresif yang berulang-ulang dengan niat untuk menyakiti atau mengancam seseorang.
                Ia selalunya melibatkan ketidakseimbangan kuasa antara pembuli dan mangsa, sama ada secara fizikal, mental, atau emosi.
            </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/bully1/200/200" className="rounded-lg shadow-md -rotate-2 border-4 border-white sepia-[.3]" alt="Situasi 1" />
            <img src="https://picsum.photos/seed/bully2/200/200" className="rounded-lg shadow-md rotate-2 border-4 border-white sepia-[.3]" alt="Situasi 2" />
            <div className="col-span-2 bg-[#e3d5ca] p-4 rounded-lg shadow-inner">
                <h3 className="font-bold text-coffee mb-2">Jenis Buli:</h3>
                <ul className="list-disc list-inside font-hand text-lg text-stone-800">
                    <li>Fizikal (Memukul, menendang)</li>
                    <li>Lisan (Mengejek, menggelar nama)</li>
                    <li>Siber (Mesej jahat, sebar aib online)</li>
                    <li>Sosial (Memulaukan rakan)</li>
                </ul>
            </div>
        </div>
    </div>
);

const TipsPage = () => (
    <div className="space-y-6 pb-12">
        <div className="bg-[#d4c5b0] p-3 rounded-lg text-center border-2 border-coffee/20">
            <h2 className="font-sans font-bold text-coffee text-xl">TIPS Mengelakkan Diri Daripada DIBULI !</h2>
        </div>

        <div className="grid gap-6">
            {/* Card 1 */}
            <div className="bg-[#faedcd] p-6 rounded-sm shadow-lg rotate-1 relative border border-stone-100">
                <div className="absolute -top-3 left-4 w-20 h-6 bg-white/40 backdrop-blur-md transform -rotate-3 border border-white/50"></div>
                <h3 className="font-hand text-2xl font-bold mb-2 text-coffee">Laporkan</h3>
                <p className="font-sans text-sm text-stone-700">Laporkan Kepada Guru/Ibu Bapa/Penjaga atau Sesiapa Sahaja Yang Layak Untuk Melaporkan Kejadian Buli.</p>
            </div>

             {/* Card 2 */}
             <div className="bg-[#e3d5ca] p-6 rounded-sm shadow-lg -rotate-1 relative border border-stone-100">
                <div className="absolute -top-3 right-4 w-20 h-6 bg-white/40 backdrop-blur-md transform rotate-3 border border-white/50"></div>
                <h3 className="font-hand text-2xl font-bold mb-2 text-coffee">Ketahanan</h3>
                <p className="font-sans text-sm mb-2 text-stone-700">Bina Ketahanan Fizikal & Mental Diri:</p>
                <div className="flex gap-2 text-xs font-bold text-wood">
                    <span className="bg-white/50 px-2 py-1 rounded shadow-sm">Silat</span>
                    <span className="bg-white/50 px-2 py-1 rounded shadow-sm">Taekwondo</span>
                    <span className="bg-white/50 px-2 py-1 rounded shadow-sm">Judo</span>
                </div>
            </div>

             {/* Card 3 */}
             <div className="bg-[#f0efeb] p-6 rounded-sm shadow-lg rotate-1 relative border border-stone-100">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/40 backdrop-blur-md border border-white/50"></div>
                <h3 className="font-hand text-2xl font-bold mb-2 text-coffee">Abaikan</h3>
                <p className="font-sans text-sm text-stone-700">Abaikan Sebarang Cubaan @ Ugutan Yang Diberi. Alihkan Pandangan dan Bergerak Ke Tempat Awam.</p>
                <div className="mt-4 bg-coffee text-white p-2 text-center font-black text-2xl border-4 border-wood transform -rotate-2">
                    JUST SAY NO!
                </div>
            </div>
        </div>
    </div>
);

const ChatBudi = () => {
    const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
        {role: 'model', text: "Hai! Saya Budi. Jangan risau, kita kawan. Ada apa-apa yang awak nak kongsikan hari ini?"}
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;
        
        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
        setLoading(true);

        const reply = await generateBudiResponse(userMsg);
        
        setMessages(prev => [...prev, {role: 'model', text: reply}]);
        setLoading(false);
    };

    return (
        <div className="flex flex-col h-[65vh]">
            <div className="flex-1 overflow-y-auto bg-paper/50 rounded-xl p-4 space-y-4 mb-4 border-2 border-dashed border-coffee/20">
                {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-2xl ${
                            m.role === 'user' 
                            ? 'bg-wood text-white rounded-br-none shadow-md' 
                            : 'bg-white border-2 border-coffee/10 text-coffee rounded-bl-none shadow-sm'
                        }`}>
                            <p className="font-sans text-sm">{m.text}</p>
                        </div>
                    </div>
                ))}
                {loading && <div className="text-center font-hand text-stone-400 animate-pulse">Budi sedang menaip...</div>}
            </div>
            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Tulis mesej kepada Budi..."
                    className="flex-1 p-3 rounded-xl border-2 border-kraft bg-white focus:border-wood outline-none font-sans"
                />
                <button 
                    onClick={handleSend}
                    disabled={loading}
                    className="bg-school-yellow text-coffee border-2 border-coffee p-3 rounded-xl hover:bg-wood hover:text-white transition-colors"
                >
                    <MessageCircle size={24} />
                </button>
            </div>
        </div>
    );
};

// --- Main App Component ---

const App = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const goBack = () => setView(AppView.DASHBOARD);

  // Updated colors to "aesthetic brown/earthy" theme
  // Instead of stark blue/purple/red, we use muted versions or earth tones
  const menuItems: MenuItem[] = [
    { id: '1', title: 'Definisi Buli', icon: <BookOpen size={32} />, view: AppView.DEFINITION, colorClass: 'bg-[#faedcd]' }, // Papaya Whip
    { id: '2', title: 'Video Kesedaran', icon: <Tv size={32} />, view: AppView.AWARENESS_VIDEO, colorClass: 'bg-[#e3d5ca]' }, // Mocha
    { id: '3', title: 'Cara Elak Buli', icon: <ShieldCheck size={32} />, view: AppView.TIPS, colorClass: 'bg-[#f0efeb]' }, // Isabelline
    { id: '4', title: 'Lagu Anti Buli', icon: <Music size={32} />, view: AppView.SONG, colorClass: 'bg-[#d6ccc2]' }, // Greyish
    { id: '5', title: 'Permainan', icon: <Gamepad2 size={32} />, view: AppView.GAMES, colorClass: 'bg-[#edede9]' }, // Light Grey
    { id: '6', title: 'Koleksi Poster', icon: <ImageIcon size={32} />, view: AppView.POSTERS, colorClass: 'bg-[#f5ebe0]' }, // Bone
    { id: '7', title: 'Saya Nak Jadi Baik', icon: <Smile size={32} />, view: AppView.PLEDGE, colorClass: 'bg-[#fff1e6]' }, // Misty Rose
  ];

  const secondaryItems: MenuItem[] = [
      { id: 's1', title: 'Lapor Buli', icon: <FileText size={28}/>, view: AppView.REPORT, colorClass: 'bg-red-100 border-red-200' },
      { id: 's2', title: 'Ruang Komuniti', icon: <Users size={28}/>, view: AppView.FORUM, colorClass: 'bg-[#fefce8]' },
      { id: 'w1', title: 'Laman Web Sekolah', icon: <Globe size={28}/>, view: AppView.DASHBOARD, colorClass: 'bg-white', isExternal: true, externalUrl: '#' },
      { id: 'w2', title: 'Padlet Sharing', icon: <Share2 size={28}/>, view: AppView.DASHBOARD, colorClass: 'bg-yellow-50', isExternal: true, externalUrl: 'https://padlet.com' },
      { id: 'w3', title: 'Chat "Budi"', icon: <MessageCircle size={28}/>, view: AppView.CHAT_BUDI, colorClass: 'bg-cyan-50' },
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
        <div className="text-center mb-6">
            <h2 className="font-hand text-4xl font-bold text-school-yellow drop-shadow-[2px_2px_0_rgba(74,59,50,1)] stroke-coffee">SELAMAT DATANG</h2>
            <p className="font-sans text-stone-500">Pilih aktiviti anda hari ini</p>
        </div>

        {/* Primary Grid */}
        <div className="grid grid-cols-2 gap-4">
            {menuItems.map(item => (
                <MenuCard 
                    key={item.id}
                    title={item.title}
                    icon={item.icon}
                    colorClass={item.colorClass}
                    onClick={() => setView(item.view)}
                />
            ))}
        </div>
        
        <div className="border-t-4 border-dashed border-coffee/20 my-8"></div>
        
        <h3 className="font-hand text-2xl text-coffee font-bold text-center mb-4">- Pusat Bantuan -</h3>

        {/* Secondary Grid */}
        <div className="grid grid-cols-2 gap-4">
             {secondaryItems.map(item => (
                <MenuCard 
                    key={item.id}
                    title={item.title}
                    icon={item.icon}
                    colorClass={item.colorClass}
                    onClick={() => {
                        if (item.isExternal) {
                            alert("Akan membuka pautan luar: " + item.title);
                        } else {
                            setView(item.view);
                        }
                    }}
                />
            ))}
        </div>

        {/* SOS Button Big */}
        <div className="mt-8">
            <button 
                onClick={() => setView(AppView.SOS)}
                className="w-full bg-[#ef4444] text-white font-bold p-6 rounded-3xl shadow-xl flex items-center justify-center gap-4 animate-pulse border-4 border-[#991b1b] hover:bg-[#dc2626] transition-colors"
            >
                <div className="bg-white text-[#ef4444] p-2 rounded-full shadow-md">
                    <Phone size={32} />
                </div>
                <div className="text-left">
                    <div className="text-2xl leading-none font-black">SOS BULI</div>
                    <div className="text-sm opacity-90 font-hand">(SPDB) Tekan Di Sini</div>
                </div>
            </button>
        </div>

        {/* Logout */}
        <div className="flex justify-center mt-8">
            <button onClick={() => setView(AppView.LOGIN)} className="flex items-center gap-2 text-stone-500 hover:text-red-500 font-bold bg-white px-6 py-2 rounded-full shadow-sm border border-stone-200 transition-colors">
                <LogOut size={20}/>
                KELUAR
            </button>
        </div>
    </div>
  );

  const renderContent = () => {
      switch(view) {
          case AppView.LANDING:
              return <LandingPage onStart={() => setView(AppView.LOGIN)} />;
          case AppView.LOGIN:
              return <LoginPage onLogin={() => setView(AppView.DASHBOARD)} />;
          case AppView.DEFINITION:
              return <Layout onBack={goBack} title="Definisi Buli"><DefinitionPage /></Layout>;
          case AppView.TIPS:
              return <Layout onBack={goBack} title="Cara Elak Buli"><TipsPage /></Layout>;
          case AppView.AWARENESS_VIDEO:
              return <Layout onBack={goBack} title="Video Kesedaran"><AwarenessVideoPage /></Layout>;
          case AppView.CHAT_BUDI:
               return <Layout onBack={goBack} title='Berbual Bersama "Budi"'><ChatBudi /></Layout>;
          case AppView.REPORT:
               return <Layout onBack={goBack} title="Lapor Buli"><ReportPage /></Layout>;
          case AppView.FORUM:
               return <Layout onBack={goBack} title="Ruang Komuniti"><ForumPage /></Layout>;
          case AppView.SOS:
              return (
                  <Layout onBack={goBack} title="Bantuan Kecemasan">
                      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
                          <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center border-4 border-red-500 animate-pulse">
                              <Phone size={64} className="text-red-600" />
                          </div>
                          <h2 className="text-3xl font-black text-red-600">JANGAN TAKUT!</h2>
                          <p className="font-sans text-lg text-stone-700">Jika anda dalam bahaya, sila hubungi talian di bawah atau beritahu orang dewasa dengan segera.</p>
                          <div className="w-full space-y-4">
                              <div className="bg-white p-4 rounded-xl border-l-8 border-red-500 shadow-sm text-left relative overflow-hidden">
                                  <div className="font-bold text-lg text-stone-600">Talian Kasih</div>
                                  <div className="text-3xl font-black text-coffee">15999</div>
                              </div>
                              <div className="bg-white p-4 rounded-xl border-l-8 border-blue-500 shadow-sm text-left relative overflow-hidden">
                                  <div className="font-bold text-lg text-stone-600">Befrienders</div>
                                  <div className="text-3xl font-black text-coffee">03-7627 2929</div>
                              </div>
                              <div className="bg-white p-4 rounded-xl border-l-8 border-green-500 shadow-sm text-left relative overflow-hidden">
                                  <div className="font-bold text-lg text-stone-600">Kaunselor Sekolah</div>
                                  <div className="text-lg font-bold text-coffee">Bilik Kaunseling Blok A</div>
                              </div>
                          </div>
                      </div>
                  </Layout>
              );
          case AppView.POSTERS:
              return (
                <Layout onBack={goBack} title="Koleksi Poster">
                    <div className="grid grid-cols-1 gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-paper p-3 shadow-lg rotate-1 first:rotate-0 last:-rotate-1 border border-kraft">
                                <img src={`https://picsum.photos/seed/stopbully${i}/400/300`} alt="Poster" className="w-full h-auto rounded-sm" />
                                <div className="text-center font-hand text-stone-500 mt-2 font-bold">#HENTIKANBULI - Karya {i}</div>
                            </div>
                        ))}
                    </div>
                </Layout>
              );
          case AppView.SONG:
               return (
                  <Layout onBack={goBack} title="Lagu Anti Buli">
                      <div className="flex flex-col items-center justify-center gap-6 mt-10">
                          <div className="w-48 h-48 bg-[#dcfce7] rounded-full flex items-center justify-center border-4 border-[#22c55e] animate-bounce shadow-xl">
                              <Music size={80} className="text-[#15803d]" />
                          </div>
                          <div className="text-center">
                            <p className="font-hand text-2xl font-bold text-coffee">Sedang dimainkan...</p>
                            <p className="font-sans text-lg text-stone-500">"Kawan Sejati"</p>
                          </div>
                          <div className="w-full h-4 bg-stone-200 rounded-full overflow-hidden border border-stone-300">
                              <div className="h-full bg-[#22c55e] w-2/3 flex items-center justify-end px-2">
                                <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                              </div>
                          </div>
                          <div className="flex gap-4">
                              <Button className="py-2 px-6">Play</Button>
                              <Button variant="secondary" className="py-2 px-6">Stop</Button>
                          </div>
                      </div>
                  </Layout>
               );
          case AppView.GAMES:
               return (
                   <Layout onBack={goBack} title="Permainan">
                       <div className="text-center mt-10 space-y-6">
                           <div className="bg-[#e0e7ff] p-8 rounded-full inline-block border-4 border-[#6366f1]">
                                <Gamepad2 size={60} className="text-[#4338ca]"/>
                           </div>
                           <h3 className="text-2xl font-bold text-coffee">Kuiz Sahabat Baik</h3>
                           <p className="text-stone-500 max-w-xs mx-auto">Jawab soalan untuk melihat adakah anda sahabat yang baik kepada rakan-rakan anda!</p>
                           <Button variant="primary" className="w-full">Mula Bermain</Button>
                           
                           <div className="border-t-2 border-dashed border-coffee/20 pt-6">
                               <h4 className="font-bold text-coffee mb-2">Papan Markah</h4>
                               <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-200 text-left space-y-2">
                                   <div className="flex justify-between font-hand text-lg border-b border-stone-100 pb-1">
                                       <span>1. Ali</span>
                                       <span className="text-wood font-bold">1000 pts</span>
                                   </div>
                                   <div className="flex justify-between font-hand text-lg border-b border-stone-100 pb-1">
                                       <span>2. Siti</span>
                                       <span className="text-wood font-bold">950 pts</span>
                                   </div>
                                   <div className="flex justify-between font-hand text-lg">
                                       <span>3. Abu</span>
                                       <span className="text-wood font-bold">880 pts</span>
                                   </div>
                               </div>
                           </div>
                       </div>
                   </Layout>
               );
          case AppView.PLEDGE:
               return (
                   <Layout onBack={goBack} title="Ikrar Saya">
                       <div className="bg-[#fffbeb] border-4 border-double border-[#f59e0b] p-6 rounded-xl shadow-lg text-center space-y-4 relative">
                           <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#f59e0b] text-white px-4 py-1 rounded-full font-bold shadow-sm">
                               IKRAR #JOMCEGAHBULI
                           </div>
                           <p className="font-hand text-2xl leading-relaxed text-stone-800 pt-4">
                               "Saya berjanji untuk menjadi kawan yang baik, tidak membuli, dan sentiasa melaporkan jika melihat rakan saya dibuli. Saya akan menyebarkan kebaikan!"
                           </p>
                           <div className="h-0.5 bg-[#f59e0b]/30 w-full"></div>
                           <Button className="w-full">SAYA BERJANJI ✋</Button>
                       </div>
                   </Layout>
               );
          default:
              return <Layout onBack={goBack} title="Dalam Pembinaan"><div className="text-center p-10 font-hand text-2xl text-stone-400">Halaman ini akan datang tidak lama lagi!</div></Layout>;
      }
  }

  return (
    <div className="bg-stone-100 min-h-screen font-sans text-stone-800">
        {view === AppView.LANDING || view === AppView.LOGIN 
            ? renderContent() 
            : view === AppView.DASHBOARD 
                ? <Layout>{renderDashboard()}</Layout> 
                : renderContent()
        }
    </div>
  );
};

export default App;