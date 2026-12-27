export const validateTags = (value) => {
    if (!value || !value.trim()) {
        return true;
    }

    const MAX_TAGS = 16;
    const tags = value.trim().split(/[\s,]+/).filter(Boolean);
    if (tags.length > MAX_TAGS) {
        return false;
    }

    const MAX_TAG_LENGTH = 16;
    return !tags.find((tag) => tag.length > MAX_TAG_LENGTH);
}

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