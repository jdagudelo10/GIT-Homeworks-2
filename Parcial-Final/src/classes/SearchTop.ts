import type { Song } from "./Song";
import { MinHeap } from "./MaxHeap";
import type {Trie} from "./Trie"

export function SearchTop(trie : Trie, prefix: string, k:number): Song[] {
    const allMatches = trie.findSuggestions(prefix);

    if (allMatches.length <= k){
        return allMatches.sort((a,b) => b.rate - a.rate);
    }

    const minHeap = new MinHeap(allMatches);

    while(minHeap.size() > k){
        minHeap.pop();
    }
	return minHeap.toArray().sort((a,b) => b.rate - a.rate);
}