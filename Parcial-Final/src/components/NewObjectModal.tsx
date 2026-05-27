import { useState } from 'react'
import { Song } from '../classes/Song'
import '../styles/NewObjectModal.scss'

interface NewObjectModalProps {
    songs: Song[]
    selectedSongIndex: number
    onAddSong: (title: string, artist: string, duration: number, genre: string, rate: number) => void
}

export function NewObjectModal({
    songs,
    selectedSongIndex,
    onAddSong,
}: NewObjectModalProps) {
    const [title, setTitle] = useState('')
    const [artist, setArtist] = useState('')
    const [duration, setDuration] = useState('')
    const [genre, setGenre] = useState('')
    const [rate, setRate] = useState('')
    const [feedback, setFeedback] = useState('')

    const handleAddSong = () => {
        const trimmedTitle = title.trim()
        const trimmedArtist = artist.trim()
        const durationNum = Number(duration)
        const rateNum = Number(rate)

        if (!trimmedTitle) {
            setFeedback('Escribe un título para la canción.')
            return
        }

        if (!trimmedArtist) {
            setFeedback('Escribe el nombre del artista.')
            return
        }

        if (!Number.isFinite(durationNum) || durationNum <= 0) {
            setFeedback('La duración debe ser un número mayor que cero (en segundos).')
            return
        }

        if (!genre.trim()) {
            setFeedback('Selecciona un género.')
            return
        }

        if (!Number.isFinite(rateNum) || rateNum < 0 || rateNum > 5) {
            setFeedback('La calificación debe estar entre 0 y 5.')
            return
        }

        try {
            onAddSong(trimmedTitle, trimmedArtist, durationNum, genre, rateNum)
            setTitle('')
            setArtist('')
            setDuration('')
            setGenre('')
            setRate('')
            setFeedback(`Canción "${trimmedTitle}" agregada correctamente.`)
        } catch (error) {
            setFeedback(
                error instanceof Error ? error.message : 'No se pudo agregar la canción.',
            )
        }
    }

    const selectedSong = songs[selectedSongIndex]

    return (
        <>
            <div className="panel">
                <div className="panel-heading">
                    <p className="panel-kicker">Crear canción</p>
                    <h2>Nueva canción</h2>
                </div>

                <label className="field">
                    <span>Título</span>
                    <input
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        placeholder="Ej. Weightless"
                    />
                </label>

                <label className="field">
                    <span>Artista</span>
                    <input
                        value={artist}
                        onChange={(event) => setArtist(event.target.value)}
                        placeholder="Ej. Marconi Union"
                    />
                </label>

                <label className="field">
                    <span>Duración (segundos)</span>
                    <input
                        type="number"
                        min="1"
                        value={duration}
                        onChange={(event) => setDuration(event.target.value)}
                        placeholder="Ej. 300"
                    />
                </label>

                <label className="field">
                    <span>Género</span>
                    <select
                        value={genre}
                        onChange={(event) => setGenre(event.target.value)}
                    >
                        <option value="">Selecciona un género</option>
                        <option value="Ambient">Ambient</option>
                        <option value="Pop">Pop</option>
                        <option value="Rock">Rock</option>
                        <option value="Hip-Hop">Hip-Hop</option>
                        <option value="R&B">R&B</option>
                        <option value="Electronic">Electronic</option>
                        <option value="Funk">Funk</option>
                        <option value="Chill">Chill</option>
                        <option value="Clásica">Clásica</option>
                        <option value="Piano">Piano</option>
                        <option value="Indie">Indie</option>
                        <option value="Acoustic">Acoustic</option>
                        <option value="Lo-Fi">Lo-Fi</option>
                        <option value="Meditación">Meditación</option>
                        <option value="Naturaleza">Naturaleza</option>
                    </select>
                </label>

                <label className="field">
                    <span>Calificación (0-5)</span>
                    <input
                        type="number"
                        min="0"
                        max="5"
                        step="0.1"
                        value={rate}
                        onChange={(event) => setRate(event.target.value)}
                        placeholder="Ej. 4.9"
                    />
                </label>

                <button type="button" className="primary-button" onClick={handleAddSong}>
                    Agregar canción
                </button>
            </div>

            <div className="panel info-panel">
                <div className="panel-heading">
                    <p className="panel-kicker">Canción seleccionada</p>
                    <h2>{selectedSong?.title ?? 'Ninguna'}</h2>
                </div>

                {selectedSong && (
                    <>
                        <p className="muted">{selectedSong.artist}</p>
                        <div className="song-info">
                            <p><strong>Duración:</strong> {Math.floor(selectedSong.duration / 60)}:{String(selectedSong.duration % 60).padStart(2, '0')}</p>
                            <p><strong>Género:</strong> {selectedSong.genre}</p>
                            <p><strong>Calificación:</strong> {'⭐'.repeat(Math.round(selectedSong.rate))}</p>
                        </div>
                    </>
                )}

                <p className="muted">Usa el buscador superior para seleccionar canciones.</p>
            </div>

            <p className="feedback">{feedback}</p>
        </>
    )
}