import { Play } from "lucide-react";

export default function FloatingVideo() {
  return (
    <div className="fixed bottom-24 left-6 z-[100] group cursor-pointer">
      <div className="relative w-20 h-28 lg:w-24 lg:h-36 rounded-xl overflow-hidden border-2 border-white shadow-xl">
        <video 
          src="https://renovabe.com.br/cdn/shop/videos/c/vp/2bb31faf32e64447ae3371eb92738efd/2bb31faf32e64447ae3371eb92738efd.HD-720p-1.6Mbps-65607075.mp4" 
          muted autoPlay loop playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform">
          <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
        </div>
      </div>
      <div className="absolute -top-2 -right-2 w-5 h-5 bg-brand-accent text-white text-[10px] flex items-center justify-center rounded-full font-bold">
        1
      </div>
    </div>
  );
}
