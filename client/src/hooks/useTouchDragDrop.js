import { useState, useRef, useCallback } from 'react';

export const useTouchDragDrop = ({ onDragStart, onDragEnd }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragPreview, setDragPreview] = useState(null);
  const [dragState, setDragState] = useState({
    startIndex: -1,
    currentIndex: -1,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    item: null
  });

  const dragStartTimeRef = useRef(null);
  const longPressTimeoutRef = useRef(null);
  const isDragStartedRef = useRef(false);

  // Constants
  const LONG_PRESS_DURATION = 200; // ms
  const MIN_DRAG_DISTANCE = 10; // px
  const SCROLL_THRESHOLD = 50; // px from edge
  const SCROLL_SPEED = 5; // px per frame

  // Auto-scroll during drag
  const autoScroll = useCallback((clientY) => {
    const container = document.querySelector('.touch-drag-drop');
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const scrollTop = container.scrollTop;
    const scrollHeight = container.scrollHeight;
    const containerHeight = containerRect.height;

    if (clientY < containerRect.top + SCROLL_THRESHOLD && scrollTop > 0) {
      // Scroll up
      container.scrollTop = Math.max(0, scrollTop - SCROLL_SPEED);
      requestAnimationFrame(() => autoScroll(clientY));
    } else if (
      clientY > containerRect.bottom - SCROLL_THRESHOLD && 
      scrollTop < scrollHeight - containerHeight
    ) {
      // Scroll down
      container.scrollTop = Math.min(
        scrollHeight - containerHeight, 
        scrollTop + SCROLL_SPEED
      );
      requestAnimationFrame(() => autoScroll(clientY));
    }
  }, []);

  // Find drop target based on touch coordinates
  const findDropTarget = useCallback((x, y) => {
    const elements = document.querySelectorAll('[data-draggable-item]');
    let closestElement = null;
    let closestDistance = Infinity;
    let closestIndex = -1;

    elements.forEach((element, index) => {
      const rect = element.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const distance = Math.abs(y - centerY);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestElement = element;
        closestIndex = index;
      }
    });

    return { element: closestElement, index: closestIndex };
  }, []);

  // Provide haptic feedback if available
  const hapticFeedback = useCallback((type = 'light') => {
    if (navigator.vibrate) {
      const patterns = {
        light: [10],
        medium: [20],
        heavy: [30],
        success: [10, 10, 10],
        error: [50, 25, 50]
      };
      navigator.vibrate(patterns[type] || patterns.light);
    }
  }, []);

  const touchStartHandler = useCallback((e, item, index) => {
    // Prevent default to avoid scrolling
    e.preventDefault();
    
    const touch = e.touches[0];
    dragStartTimeRef.current = Date.now();
    isDragStartedRef.current = false;

    setDragState({
      startIndex: index,
      currentIndex: index,
      startX: touch.clientX,
      startY: touch.clientY,
      currentX: touch.clientX,
      currentY: touch.clientY,
      item
    });

    // Set up long press detection
    longPressTimeoutRef.current = setTimeout(() => {
      if (!isDragStartedRef.current) {
        setIsDragging(true);
        isDragStartedRef.current = true;
        hapticFeedback('medium');
        
        setDragPreview({
          x: touch.clientX - 50, // Offset to center under finger
          y: touch.clientY - 30,
          content: item.title || 'Section'
        });

        onDragStart?.(item, index);
      }
    }, LONG_PRESS_DURATION);

  }, [onDragStart, hapticFeedback]);

  const touchMoveHandler = useCallback((e) => {
    if (!isDragStartedRef.current && longPressTimeoutRef.current) {
      const touch = e.touches[0];
      const deltaX = Math.abs(touch.clientX - dragState.startX);
      const deltaY = Math.abs(touch.clientY - dragState.startY);
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      // If user moves too much before long press, cancel drag
      if (distance > MIN_DRAG_DISTANCE) {
        clearTimeout(longPressTimeoutRef.current);
        longPressTimeoutRef.current = null;
        return;
      }
    }

    if (!isDragging || !isDragStartedRef.current) return;

    e.preventDefault();
    const touch = e.touches[0];

    // Update drag preview position
    setDragPreview(prev => prev ? {
      ...prev,
      x: touch.clientX - 50,
      y: touch.clientY - 30
    } : null);

    // Auto-scroll
    autoScroll(touch.clientY);

    // Find current drop target
    const dropTarget = findDropTarget(touch.clientX, touch.clientY);
    
    if (dropTarget.index !== -1 && dropTarget.index !== dragState.currentIndex) {
      setDragState(prev => ({ ...prev, currentIndex: dropTarget.index }));
      hapticFeedback('light');
    }

  }, [isDragging, dragState, autoScroll, findDropTarget, hapticFeedback]);

  const touchEndHandler = useCallback((e) => {
    // Clear long press timeout
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current);
      longPressTimeoutRef.current = null;
    }

    if (!isDragStartedRef.current) {
      // Was just a tap, not a drag
      return;
    }

    e.preventDefault();

    const fromIndex = dragState.startIndex;
    const toIndex = dragState.currentIndex;

    // Provide completion feedback
    if (fromIndex !== toIndex) {
      hapticFeedback('success');
    } else {
      hapticFeedback('light');
    }

    // Clean up state
    setIsDragging(false);
    setDragPreview(null);
    isDragStartedRef.current = false;
    setDragState({
      startIndex: -1,
      currentIndex: -1,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      item: null
    });

    // Notify parent component
    onDragEnd?.(fromIndex, toIndex);

  }, [dragState, onDragEnd, hapticFeedback]);

  // Handle touch cancel (e.g., phone call, notification)
  const touchCancelHandler = useCallback(() => {
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current);
      longPressTimeoutRef.current = null;
    }

    setIsDragging(false);
    setDragPreview(null);
    isDragStartedRef.current = false;
    setDragState({
      startIndex: -1,
      currentIndex: -1,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      item: null
    });
  }, []);

  return {
    touchStartHandler,
    touchMoveHandler,
    touchEndHandler,
    touchCancelHandler,
    isDragging,
    dragPreview,
    dragState
  };
};
