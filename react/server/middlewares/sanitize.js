export const sanitizeText = (text) => {

    if (typeof text !== 'string') {
        return '';
    }

    const cleanText = text
        .replace(/<[^>]*>/g, '')
        .replace(/[\x00-\x1F\x7F]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    return cleanText.slice(0, 5000);
};