/**
 * Helper to resolve image URLs relative to the backend or external sources.
 * @param {string} imageUrl - The image path or URL.
 * @returns {string} - The fully qualified image URL.
 */
export const getImageUrl = (imageUrl) => {
    if (!imageUrl) return 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'; // Default placeholder
    if (imageUrl.startsWith('http')) {
        return imageUrl;
    }
    const baseUrl = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://52.66.134.139:5002';
    // Ensure we don't have double slashes
    const cleanPath = imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`;
    return `${baseUrl}${cleanPath}`;
};
