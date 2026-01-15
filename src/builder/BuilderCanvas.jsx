import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import HeroSection from '../components/landingpage/HeroSection';
import FeaturesSection from '../components/landingpage/FeaturesSection';
import CTASection from '../components/landingpage/CTASection';
import FooterSection from '../components/landingpage/FooterSection';
import './BuilderCanvas.css';

const COMPONENT_MAP = {
    hero: HeroSection,
    features: FeaturesSection,
    cta: CTASection,
    footer: FooterSection
};

function DraggableComponent({ component, index, onSelect, onDelete, onMove, isSelected }) {
    const ref = useRef(null);

    const [{ isDragging }, drag] = useDrag({
        type: 'COMPONENT',
        item: { index },
        collect: (monitor) => ({
            isDragging: monitor.isDragging()
        })
    });

    const [, drop] = useDrop({
        accept: 'COMPONENT',
        hover: (item) => {
            if (!ref.current) return;
            const dragIndex = item.index;
            const hoverIndex = index;
            if (dragIndex === hoverIndex) return;
            onMove(dragIndex, hoverIndex);
            item.index = hoverIndex;
        }
    });

    drag(drop(ref));

    const Component = COMPONENT_MAP[component.type];
    if (!Component) return null;

    return (
        <div
            ref={ref}
            className={`canvas-component ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
            onClick={() => onSelect(component)}
        >
            <div className="component-controls">
                <button
                    className="component-control-btn delete-btn"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(component.id);
                    }}
                    title="Delete component"
                >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 4H14M6 4V2H10V4M6 7V12M10 7V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M3 4L4 14H12L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </button>
                <div className="component-drag-handle" title="Drag to reorder">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="6" cy="4" r="1" fill="currentColor" />
                        <circle cx="10" cy="4" r="1" fill="currentColor" />
                        <circle cx="6" cy="8" r="1" fill="currentColor" />
                        <circle cx="10" cy="8" r="1" fill="currentColor" />
                        <circle cx="6" cy="12" r="1" fill="currentColor" />
                        <circle cx="10" cy="12" r="1" fill="currentColor" />
                    </svg>
                </div>
            </div>
            <Component data={component.data} />
        </div>
    );
}

function BuilderCanvas({
    components,
    selectedComponent,
    onSelectComponent,
    onDeleteComponent,
    onMoveComponent
}) {
    return (
        <main className="builder-canvas">
            <div className="canvas-container">
                {components.length === 0 ? (
                    <div className="canvas-empty">
                        <div className="empty-icon">
                            <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                                <rect x="20" y="30" width="60" height="40" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                                <path d="M50 45V55M45 50H55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                            </svg>
                        </div>
                        <h3>Your canvas is empty</h3>
                        <p>Click on components from the left panel to start building</p>
                    </div>
                ) : (
                    <div className="canvas-content">
                        {components.map((component, index) => (
                            <DraggableComponent
                                key={component.id}
                                component={component}
                                index={index}
                                isSelected={selectedComponent?.id === component.id}
                                onSelect={onSelectComponent}
                                onDelete={onDeleteComponent}
                                onMove={onMoveComponent}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

export default BuilderCanvas;
