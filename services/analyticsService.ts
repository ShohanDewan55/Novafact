// This allows TypeScript to recognize the gtag function on the window object
declare global {
    interface Window {
        gtag: (...args: any[]) => void;
    }
}

/**
 * Sends a custom event to Google Analytics.
 * @param action - The name of the event (e.g., 'select_category').
 * @param params - An object of key-value pairs for event data (e.g., { category_name: 'History' }).
 */
export const trackEvent = (action: string, params: Record<string, string | number | boolean>): void => {
    if (typeof window.gtag === 'function') {
        window.gtag('event', action, params);
    } else {
        console.warn('Google Analytics gtag function not found. Event tracking is disabled.');
    }
};
