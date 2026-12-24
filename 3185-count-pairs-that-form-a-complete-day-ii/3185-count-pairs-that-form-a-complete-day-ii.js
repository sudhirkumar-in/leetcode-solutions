function countCompleteDayPairs(hours) {
    const count = new Map();
    let result = 0;

    for (const hour of hours) {
        const remainder = hour % 24;
        
        // Find complement remainder that forms a complete day
        const complement = (24 - remainder) % 24;
        
        // If complement is already in the map, we can form pairs with those elements
        if (count.has(complement)) {
            result += count.get(complement);
        }
        
        // Store or update the count for the current remainder
        count.set(remainder, (count.get(remainder) || 0) + 1);
    }

    return result;
}

