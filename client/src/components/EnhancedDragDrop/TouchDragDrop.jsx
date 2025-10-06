
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useTouchDragDrop } from '../hooks/useTouchDragDrop';
import { dragDropUtils } from '../utils/dragDropUtils';
import './TouchDragDrop.css';

const TouchDragDrop = ({ 
  sections, 
  onSectionsChange, 
  className = '',
  enableKeyboard = true,
  enableTouch = true,
  announceChanges = true 
}) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const containerRef = useRef(null);
  const announcementRef = useRef(null);

  // Custom hook for touch handling
  const {
    touchStartHandler,
    touchMoveHandler,
    touchEndHandler,
    isDragging,
    dragPreview
  } = useTouchDragDrop({
    onDragStart: (item, index) => {
      setDraggedItem({ item, index });
      announceChange(`Started dragging ${item.title || 'section'}`);
    },
    onDragEnd: (fromIndex, toIndex) => {
      if (fromIndex !== toIndex && fromIndex !== -1 && toIndex !== -1) {
        const newSections = dragDropUtils.reorderArray(sections, fromIndex, toIndex);
        onSectionsChange(newSections);
        announceChange(`Moved section to position ${toIndex + 1}`);
      }
      setDraggedItem(null);
      setDragOverIndex(null);
    }
  });

  // Keyboard navigation handler
  const handleKeyDown = useCallback((e, index) => {
    if (!enableKeyboard) return;

    const { key, ctrlKey, metaKey } = e;
    const isModifierPressed = ctrlKey || metaKey;

    switch (key) {
      case 'ArrowDown':
        e.preventDefault();
        if (isModifierPressed && index < sections.length - 1) {
          // Move item down
          const newSections = dragDropUtils.reorderArray(sections, index, index + 1);
          onSectionsChange(newSections);
          setFocusedIndex(index + 1);
          announceChange(`Moved section down to position ${index + 2}`);
        } else {
          // Navigate down
          setFocusedIndex(Math.min(index + 1, sections.length - 1));
        }
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (isModifierPressed && index > 0) {
          // Move item up
          const newSections = dragDropUtils.reorderArray(sections, index, index - 1);
          onSectionsChange(newSections);
          setFocusedIndex(index - 1);
          announceChange(`Moved section up to position ${index}`);
        } else {
          // Navigate up
          setFocusedIndex(Math.max(index - 1, 0));
        }
        break;

      case 'Home':
        e.preventDefault();
        if (isModifierPressed && index !== 0) {
          // Move to top
          const newSections = dragDropUtils.reorderArray(sections, index, 0);
          onSectionsChange(newSections);
          setFocusedIndex(0);
          announceChange('Moved section to top');
        } else {
          setFocusedIndex(0);
        }
        break;

      case 'End':
        e.preventDefault();
        if (isModifierPressed && index !== sections.length - 1) {
          // Move to bottom
          const newSections = dragDropUtils.reorderArray(sections, index, sections.length - 1);
          onSectionsChange(newSections);
          setFocusedIndex(sections.length - 1);
          announceChange('Moved section to bottom');
        } else {
          setFocusedIndex(sections.length - 1);
        }
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        // Toggle selection or enter edit mode
        announceChange(`Selected ${sections[index]?.title || 'section'}`);
        break;

      default:
        break;
    }
  }, [sections, onSectionsChange, enableKeyboard, focusedIndex]);

  // Announcement function for screen readers
  const announceChange = useCallback((message) => {
    if (!announceChanges || !announcementRef.current) return;
    
    announcementRef.current.textContent = message;
    // Clear after announcement
    setTimeout(() => {
      if (announcementRef.current) {
        announcementRef.current.textContent = '';
      }
    }, 1000);
  }, [announceChanges]);

  // HTML5 Drag and Drop handlers (fallback for desktop)
  const handleDragStart = (e, index) => {
    setDraggedItem({ item: sections[index], index });
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', index.toString());
    
    // Set custom drag image for better visual feedback
    const dragImage = e.target.cloneNode(true);
    dragImage.style.opacity = '0.8';
    dragImage.style.transform = 'rotate(5deg)';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDrop = (e, toIndex) => {
    e.preventDefault();
    const fromIndex = parseInt(e.dataTransfer.getData('text/html'));
    
    if (fromIndex !== toIndex) {
      const newSections = dragDropUtils.reorderArray(sections, fromIndex, toIndex);
      onSectionsChange(newSections);
      announceChange(`Moved section to position ${toIndex + 1}`);
    }
    
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  // Focus management
  useEffect(() => {
    const focusableElements = containerRef.current?.querySelectorAll('[data-draggable-item]');
    if (focusableElements && focusableElements[focusedIndex]) {
      focusableElements[focusedIndex].focus();
    }
  }, [focusedIndex]);

  return (
    <div 
      ref={containerRef}
      className={`touch-drag-drop ${className} ${isDragging ? 'is-dragging' : ''}`}
      role="application"
      aria-label="Reorderable resume sections"
    >
      {/* Screen reader announcements */}
      <div 
        ref={announcementRef}
        className="sr-only" 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
      />

      {/* Instructions for screen readers and keyboard users */}
      <div className="sr-only">
        <p>Use arrow keys to navigate. Hold Ctrl/Cmd and use arrow keys to reorder items.</p>
        <p>Press Ctrl/Cmd+Home to move to top, Ctrl/Cmd+End to move to bottom.</p>
      </div>

      <div className="drag-drop-container">
        {sections.map((section, index) => (
          <div
            key={section.id || index}
            data-draggable-item
            className={`
              draggable-section
              ${draggedItem?.index === index ? 'is-dragged' : ''}
              ${dragOverIndex === index ? 'drag-over' : ''}
              ${focusedIndex === index ? 'is-focused' : ''}
            `}
            draggable={!enableTouch}
            tabIndex={0}
            role="button"
            aria-label={`${section.title || 'Section'} ${index + 1} of ${sections.length}. Draggable.`}
            aria-describedby="drag-instructions"
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onTouchStart={enableTouch ? (e) => touchStartHandler(e, section, index) : undefined}
            onTouchMove={enableTouch ? touchMoveHandler : undefined}
            onTouchEnd={enableTouch ? touchEndHandler : undefined}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onFocus={() => setFocusedIndex(index)}
          >
            {/* Drag handle */}
            <div className="drag-handle" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <circle cx="5" cy="6" r="1.5"/>
                <circle cx="5" cy="10" r="1.5"/>
                <circle cx="5" cy="14" r="1.5"/>
                <circle cx="15" cy="6" r="1.5"/>
                <circle cx="15" cy="10" r="1.5"/>
                <circle cx="15" cy="14" r="1.5"/>
              </svg>
            </div>

            {/* Section content */}
            <div className="section-content">
              <h3 className="section-title">
                {section.title || `Section ${index + 1}`}
              </h3>
              {section.description && (
                <p className="section-description">{section.description}</p>
              )}
              {section.content && (
                <div className="section-body">{section.content}</div>
              )}
            </div>

            {/* Position indicator */}
            <div className="position-indicator" aria-hidden="true">
              {index + 1}
            </div>
          </div>
        ))}
      </div>

      {/* Touch drag preview */}
      {dragPreview && (
        <div 
          className="drag-preview"
          style={{
            transform: `translate(${dragPreview.x}px, ${dragPreview.y}px)`
          }}
        >
          <div className="drag-preview-content">
            {dragPreview.content}
          </div>
        </div>
      )}

      {/* Hidden instructions element */}
      <div id="drag-instructions" className="sr-only">
        Use mouse to drag and drop, or keyboard with Ctrl/Cmd + arrow keys to reorder sections.
      </div>
    </div>
  );
};

export default TouchDragDrop;
