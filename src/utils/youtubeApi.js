export const fetchYouTubeVideos = async (query) => {
    const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

    const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=3&q=${encodeURIComponent(
            query
        )}&key=${API_KEY}`
    );

    if (!response.ok) {
        throw new Error("YouTube API error");
    }

    const data = await response.json();
    return data.items;
};
