import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Search, Briefcase, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Section } from './Section';
import { portfolioWork, WORK_CATEGORIES, getThumbnailUrl, type WorkItem, type Category } from '@/data/work';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { VideoEmbed } from '@/components/media/VideoEmbed';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MobileFilterSheet } from '@/components/work/MobileFilterSheet';

/**
 * Modal body for a single work item.
 *
 * Vertical (9:16) pieces get a split layout — player on one side, copy on the
 * other — because a full-width 9:16 frame leaves huge black gutters and pushes
 * the copy off-screen. Horizontal pieces keep the original stacked layout.
 * Both collapse to a single column below `md`, media first.
 */
const WorkDetail: React.FC<{ work: WorkItem }> = ({ work }) => {
    const isVertical = work.orientation === 'vertical';

    // Vertical media is sized from its height on desktop so the column hugs the
    // frame; on mobile it goes full-width and the aspect box sets the height.
    const verticalBox = 'w-full aspect-[9/16] md:w-auto md:h-[78vh] flex-shrink-0';
    const horizontalBox = 'w-full h-[60vh] md:h-[80vh] border-b border-border';

    const media = (
        <>
            {work.media.type === 'mp4' && (
                <div className={`bg-black ${isVertical ? verticalBox : horizontalBox}`}>
                    <video
                        src={work.media.src}
                        controls
                        autoPlay
                        className="w-full h-full object-contain"
                    />
                </div>
            )}

            {work.media.type === 'youtube' && (
                <VideoEmbed
                    media={work.media}
                    orientation={work.orientation}
                    title={work.title}
                    fillHeight={isVertical}
                />
            )}

            {work.media.type === 'image' && (
                <div className={`bg-black flex items-center justify-center ${isVertical ? verticalBox : horizontalBox}`}>
                    <OptimizedImage
                        src={work.media.src || getThumbnailUrl(work)}
                        alt={work.media.alt || work.title}
                        loading="eager"
                        fetchPriority="high"
                        className="object-contain"
                        showSkeleton={false}
                    />
                </div>
            )}
        </>
    );

    const details = (
        <>
            <div className={`flex flex-wrap items-center gap-3 ${isVertical ? 'mb-5' : 'mb-8'}`}>
                <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">
                    {work.category}
                </span>
                <span className="text-muted-foreground text-sm font-medium">
                    {work.year} — {work.brand || 'Nebulatic'}
                </span>
            </div>

            <h2 className={`font-heading font-black tracking-tighter ${isVertical ? 'text-2xl lg:text-3xl mb-6' : 'text-4xl md:text-6xl mb-8'}`}>
                {work.title}
            </h2>

            <div>
                <h4 className="text-sm font-black uppercase tracking-widest mb-3 opacity-50">Overview</h4>
                <p className={`text-muted-foreground leading-relaxed ${isVertical ? 'text-base' : 'text-xl text-balance'}`}>
                    {work.description}
                </p>
            </div>
        </>
    );

    if (isVertical) {
        return (
            // Media first in the DOM: reads left-to-right on desktop and puts the
            // video on top when the row collapses to a column on mobile.
            <div className="flex flex-col md:flex-row">
                <div className="flex shrink-0 items-center justify-center bg-black">
                    {media}
                </div>
                {/* Fixed-width sidebar so the player keeps the majority of the panel. */}
                <div className="w-full md:w-[320px] lg:w-[360px] shrink-0 md:h-[88vh] md:overflow-y-auto no-scrollbar">
                    {/* min-h-full + justify-center centres short copy against the tall
                        player, but yields to normal top-aligned scrolling if it overflows. */}
                    <div className="p-8 md:p-9 md:min-h-full md:flex md:flex-col md:justify-center">
                        {details}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-y-auto no-scrollbar">
            {media}
            <div className="p-8 md:p-12 max-w-4xl mx-auto w-full">
                {details}
            </div>
        </div>
    );
};

export const FeaturedWork: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [filterOpen, setFilterOpen] = useState(false);

    const isMobile = useMediaQuery('(max-width: 767px)');

    const categories = [...WORK_CATEGORIES];

    const filteredWork = useMemo(() => {
        return portfolioWork.filter(project => {
            const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
            const matchesSearch = searchQuery === '' ||
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.description?.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    const visibleItems = useMemo(() => {
        if (isMobile && !isExpanded) {
            return filteredWork.slice(0, 4);
        }
        return filteredWork;
    }, [isMobile, isExpanded, filteredWork]);

    return (
        <Section id="work" className="overflow-hidden">
            <div className="flex flex-col gap-12 mb-12 md:mb-20">
                <div className="flex flex-col md:flex-col md:items-center gap-8">
                    <div className="flex flex-col max-w-4xl items-center justify-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-widest border border-primary/20">
                            <Briefcase className="w-3" />
                            <span>Featured Work</span>
                        </div>
                        <h2 className="text-3xl md:text-6xl font-heading text-center font-black mb-6 tracking-tight text-balance">
                            Recent <span className="text-primary italic">Work</span>
                        </h2>
                        <p className="text-lg md:text-xl text-muted-foreground text-center leading-relaxed text-balance">
                            A selection of brand campaigns, events, and cinematic work shot around Calgary and beyond.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full md:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setIsExpanded(true); // Auto-expand when searching
                            }}
                            className="w-full pl-11 pr-11 py-3 bg-muted/30 hover:bg-muted/50 focus:bg-background border border-border/50 focus:border-primary/50 rounded-2xl text-sm transition-all outline-none focus:ring-4 focus:ring-primary/5 shadow-sm"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
                            >
                                <X className="w-3 h-3 text-muted-foreground" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Filter Tabs / Mobile Button */}
                {!isMobile ? (
                    <div className="flex items-center justify-center gap-2 p-1.5 bg-muted/50 backdrop-blur-sm rounded-2xl border border-border overflow-x-auto no-scrollbar">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => {
                                    setActiveCategory(category);
                                    setIsExpanded(false); // Reset expansion when changing category
                                }}
                                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap ${activeCategory === category
                                    ? 'bg-background text-foreground shadow-lg scale-[1.02]'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="flex justify-center">
                        <button
                            onClick={() => setFilterOpen(true)}
                            className="flex items-center gap-3 px-8 py-4 bg-muted/50 backdrop-blur-sm rounded-2xl border border-border text-foreground font-black hover:bg-muted transition-all active:scale-95"
                        >
                            <Search className="w-5 h-5 text-primary" />
                            <span>Filter: {activeCategory}</span>
                            <ChevronDown className="w-5 h-5 opacity-50" />
                        </button>
                    </div>
                )}
            </div>

            <MobileFilterSheet
                isOpen={filterOpen}
                onClose={() => setFilterOpen(false)}
                categories={categories}
                activeCategory={activeCategory}
                onSelectCategory={(category) => {
                    setActiveCategory(category);
                    setIsExpanded(false);
                }}
            />

            {/* Work Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8"
            >
                <AnimatePresence mode='popLayout'>
                    {visibleItems.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            onClick={() => setSelectedWork(project)}
                            className="group cursor-pointer relative rounded-2xl overflow-hidden bg-background border border-border shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                                <OptimizedImage
                                    src={getThumbnailUrl(project)}
                                    alt={project.title}
                                    aspectRatio="4/5"
                                    loading="lazy"
                                    className="transition-transform duration-700 group-hover:scale-105"
                                    wrapperClassName="absolute inset-0"
                                />

                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-500">
                                        {project.media.type === 'mp4' || project.media.type === 'youtube' ? (
                                            <Play className="w-6 h-6 text-white fill-white" />
                                        ) : (
                                            <Search className="w-6 h-6 text-white" />
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-[10px] uppercase tracking-[0.2em] font-black text-primary bg-primary/5 px-2.5 py-1 rounded">
                                        {project.category}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-heading font-black mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-1">
                                    {project.title}
                                </h3>
                                <p className="text-muted-foreground line-clamp-2 text-balance leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                    {/* Extra Card for Brand Campaigns */}
                    {activeCategory === 'Brand Ad Campaigns' && searchQuery === '' && (
                        <motion.div
                            key="brand-campaigns-more"
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, delay: visibleItems.length * 0.05 }}
                            className="relative rounded-2xl overflow-hidden bg-muted/30 border-2 border-dashed border-border/50 flex flex-col items-center justify-center p-8 text-center min-h-[400px]"
                        >
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                <Briefcase className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-heading font-black mb-4">More Work Available</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed text-balance">
                                More works are available on request, won't be able to post here due to brand guidelines.
                            </p>
                            <div className="mt-8">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="rounded-full border-primary/20 hover:bg-primary/5"
                                    onClick={() => {
                                        const contactSection = document.getElementById('contact');
                                        if (contactSection) {
                                            contactSection.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }}
                                >
                                    Inquire Privately
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Empty State */}
            {filteredWork.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-20 text-center"
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6">
                        <Search className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <h3 className="text-2xl font-heading font-black mb-2">No projects found</h3>
                    <p className="text-muted-foreground mb-8">Try adjusting your search or filters.</p>
                    <Button
                        variant="outline"
                        onClick={() => {
                            setSearchQuery('');
                            setActiveCategory('All');
                        }}
                        className="rounded-full px-8"
                    >
                        Clear all filters
                    </Button>
                </motion.div>
            )}

            {/* Show More Button (Mobile Only) */}
            {isMobile && filteredWork.length > 4 && searchQuery === '' && (
                <motion.div
                    layout
                    className="mt-12 flex justify-center"
                >
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="rounded-full px-8 py-6 font-bold flex items-center gap-2 group border-2"
                        aria-expanded={isExpanded}
                    >
                        {isExpanded ? (
                            <>
                                <span>Show Less</span>
                                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
                            </>
                        ) : (
                            <>
                                <span>Show More Projects</span>
                                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
                            </>
                        )}
                    </Button>
                </motion.div>
            )}

            {/* Work Detail Modal */}
            <Modal
                isOpen={!!selectedWork}
                onClose={() => setSelectedWork(null)}
                panelClassName={selectedWork?.orientation === 'vertical'
                    ? 'max-w-lg md:w-auto md:max-w-[95vw]'
                    : 'max-w-4xl'}
            >
                {selectedWork && <WorkDetail work={selectedWork} />}
            </Modal>
        </Section>
    );
};
