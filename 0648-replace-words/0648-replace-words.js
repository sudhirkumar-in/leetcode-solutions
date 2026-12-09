class TrieNode {
    constructor() {
        this.children = {}; // to store child nodes
        this.end = false;   // to mark the end of a word
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    // Insert a word into the Trie
    insert(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.end = true; // Mark the end of the word
    }

    // Search for the shortest root that matches the prefix
    searchPrefix(word) {
        let node = this.root;
        let prefix = '';
        for (let char of word) {
            if (!node.children[char]) {
                return ''; // No prefix found
            }
            prefix += char;
            node = node.children[char];
            if (node.end) {
                return prefix; // Return the prefix if it's the end of a word
            }
        }
        return ''; // No matching root found
    }
}

var replaceWords = function(dictionary, sentence) {
    // Step 1: Insert all the roots into the Trie
    let trie = new Trie();
    for (let root of dictionary) {
        trie.insert(root);
    }

    // Step 2: Split sentence into words and replace each word
    let words = sentence.split(' ');
    for (let i = 0; i < words.length; i++) {
        let prefix = trie.searchPrefix(words[i]);
        if (prefix) {
            words[i] = prefix; // Replace the word with its shortest root
        }
    }

    // Step 3: Join the words back into a sentence
    return words.join(' ');
};
