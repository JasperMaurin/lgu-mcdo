export default function PageHeader({ eyebrow, title, titleLine2, description }) {
    return (
        <header className="max-w-5xl mx-auto text-center mb-10 sm:mb-14 pt-6 sm:pt-10">
            {eyebrow && <p className="section-label">{eyebrow}</p>}
            <h1 className="font-outfit text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                {title}
                {titleLine2 && <span className="block text-blue-600 dark:text-blue-300">{titleLine2}</span>}
            </h1>
            {description && (
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto px-2 mt-5">
                    {description}
                </p>
            )}
        </header>
    );
}
