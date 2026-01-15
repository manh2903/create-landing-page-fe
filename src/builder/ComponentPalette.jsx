import './ComponentPalette.css';

const AVAILABLE_COMPONENTS = [
    {
        type: 'hero',
        name: 'Hero Section',
        icon: '🎯',
        description: 'Eye-catching hero with headline and CTA'
    },
    {
        type: 'features',
        name: 'Features',
        icon: '⭐',
        description: 'Showcase your product features'
    },
    {
        type: 'cta',
        name: 'Call to Action',
        icon: '🚀',
        description: 'Encourage users to take action'
    },
    {
        type: 'footer',
        name: 'Footer',
        icon: '📄',
        description: 'Footer with links and social media'
    }
];

function ComponentPalette({ onAddComponent }) {
    return (
        <aside className="component-palette">
            <div className="palette-header">
                <h2 className="palette-title">Components</h2>
                <p className="palette-subtitle">Click to add to canvas</p>
            </div>

            <div className="palette-list">
                {AVAILABLE_COMPONENTS.map(component => (
                    <button
                        key={component.type}
                        className="palette-item"
                        onClick={() => onAddComponent(component.type)}
                    >
                        <div className="palette-item-icon">{component.icon}</div>
                        <div className="palette-item-content">
                            <h3 className="palette-item-name">{component.name}</h3>
                            <p className="palette-item-description">{component.description}</p>
                        </div>
                    </button>
                ))}
            </div>

            <div className="palette-footer">
                <p className="palette-tip">
                    💡 <strong>Tip:</strong> Click components to add them to your page
                </p>
            </div>
        </aside>
    );
}

export default ComponentPalette;
