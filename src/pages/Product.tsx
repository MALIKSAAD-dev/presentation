import { SlideContainer } from '../components/SlideContainer';

export const Product = () => {
    return (
        <SlideContainer>
            <div className="flex items-center justify-center h-full w-full py-4">
                <div className="relative w-full h-full max-h-[85vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/40 backdrop-blur-sm">
                    <video
                        src="/assets/sound.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>
        </SlideContainer>
    );
};
