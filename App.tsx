import React, { useState, useEffect } from 'react';
import { generateAiResponse } from './services/geminiService';
import { ChatState, ResponseType, WeatherType } from './types';
import { InteractiveCharacter } from './components/InteractiveCharacter';
import { SleepingCat } from './components/SleepingCat';
import { ResponseBubble } from './components/ResponseBubble';

// --- Background Components ---
const BackgroundLayer = ({ weather }: { weather: WeatherType }) => {
  const getGradient = () => {
    switch (weather) {
      case WeatherType.SUNNY: return 'bg-gradient-to-b from-sky-300 via-sky-200 to-green-200';
      case WeatherType.SUNSET: return 'bg-gradient-to-b from-indigo-600 via-orange-400 to-amber-200';
      case WeatherType.NIGHT: return 'bg-gradient-to-b from-slate-900 via-purple-900 to-indigo-900';
      case WeatherType.SNOW: return 'bg-gradient-to-b from-slate-300 via-slate-200 to-white';
      case WeatherType.RAINY: return 'bg-gradient-to-b from-gray-600 via-slate-500 to-gray-400';
      default: return 'bg-blue-300';
    }
  };

  return (
    <div className={`absolute inset-0 transition-colors duration-1000 ${getGradient()} overflow-hidden rounded-[2rem]`}>
        {/* Celestial Bodies */}
        {weather === WeatherType.SUNNY && (
            <div className="absolute top-6 right-6 w-14 h-14 bg-yellow-300 rounded-full animate-pulse blur-md shadow-[0_0_20px_rgba(252,211,77,0.8)]"></div>
        )}
        {weather === WeatherType.SUNSET && (
            <div className="absolute top-24 right-12 w-20 h-20 bg-gradient-to-t from-red-500 to-yellow-400 rounded-full blur-sm opacity-90"></div>
        )}
        {weather === WeatherType.NIGHT && (
             <>
                <div className="absolute top-6 right-8 w-10 h-10 bg-gray-100 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.6)] opacity-90"></div>
                {/* Stars */}
                {[...Array(25)].map((_, i) => (
                    <div key={i} className="absolute bg-white rounded-full w-0.5 h-0.5 animate-pulse" 
                         style={{ top: `${Math.random() * 50}%`, left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }}>
                    </div>
                ))}
             </>
        )}
        {weather === WeatherType.SNOW && (
             <>
                {/* Falling Snowflakes */}
                {[...Array(40)].map((_, i) => (
                    <div key={i} className="absolute bg-white rounded-full opacity-80 animate-fall" 
                         style={{ 
                           width: Math.random() > 0.5 ? '4px' : '2px',
                           height: Math.random() > 0.5 ? '4px' : '2px',
                           left: `${Math.random() * 100}%`, 
                           animationDuration: `${3 + Math.random() * 5}s`,
                           animationDelay: `-${Math.random() * 5}s`
                         }}>
                    </div>
                ))}
             </>
        )}
        {weather === WeatherType.RAINY && (
             <>
                {/* Falling Rain */}
                {[...Array(60)].map((_, i) => (
                    <div key={i} className="absolute bg-blue-200 opacity-60 animate-rain w-[1px] h-[10px]" 
                         style={{ 
                           left: `${Math.random() * 100}%`, 
                           animationDuration: `${0.5 + Math.random() * 0.3}s`,
                           animationDelay: `-${Math.random()}s`
                         }}>
                    </div>
                ))}
                {/* Dark Clouds */}
                <div className="absolute top-0 w-full h-10 bg-gray-700 blur-xl opacity-50"></div>
             </>
        )}

        {/* Ground */}
        <div className={`absolute bottom-0 w-full h-16 transition-colors duration-1000 border-t-4 border-black/10 rounded-b-[2rem] 
            ${weather === WeatherType.SNOW ? 'bg-white' : ''} 
            ${weather === WeatherType.RAINY ? 'bg-slate-700' : ''}
            ${(weather !== WeatherType.SNOW && weather !== WeatherType.RAINY) ? 'bg-emerald-600' : ''}`}>
            
            {/* Ground Texture Detail */}
            {weather === WeatherType.SNOW ? (
                 <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#cbd5e0 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
            ) : (
                 <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
            )}

            {/* Puddles for Rain */}
            {weather === WeatherType.RAINY && (
                <>
                  <div className="absolute bottom-2 left-10 w-8 h-2 bg-blue-800/50 rounded-full"></div>
                  <div className="absolute bottom-4 right-20 w-12 h-3 bg-blue-800/50 rounded-full"></div>
                </>
            )}
        </div>
    </div>
  );
};

export default function App() {
  const [weather, setWeather] = useState<WeatherType>(WeatherType.SUNNY);
  const [temperature, setTemperature] = useState<string>('--');
  const [inputText, setInputText] = useState('');
  const [chatState, setChatState] = useState<ChatState>({
    isLoading: false,
    lastResponse: null,
    error: null,
  });

  const [currentDate, setCurrentDate] = useState('');

  // Notify Python that React is ready
  useEffect(() => {
    if ((window as any).pywebview) {
        (window as any).pywebview.api.loaded();
    }
  }, []);

  useEffect(() => {
    // 1. Set Date
    const d = new Date();
    setCurrentDate(`${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`);

    // 2. Fetch Real Weather via Geolocation
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            try {
                const { latitude, longitude } = position.coords;
                // Using Open-Meteo free API
                const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
                const data = await res.json();
                
                if (data.current_weather) {
                    const temp = Math.round(data.current_weather.temperature);
                    setTemperature(`${temp}°C`);
                    
                    const code = data.current_weather.weathercode;
                    const isDay = data.current_weather.is_day === 1;
                    
                    if (code >= 71 && code <= 86) {
                        setWeather(WeatherType.SNOW);
                    } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) {
                        setWeather(WeatherType.RAINY);
                    } else {
                        if (!isDay) {
                            setWeather(WeatherType.NIGHT);
                        } else {
                            setWeather(WeatherType.SUNNY);
                        }
                    }
                }
            } catch (error) {
                console.error("Failed to fetch weather", error);
            }
        }, (error) => {
            console.log("Geolocation denied or error", error);
        });
    }
  }, []);

  const toggleWeather = () => {
    const weathers = Object.values(WeatherType);
    const currentIndex = weathers.indexOf(weather);
    const nextIndex = (currentIndex + 1) % weathers.length;
    setWeather(weathers[nextIndex]);
  };

  const handleSendMessage = async (e: React.FormEvent | React.MouseEvent, forceRealisticImage: boolean = false) => {
    e.preventDefault();
    if (!inputText.trim() || chatState.isLoading) return;

    setChatState({ isLoading: true, lastResponse: null, error: null });
    const prompt = inputText;
    setInputText('');

    try {
      const response = await generateAiResponse(prompt, forceRealisticImage);
      setChatState({ isLoading: false, lastResponse: response, error: null });
    } catch (err: any) {
      setChatState({ 
          isLoading: false, 
          lastResponse: { type: ResponseType.TEXT, content: "Oops!" }, 
          error: err.message 
      });
    }
  };

  const handleDownload = (content: string, filename: string, type: ResponseType) => {
    const element = document.createElement("a");
    let file: Blob;
    if (type === ResponseType.IMAGE) {
        const byteCharacters = atob(content);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        file = new Blob([byteArray], { type: "image/png" });
    } else {
        file = new Blob([content], { type: 'text/plain' });
    }
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const GROUND_LEVEL = 215;

  return (
    <div className="relative font-pixel antialiased select-none p-8 flex items-center justify-center"> 
        {/* 
            Main Widget Container 
            ADDED: 'pywebview-drag-region' for Python dragging.
            ADDED: WebkitAppRegion: 'drag' for Electron dragging (legacy support).
        */}
        <div 
            className="relative w-[380px] h-[280px] border-[6px] border-gray-800 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-gray-900 flex flex-col justify-between pywebview-drag-region"
            style={{ imageRendering: 'pixelated', WebkitAppRegion: 'drag' } as any}
        >
            {/* Background */}
            <BackgroundLayer weather={weather} />

            {/* Header: Date + Real Temperature + Manual Toggle */}
            {/* ADDED: no-drag to buttons so they remain clickable */}
            <div 
                className="absolute top-4 right-4 z-20 flex items-center space-x-2"
                style={{ WebkitAppRegion: 'no-drag' } as any}
            >
                <div className="bg-black/30 text-white px-2 py-1 rounded-lg text-sm backdrop-blur-sm border border-white/10 flex items-center gap-2">
                    <span>{currentDate}</span>
                    <span className="opacity-50">|</span>
                    <span className="font-bold text-yellow-300">{temperature}</span>
                </div>
                <button 
                    onClick={toggleWeather} 
                    className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition-all shadow-sm active:scale-95 text-xs border border-white/20"
                    title="Change Visuals"
                >
                    {weather === WeatherType.SUNNY && '☀️'}
                    {weather === WeatherType.NIGHT && '🌙'}
                    {weather === WeatherType.SUNSET && '🌆'}
                    {weather === WeatherType.SNOW && '❄️'}
                    {weather === WeatherType.RAINY && '🌧️'}
                </button>
            </div>

            {/* Play Area (Characters + Response) */}
             {/* ADDED: no-drag to bubbles/chars so they are interactive */}
             <div style={{ WebkitAppRegion: 'no-drag' } as any}>
                <ResponseBubble 
                    isLoading={chatState.isLoading}
                    response={chatState.lastResponse}
                    onDownload={handleDownload}
                    onClose={() => setChatState(prev => ({ ...prev, lastResponse: null }))}
                />
             </div>

             <div style={{ WebkitAppRegion: 'no-drag' } as any}>
                <InteractiveCharacter 
                    type="ROBOT" 
                    startX={50} 
                    groundLevel={GROUND_LEVEL} 
                    weather={weather}
                    isThinking={chatState.isLoading}
                />
                
                <InteractiveCharacter 
                    type="BUNNY" 
                    startX={150} 
                    groundLevel={GROUND_LEVEL} 
                    weather={weather}
                />

                <InteractiveCharacter 
                    type="SLIME" 
                    startX={250} 
                    groundLevel={GROUND_LEVEL} 
                    weather={weather}
                />
             </div>

            {/* Spacer */}
            <div className="relative flex-1 w-full pointer-events-none"></div>

            {/* UI Area (Input + Sleeping Cat) */}
            <div className="relative z-20 px-4 pb-4 rounded-b-[2rem]">
                
                {/* Snow Accumulation */}
                {weather === WeatherType.SNOW && (
                    <div className="absolute top-[-5px] left-4 right-4 h-4 pointer-events-none z-30">
                        <div className="absolute left-2 w-8 h-3 bg-white rounded-full"></div>
                        <div className="absolute left-10 w-12 h-4 bg-white rounded-full -top-1"></div>
                        <div className="absolute right-12 w-10 h-3 bg-white rounded-full"></div>
                        <div className="absolute right-2 w-6 h-2 bg-white rounded-full top-1"></div>
                    </div>
                )}

                {/* Sleeping Cat - Needs to be clickable (no-drag) */}
                <div 
                    className="absolute right-6 -top-10 z-30 pointer-events-auto"
                    style={{ WebkitAppRegion: 'no-drag' } as any}
                >
                    <SleepingCat />
                </div>

                {/* Input Field - Needs to be selectable (no-drag) */}
                <div 
                    className="relative bg-gray-800/90 border-4 border-gray-700 rounded-2xl p-1 shadow-lg backdrop-blur-md"
                    style={{ WebkitAppRegion: 'no-drag' } as any}
                >
                    <form onSubmit={(e) => handleSendMessage(e, false)} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Ask..."
                            className="flex-1 bg-transparent text-emerald-300 font-pixel text-xl px-3 py-2 outline-none placeholder-gray-500 w-full"
                            disabled={chatState.isLoading}
                        />
                        
                        {/* Realism Button (Camera) */}
                        <button 
                            type="button"
                            onClick={(e) => handleSendMessage(e, true)}
                            disabled={chatState.isLoading}
                            className="p-2 text-white hover:text-yellow-400 disabled:opacity-50 transition-colors"
                            title="Generate Realistic Image"
                        >
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                            </svg>
                        </button>

                        {/* Standard Send Button */}
                        <button 
                            type="submit"
                            disabled={chatState.isLoading}
                            className="p-2 text-white hover:text-emerald-400 disabled:opacity-50 transition-colors"
                            title="Chat / Pixel Art"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
}