import { ArrowRight } from 'lucide-react';

export default function CtaBanner({ title, description, primaryHref = '/login', primaryLabel = 'Access Portal', secondaryHref, secondaryLabel }) {
    return (
        <section className="public-cta">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight leading-tight max-w-2xl mx-auto">
                {title}
            </h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">{description}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <a href={primaryHref} className="site-button bg-white text-blue-800 hover:bg-blue-50">
                    {primaryLabel} <ArrowRight size={18} />
                </a>
                {secondaryHref && secondaryLabel && (
                    <a href={secondaryHref} className="site-button border border-white/60 text-white hover:bg-white/15">
                        {secondaryLabel}
                    </a>
                )}
            </div>
        </section>
    );
}
