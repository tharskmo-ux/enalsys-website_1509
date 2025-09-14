'use client';

interface PageBannerProps {
    imageUrl: string;
    aiHint: string;
}

export const PageBanner = ({ imageUrl, aiHint }: PageBannerProps) => (
    <section 
        className="relative w-full h-[250px] md:h-[350px] lg:h-[450px] bg-cover bg-center"
        style={{backgroundImage: `url('${imageUrl}')`}}
        data-ai-hint={aiHint}
    >
        <div className="absolute inset-0 bg-black/40"></div>
    </section>
);
