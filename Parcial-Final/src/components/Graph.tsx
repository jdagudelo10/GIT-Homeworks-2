
import { useMemo, useState } from 'react'
import { Graph } from '../classes/Graph'
import { MaxHeap } from '../classes/MaxHeap'
import { Node } from '../classes/Node'
import { Song } from '../classes/Song'
import { songsData } from '../data/songsData'
import { NewObjectModal } from './NewObjectModal'
import { SearchBar } from './SearchBar'
import '../styles/Graph.scss'

export function GraphDash() {
    const [songs, setSongs] = useState<Song[]>(() => [...songsData])

    const [selectedSongIndex, setSelectedSongIndex] = useState(0)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const selectedSong = songs[selectedSongIndex]

    const handleAddSong = (title: string, artist: string, duration: number, genre: string, rate: number) => {
        const newSong = new Song(title, artist, duration, genre, rate)
        setSongs((currentSongs) => [...currentSongs, newSong])
    }

    const handleSelectSong = (index: number) => {
        setSelectedSongIndex(index)
    }

    const handleToggleModal = () => {
        setIsModalOpen((current) => !current)
    }

    const handleSelectSongByData = (song: Song) => {
        const index = songs.findIndex(
            (current) => current.title === song.title && current.artist === song.artist,
        )

        if (index >= 0) {
            setSelectedSongIndex(index)
        }
    }

    const makeSongId = (song: Song) => {
        return `${song.title}-${song.artist}`
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
    }

    const songGraph = useMemo(() => {
        const nodes = songs.map(
            (song) =>
                new Node({
                    tipo: 'song',
                    id: makeSongId(song),
                    nombre: song.title,
                    artista: song.artist,
                    album: song.genre,
                }),
        )

        const adjlist: Record<string, Node[]> = {}
        nodes.forEach((node) => {
            adjlist[node.id] = []
        })

        for (let i = 0; i < nodes.length; i += 1) {
            for (let j = i + 1; j < nodes.length; j += 1) {
                const sameArtist = nodes[i].artista === nodes[j].artista
                const sameGenre = nodes[i].album === nodes[j].album

                if (!sameArtist && !sameGenre) {
                    continue
                }

                if (!adjlist[nodes[i].id].some((node) => node.id === nodes[j].id)) {
                    adjlist[nodes[i].id].push(nodes[j])
                }

                if (!adjlist[nodes[j].id].some((node) => node.id === nodes[i].id)) {
                    adjlist[nodes[j].id].push(nodes[i])
                }
            }
        }

        return new Graph({ nodes, adjlist })
    }, [songs])

    const topSongs = useMemo(() => {
        const heap = new MaxHeap(songs)
        const results: Song[] = []

        for (let i = 0; i < 5 && heap.size() > 0; i += 1) {
            const next = heap.pop()
            if (next) {
                results.push(next)
            }
        }

        return results
    }, [songs])

    const relatedSongs = useMemo(() => {
        if (!selectedSong) {
            return []
        }

        const selectedId = makeSongId(selectedSong)
        return songGraph.getPeopleBySongId(selectedId)
    }, [selectedSong, songGraph])

    return (
        <main className="app-shell">
            <div className="top-bar">
                <div className="top-brand">
                    <span className="top-brand__logo" aria-hidden="true">◉</span>
                    <div>
                        <p className="top-brand__kicker">Plataforma educativa</p>
                        <h1 className="top-brand__title">Spoti-Light</h1>
                    </div>
                </div>
                <SearchBar data={songs} onSelectSong={handleSelectSongByData} />
            </div>
            <section className="content-grid">
                <aside className="sidebar">
                    <div className="panel ranking-panel">
                        <div className="panel-heading">
                            <p className="panel-kicker">Ranking</p>
                            <h2>Top canciones</h2>
                        </div>

                        <ol className="ranking-list">
                            {topSongs.map((song) => (
                                <li key={`${song.title}-${song.artist}`}>
                                    <span>{song.title}</span>
                                    <span className="muted">{song.artist}</span>
                                    <span className="ranking-score">{song.rate.toFixed(1)}</span>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <button type="button" className="secondary-button" onClick={handleToggleModal}>
                        {isModalOpen ? 'Cerrar formulario' : 'Introducir una nueva canción'}
                    </button>

                    {isModalOpen ? (
                        <NewObjectModal
                            songs={songs}
                            selectedSongIndex={selectedSongIndex}
                            onAddSong={handleAddSong}
                        />
                    ) : null}
                </aside>

                <section className="graph-panel panel">
                    <div className="song-details">
                        {selectedSong && (
                            <>
                                <h3>{selectedSong.title}</h3>
                                <p><strong>Artista:</strong> {selectedSong.artist}</p>
                                <p><strong>Duración:</strong> {Math.floor(selectedSong.duration / 60)}:{String(selectedSong.duration % 60).padStart(2, '0')}</p>
                                <p><strong>Género:</strong> {selectedSong.genre}</p>
                                <p><strong>Calificación:</strong> {'⭐'.repeat(Math.round(selectedSong.rate))}</p>
                            </>
                        )}
                    </div>

                    <div className="panel recommendations-panel">
                        <div className="panel-heading">
                            <p className="panel-kicker">Recomendadas</p>
                            <h3>Relacionadas por artista o género</h3>
                        </div>

                        {relatedSongs.length > 0 ? (
                            <div className="recommendations">
                                {relatedSongs.slice(0, 8).map((song) => (
                                    <button
                                        type="button"
                                        className="song-chip"
                                        key={`${song.id}-${song.nombre}`}
                                        onClick={() =>
                                            handleSelectSongByData(
                                                new Song(song.nombre, song.artista, 0, song.album, 0),
                                            )
                                        }
                                    >
                                        <p>{song.nombre}</p>
                                        <span>{song.artista}</span>
                                        <small>{song.album}</small>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <p className="muted">No hay recomendaciones todavía.</p>
                        )}
                    </div>
                </section>
            </section>
        </main>
    )
}