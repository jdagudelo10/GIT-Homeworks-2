import React, { useMemo, useState } from "react";
import { Trie } from "../classes/Trie";
import { SearchTop } from "../classes/SearchTop";
import { Song } from "../classes/Song";
import '../styles/SearchBar.scss'

type SearchBarProps = {
    data: Song[];
    onSelectSong: (song: Song) => void;
}

export const SearchBar = ({ data, onSelectSong }: SearchBarProps) => {
    const [results, setResults] = useState<Song[]>([]);
    const [query, setQuery] = useState('');

    const songTrie = useMemo(() => {
        const trie = new Trie();

        data.forEach(song => trie.insert(song));
        return trie;
    }, [data]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const valor = e.target.value;
        setQuery(valor);

        if(valor.length > 0){
            const topK = SearchTop(songTrie, valor, 4)
            setResults(topK);
        }else{
            setResults([]);
        };
    };
    return(
        <section className="search-bar">
            <form className="search-bar__form" role="search" onSubmit={(e) => e.preventDefault()}>
                <label className="search-bar__label" htmlFor="product-search">
                    Buscar canción
                </label>
                <div className="search-bar__field">
                    <input
                        id="product-search"
                        className="search-bar__input"
                        type="text"
                        value={query}
                        onChange={handleSearch}
                        placeholder="Escribe el nombre de una canción"
                        autoComplete="off"
                    />
                </div>
            </form>

            <div className="search-bar__results" aria-live="polite">
                <h2 className="search-bar__title">Resultados</h2>
                {results.length > 0 ? (
                    <ul className="search-bar__list">
                        {results.map((song, index) => (
                            <li
                                className="search-bar__item"
                                key={`${song.title}-${song.rate}-${index}`}
                                onClick={() => onSelectSong(song)}
                            >
                                <span className="search-bar__name">{song.title}</span>
                                <span className="search-bar__artist">{song.artist}</span>
                                <span className="search-bar__popularity">Popularidad: {song.rate}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="search-bar__empty">No hay resultados todavía.</p>
                )}
            </div>
        </section>
    )

}