import type {Song } from "./Song";

export class TrieNode {
    children: Map<string, TrieNode>;
    products: Song[];
    endWord: boolean;

    constructor() {
        this.children = new Map<string, TrieNode>();
        this.products = [];
        this.endWord = false;
    }
}