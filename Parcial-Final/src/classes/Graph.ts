import { Node } from "./Node"

type Props = {
    nodes: Node[]
    adjlist: {
        [key:string]: Node[]
    }
}

export class Graph {
    nodes: Node[];
    adjlist: {
        [key:string]: Node[]
    }

    constructor({nodes, adjlist}: Props){
        this.nodes = nodes;
        this.adjlist = adjlist;
    }

    addNode(newNode: Node){
        if (this.nodes.some(node => node.id === newNode.id)) {
            throw new Error("Ya hay  un nodo con el mismo id en el grafo");
        }

        this.nodes.push(newNode);

        if (newNode.tipo === "song") {
            this.adjlist[newNode.id] = [];
            return;
        }

        if (!newNode.artista || !newNode.album) {
            throw new Error("La canción debe tener un artista y un álbum");
        }

        if (!this.adjlist[newNode.tipo]) {
            throw new Error("Tipo de canción no reconocida");
        }

        this.adjlist[newNode.tipo].push(newNode);
    }

    addEdge(songNode: Node, personNode: Node){
        if (songNode.tipo !== "song") {
            throw new Error("node1 debe ser una canción");
        }

        if (!this.adjlist[songNode.id]) {
            this.adjlist[songNode.id] = [];
        }

        Object.keys(this.adjlist).forEach((cityId) => {
            this.adjlist[cityId] = this.adjlist[cityId].filter(node => node.id !== personNode.id);
        });

        if (this.adjlist[songNode.id].some(node => node.id === personNode.id)) {
            return;
        }

        this.adjlist[songNode.id].push(personNode);
    }

    searchNode(node:Node){
        if(!this.nodes.length) return;
        return this.nodes.find(n => n.id === node.id)
    }

    printAdjacency(node:Node){
        if (!this.searchNode(node)) {
            return;
        }

        if (node.tipo !== "song") {
            console.log("Solo las canciones tienen lista de adyacencia");
            return;
        }

        console.log(this.adjlist[node.id] ?? [])
    }

    getPeopleBySong(songId: string){
        const songNode = this.nodes.find(
            node => node.tipo === "song" && node.id === songId
        );

        if (!songNode) {
            return [];
        }

        return this.adjlist[songNode.id] ?? [];
    }

    getPeopleBySongId(songId: string){
        return this.adjlist[songId] ?? [];
    }


    getSongs(){
        return this.nodes.filter(node => node.tipo === "song");
    }

    getNodeById(id: string){
        return this.nodes.find(node => node.id === id);
    }

    printGraph(){
        console.log(this.adjlist)
    }
}