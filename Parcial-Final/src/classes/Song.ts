export class Song {
    title: string;
    artist: string;
    duration: number; // Duration in seconds
    genre: string;
    rate: number; // Rating out of 5

    constructor(title: string, artist: string, duration: number, genre: string, rate: number) {
        this.title = title;
        this.artist = artist;
        this.duration = duration;
        this.genre = genre;
        this.rate = rate;
    }
}