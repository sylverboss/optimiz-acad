import React from 'react';
import type { CareerReportTOON, ReportSection } from './report-types';

/**
 * Hook pour parser et valider le JSON du rapport
 */
export const useReportParser = (jsonString: string) => {
    const [report, setReport] = React.useState<CareerReportTOON | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        try {
            const parsed = JSON.parse(jsonString) as CareerReportTOON;
            
            // Validation basique
            if (!parsed.meta || !parsed.design || !parsed.sections) {
                throw new Error('Structure JSON invalide');
            }

            setReport(parsed);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur de parsing');
            setReport(null);
        } finally {
            setLoading(false);
        }
    }, [jsonString]);

    return { report, error, loading };
};

/**
 * Composant principal pour rendre le rapport
 */
interface ReportRendererProps {
    report: CareerReportTOON;
    onExportPDF?: () => void;
}

export const ReportRenderer: React.FC<ReportRendererProps> = ({ report, onExportPDF }) => {
    return (
        <div 
            className="report-container"
            style={{
                fontFamily: report.design.typography.bodyFont,
                backgroundColor: report.design.colors.background,
                minHeight: '100vh'
            }}
        >
            {/* Header avec export */}
            <div className="report-header sticky top-0 bg-white shadow-sm p-4 z-10">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <h1 style={{ color: report.design.colors.primary }}>
                        Rapport de Carrière - {report.meta.userName}
                    </h1>
                    {onExportPDF && (
                        <button 
                            onClick={onExportPDF}
                            className="px-6 py-2 rounded-lg font-semibold"
                            style={{
                                backgroundColor: report.design.colors.secondary,
                                color: report.design.colors.white
                            }}
                        >
                            📥 Télécharger PDF
                        </button>
                    )}
                </div>
            </div>

            {/* Rendu des sections */}
            <div className="report-content">
                {report.sections.map((section) => (
                    <SectionRenderer 
                        key={section.id} 
                        section={section} 
                        design={report.design}
                    />
                ))}
            </div>
        </div>
    );
};

/**
 * Composant pour rendre une section selon son type
 */
interface SectionRendererProps {
    section: ReportSection;
    design: CareerReportTOON['design'];
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ section, design }) => {
    const renderers: Record<string, React.ComponentType<any>> = {
        cover: CoverSection,
        intro: IntroSection,
        personality: PersonalitySection,
        careers: CareersSection,
        environment: EnvironmentSection,
        action: ActionSection,
        resources: ResourcesSection,
        conclusion: ConclusionSection
    };

    const Component = renderers[section.type];
    
    if (!Component) {
        console.warn(`No renderer for section type: ${section.type}`);
        return null;
    }

    return <Component section={section} design={design} />;
};

/**
 * Composant Cover (Page de couverture)
 */
const CoverSection: React.FC<SectionRendererProps> = ({ section, design }) => {
    const content = section.content;
    
    return (
        <div 
            className="cover-page h-screen flex flex-col justify-center items-center text-white p-8"
            style={{
                background: `linear-gradient(135deg, ${design.colors.primary} 0%, ${design.colors.secondary} 100%)`
            }}
        >
            <div className="text-center space-y-8">
                <div className="text-lg opacity-90">{content.logo}</div>
                <h1 
                    className="text-6xl font-bold mb-4"
                    style={{ fontFamily: design.typography.titleFont }}
                >
                    {content.mainTitle}
                </h1>
                <div 
                    className="text-3xl italic mb-8"
                    style={{ 
                        fontFamily: design.typography.accentFont,
                        color: design.colors.accent 
                    }}
                >
                    {content.archetype}
                </div>
                <div className="text-5xl font-bold mb-12">{content.userName}</div>
                <div className="text-sm opacity-75">
                    <div>Code: {content.reportCode}</div>
                    {content.confidential && <div className="mt-2">⚠️ Confidentiel</div>}
                </div>
            </div>
        </div>
    );
};

/**
 * Composant Intro
 */
const IntroSection: React.FC<SectionRendererProps> = ({ section, design }) => {
    const content = section.content;
    
    return (
        <div className="intro-section max-w-4xl mx-auto p-8 my-12">
            <div className="mb-8">
                <h2 
                    className="text-4xl font-bold mb-6"
                    style={{ 
                        color: design.colors.primary,
                        fontFamily: design.typography.titleFont 
                    }}
                >
                    {section.title}
                </h2>
            </div>

            {/* Message d'accueil */}
            <div className="prose prose-lg mb-12">
                {content.welcomeMessage.split('\n').map((para: string, i: number) => (
                    <p key={i} className="mb-4">{para}</p>
                ))}
            </div>

            {/* Métriques clés */}
            <div 
                className="metrics-box p-8 rounded-lg shadow-lg"
                style={{ backgroundColor: design.colors.white }}
            >
                <h3 
                    className="text-2xl font-bold mb-6"
                    style={{ color: design.colors.primary }}
                >
                    📊 VOS RÉSULTATS EN CHIFFRES
                </h3>
                <div className="grid grid-cols-2 gap-6">
                    <MetricCard 
                        icon="🎯" 
                        label="Archétype" 
                        value={content.keyMetrics.archetype}
                        design={design}
                    />
                    <MetricCard 
                        icon="💡" 
                        label="Super-pouvoirs" 
                        value={`${content.keyMetrics.superPowers} identifiés`}
                        design={design}
                    />
                    <MetricCard 
                        icon="🚀" 
                        label="Pistes carrière" 
                        value={`${content.keyMetrics.careerTracks}+`}
                        design={design}
                    />
                    <MetricCard 
                        icon="⚡" 
                        label="Score d'autonomie" 
                        value={`${content.keyMetrics.autonomyScore}/100`}
                        design={design}
                    />
                </div>
            </div>
        </div>
    );
};

/**
 * Composant Personality (ADN Professionnel)
 */
const PersonalitySection: React.FC<SectionRendererProps> = ({ section, design }) => {
    const content = section.content;
    
    return (
        <div className="personality-section max-w-6xl mx-auto p-8 my-12">
            <h2 
                className="text-5xl font-bold text-center mb-12"
                style={{ 
                    color: design.colors.primary,
                    fontFamily: design.typography.titleFont 
                }}
            >
                {section.title}
            </h2>

            {/* Archétype */}
            <div className="archetype-box mb-12 text-center">
                <h3 
                    className="text-3xl font-bold mb-4"
                    style={{ 
                        color: design.colors.secondary,
                        fontFamily: design.typography.accentFont 
                    }}
                >
                    {content.archetype.name}
                </h3>
                <p className="text-lg max-w-3xl mx-auto">
                    {content.archetype.description}
                </p>
            </div>

            {/* Super-Pouvoirs */}
            <div className="super-powers mb-12">
                <h3 
                    className="text-3xl font-bold mb-8"
                    style={{ color: design.colors.primary }}
                >
                    ⚡ VOS SUPER-POUVOIRS
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {content.superPowers.map((power: any) => (
                        <SuperPowerCard key={power.id} power={power} design={design} />
                    ))}
                </div>
            </div>

            {/* Zones de Croissance */}
            <div className="growth-zones mb-12">
                <h3 
                    className="text-3xl font-bold mb-8"
                    style={{ color: design.colors.primary }}
                >
                    🌱 ZONES DE CROISSANCE
                </h3>
                <div className="space-y-6">
                    {content.growthZones.map((zone: any) => (
                        <GrowthZoneCard key={zone.id} zone={zone} design={design} />
                    ))}
                </div>
            </div>

            {/* Situation actuelle */}
            <div 
                className="current-situation p-6 rounded-lg"
                style={{ 
                    backgroundColor: design.colors.background,
                    borderLeft: `4px solid ${design.colors.accent}` 
                }}
            >
                <h4 className="text-xl font-bold mb-3">📍 Votre Situation Actuelle</h4>
                <p className="text-lg">{content.currentSituation}</p>
            </div>
        </div>
    );
};

/**
 * Composant SuperPowerCard
 */
const SuperPowerCard: React.FC<{ power: any; design: any }> = ({ power, design }) => (
    <div 
        className="super-power-card p-6 rounded-lg shadow-lg"
        style={{ 
            backgroundColor: design.colors.white,
            borderTop: `4px solid ${design.colors.accent}` 
        }}
    >
        <div className="flex justify-between items-start mb-4">
            <h4 
                className="text-xl font-bold flex-1"
                style={{ color: design.colors.primary }}
            >
                ⚡ SUPER-POUVOIR #{power.id}
            </h4>
            <div 
                className="text-2xl font-bold"
                style={{ color: design.colors.accent }}
            >
                {power.score}%
            </div>
        </div>
        
        <h5 className="text-lg font-semibold mb-3">{power.title}</h5>
        
        {/* Barre de progression */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div 
                className="h-2 rounded-full transition-all"
                style={{ 
                    width: `${power.score}%`,
                    backgroundColor: design.colors.accent 
                }}
            />
        </div>
        
        <p className="text-gray-700 mb-4">{power.description}</p>
        
        <div className="applications">
            <div className="text-sm font-semibold mb-2">💼 Applications concrètes:</div>
            <ul className="list-disc list-inside space-y-1">
                {power.applications.map((app: string, i: number) => (
                    <li key={i} className="text-sm text-gray-600">{app}</li>
                ))}
            </ul>
        </div>
    </div>
);

/**
 * Composant GrowthZoneCard
 */
const GrowthZoneCard: React.FC<{ zone: any; design: any }> = ({ zone, design }) => {
    const impactColors = {
        high: '#FF4444',
        medium: '#FFB800',
        low: '#4CAF50'
    };
    
    const effortColors = {
        high: '#FF4444',
        medium: '#FFB800',
        low: '#4CAF50'
    };
    
    return (
        <div 
            className="growth-zone-card p-6 rounded-lg shadow"
            style={{ 
                backgroundColor: design.colors.white,
                borderLeft: `4px solid ${design.colors.secondary}` 
            }}
        >
            <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-bold flex-1">{zone.title}</h4>
                <div className="flex gap-4 text-sm">
                    <div>
                        <span className="font-semibold">Impact: </span>
                        <span 
                            className="px-2 py-1 rounded"
                            style={{ 
                                backgroundColor: impactColors[zone.impact as keyof typeof impactColors],
                                color: 'white' 
                            }}
                        >
                            {zone.impact}
                        </span>
                    </div>
                    <div>
                        <span className="font-semibold">Effort: </span>
                        <span 
                            className="px-2 py-1 rounded"
                            style={{ 
                                backgroundColor: effortColors[zone.effort as keyof typeof effortColors],
                                color: 'white' 
                            }}
                        >
                            {zone.effort}
                        </span>
                    </div>
                </div>
            </div>
            
            <p className="text-gray-700 mb-3">{zone.description}</p>
            
            <div 
                className="action-tip p-3 rounded"
                style={{ backgroundColor: design.colors.background }}
            >
                <div className="text-sm font-semibold mb-1">💡 Action immédiate:</div>
                <div className="text-sm">{zone.actionTip}</div>
            </div>
        </div>
    );
};

/**
 * Composant MetricCard (helper)
 */
const MetricCard: React.FC<{ icon: string; label: string; value: string; design: any }> = 
    ({ icon, label, value, design }) => (
    <div className="metric-card text-center p-4">
        <div className="text-3xl mb-2">{icon}</div>
        <div className="text-sm text-gray-600 mb-1">{label}</div>
        <div 
            className="text-xl font-bold"
            style={{ color: design.colors.secondary }}
        >
            {value}
        </div>
    </div>
);

// Placeholder pour les autres sections (à implémenter selon le même pattern)
const CareersSection: React.FC<SectionRendererProps> = ({ section, design }) => (
    <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-4xl font-bold mb-8" style={{ color: design.colors.primary }}>
            {section.title}
        </h2>
        {/* TODO: Implémenter le rendu des carrières */}
        <div className="text-gray-500">Section Carrières (à implémenter)</div>
    </div>
);

const EnvironmentSection: React.FC<SectionRendererProps> = ({ section, design }) => (
    <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-4xl font-bold mb-8" style={{ color: design.colors.primary }}>
            {section.title}
        </h2>
        <div className="text-gray-500">Section Environnement (à implémenter)</div>
    </div>
);

const ActionSection: React.FC<SectionRendererProps> = ({ section, design }) => (
    <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-4xl font-bold mb-8" style={{ color: design.colors.primary }}>
            {section.title}
        </h2>
        <div className="text-gray-500">Section Action (à implémenter)</div>
    </div>
);

const ResourcesSection: React.FC<SectionRendererProps> = ({ section, design }) => (
    <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-4xl font-bold mb-8" style={{ color: design.colors.primary }}>
            {section.title}
        </h2>
        <div className="text-gray-500">Section Ressources (à implémenter)</div>
    </div>
);

const ConclusionSection: React.FC<SectionRendererProps> = ({ section, design }) => (
    <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-5xl font-bold text-center mb-8" style={{ color: design.colors.primary }}>
            {section.title}
        </h2>
        <div className="text-gray-500">Section Conclusion (à implémenter)</div>
    </div>
);

export {
    CoverSection,
    IntroSection,
    PersonalitySection,
    CareersSection,
    EnvironmentSection,
    ActionSection,
    ResourcesSection,
    ConclusionSection
};