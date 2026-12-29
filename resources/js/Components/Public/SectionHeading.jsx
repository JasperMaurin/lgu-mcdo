export default function SectionHeading({ eyebrow, title, description, className = '' }) {
    return (
        <div className={`text-center mb-8 sm:mb-11 ${className}`}>
            {eyebrow && <p className="section-label">{eyebrow}</p>}
            {title && <h2 className="section-title">{title}</h2>}
            {description && (
                <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mt-3 text-base leading-relaxed">
                    {description}
                </p>
            )}
        </div>
    );
}
