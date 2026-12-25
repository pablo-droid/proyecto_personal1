export const parseTags = (tags) => {
    if (!tags) {
        return [];
    }

    const tagArray = tags
        .split(/[\s]+/)
        .map((tag) => tag
                        .trim()
                        .replace(/^#/, '')
                        .toLowerCase()
                        .replace(/[^a-z0-9_-]/g, '')
            )
        .filter((tag) => /^[a-z]/.test(tag));
    
    return [...new Set(tagArray)];
}