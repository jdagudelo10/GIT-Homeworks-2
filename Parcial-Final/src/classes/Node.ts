type SongNodeProps = {
    tipo: "song";
    id: string;
    nombre: string;
    artista: string;
    album: string;
};

type Props = SongNodeProps;

export class Node {
    tipo: "song";
    id: string;
    nombre: string;
    artista: string;
    album: string;

    constructor(props: Props) {
        this.tipo = props.tipo;
        this.id = props.id;
        this.nombre = props.nombre;
        this.artista = props.artista;
        this.album = props.album;
    }
}